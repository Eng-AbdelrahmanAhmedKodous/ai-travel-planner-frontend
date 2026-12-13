/**
 * Offline stand-in for the Python AI service.
 * Produces a believable itinerary (in English or Arabic) so the UI can be
 * built and demoed before the real AI endpoint (OpenAI + Places API) is ready.
 */
import type { Activity, DayPlan, Trip, TripRequest } from '../types';
import { addDays, tripLength } from '../utils/format';
import { translations } from '../i18n/translations';
import { interestKey } from '../utils/constants';

type Template = { title: string; description: string; baseCost: number };
type Lang = 'en' | 'ar';

const T: Record<Lang, Record<string, Template[]>> = {
  en: {
    culture: [
      { title: 'Main art museum', description: "Spend the morning with the city's most important art and artefacts.", baseCost: 20 },
      { title: 'Old town walking tour', description: 'A guided walk through the historic centre and its hidden corners.', baseCost: 15 },
      { title: 'Local theatre or music show', description: 'Catch a traditional performance to feel the local culture.', baseCost: 30 },
    ],
    history: [
      { title: 'Ancient landmark visit', description: 'Explore the most famous historic site — go early to beat the crowds.', baseCost: 25 },
      { title: 'History museum', description: 'Understand the story of the city from its origins to today.', baseCost: 15 },
      { title: 'Heritage district', description: 'Wander between centuries-old buildings, mosques, churches and gates.', baseCost: 5 },
    ],
    food: [
      { title: 'Lunch at a local favourite', description: 'Try the signature dish of the region at a well-rated local spot.', baseCost: 15 },
      { title: 'Street-food tour', description: 'Taste 6–8 classic bites with a local guide.', baseCost: 35 },
      { title: 'Dinner with a view', description: 'End the day at a rooftop or waterfront restaurant.', baseCost: 40 },
    ],
    nature: [
      { title: 'City park & gardens', description: 'A relaxed walk through the largest green space in town.', baseCost: 0 },
      { title: 'Scenic viewpoint hike', description: 'A short hike to the best panoramic view of the area.', baseCost: 5 },
      { title: 'Day trip to the countryside', description: 'Lakes, mountains or desert — whatever nature is nearby.', baseCost: 45 },
    ],
    adventure: [
      { title: 'Outdoor adventure activity', description: 'Ziplining, quad biking, diving or paragliding depending on the location.', baseCost: 70 },
      { title: 'Bike tour', description: 'Cover more ground on two wheels with a small group.', baseCost: 30 },
      { title: 'Boat or kayak trip', description: 'See the city from the water.', baseCost: 40 },
    ],
    beaches: [
      { title: 'Beach morning', description: 'Swim, sunbathe and grab fresh juice by the sea.', baseCost: 10 },
      { title: 'Snorkelling spot', description: 'Rent gear and explore the reef or rocky coast.', baseCost: 25 },
      { title: 'Sunset at the shore', description: 'Find a beach bar or quiet spot to watch the sunset.', baseCost: 10 },
    ],
    shopping: [
      { title: 'Traditional market', description: 'Haggle for souvenirs, spices and handmade crafts.', baseCost: 30 },
      { title: 'Main shopping street', description: 'Local brands, boutiques and cafés in one walkable strip.', baseCost: 50 },
      { title: 'Artisan workshops', description: 'Buy directly from local makers and see how things are made.', baseCost: 30 },
    ],
    nightlife: [
      { title: 'Evening in the lively district', description: 'Cafés, live music and people-watching where the locals go out.', baseCost: 25 },
      { title: 'Night market', description: 'Snacks, lights and late-night shopping.', baseCost: 20 },
      { title: 'Live music venue', description: 'Catch a local band or DJ set.', baseCost: 30 },
    ],
    relaxation: [
      { title: 'Spa & wellness', description: 'Hammam, massage or spa session to recharge.', baseCost: 45 },
      { title: 'Slow café morning', description: 'Coffee, a book and no schedule.', baseCost: 8 },
      { title: 'Garden or waterfront stroll', description: 'An easy walk at your own pace.', baseCost: 0 },
    ],
  },
  ar: {
    culture: [
      { title: 'المتحف الفني الرئيسي', description: 'اقضِ الصبح وسط أهم الأعمال الفنية والقطع الأثرية في المدينة.', baseCost: 20 },
      { title: 'جولة مشي في المدينة القديمة', description: 'جولة مع مرشد في قلب المدينة التاريخي وأركانه المخفية.', baseCost: 15 },
      { title: 'عرض مسرحي أو موسيقي محلي', description: 'احضر عرض تقليدي عشان تحس بثقافة المكان.', baseCost: 30 },
    ],
    history: [
      { title: 'زيارة أشهر معلم أثري', description: 'استكشف أشهر موقع تاريخي — روح بدري عشان الزحمة.', baseCost: 25 },
      { title: 'متحف التاريخ', description: 'اعرف حكاية المدينة من بدايتها لحد النهارده.', baseCost: 15 },
      { title: 'الحي التراثي', description: 'اتمشى بين مباني ومساجد وكنايس وبوابات عمرها مئات السنين.', baseCost: 5 },
    ],
    food: [
      { title: 'غدا في مطعم محلي مشهور', description: 'جرّب الأكلة المميزة للمنطقة في مكان تقييمه عالي.', baseCost: 15 },
      { title: 'جولة أكل الشارع', description: 'دوق 6–8 أكلات مشهورة مع مرشد محلي.', baseCost: 35 },
      { title: 'عشا بفيو حلو', description: 'اختم يومك في مطعم على السطح أو على المية.', baseCost: 40 },
    ],
    nature: [
      { title: 'حديقة المدينة', description: 'تمشية هادية في أكبر مساحة خضرا في البلد.', baseCost: 0 },
      { title: 'هايك لنقطة بانوراما', description: 'مشي قصير لأحلى منظر بانورامي في المنطقة.', baseCost: 5 },
      { title: 'رحلة يوم للريف', description: 'بحيرات أو جبال أو صحرا — حسب الطبيعة اللي حواليك.', baseCost: 45 },
    ],
    adventure: [
      { title: 'نشاط مغامرة في الهوا الطلق', description: 'زيب لاين أو بيتش باجي أو غطس أو طيران شراعي حسب المكان.', baseCost: 70 },
      { title: 'جولة بالعجل', description: 'لف أماكن أكتر بالعجلة مع مجموعة صغيرة.', baseCost: 30 },
      { title: 'رحلة مركب أو كاياك', description: 'شوف المدينة من على المية.', baseCost: 40 },
    ],
    beaches: [
      { title: 'صباحية على البحر', description: 'عوم وشمس وعصير فريش على الشط.', baseCost: 10 },
      { title: 'مكان سنوركلينج', description: 'أجّر المعدات واستكشف الشعاب أو الساحل الصخري.', baseCost: 25 },
      { title: 'الغروب على الشط', description: 'اقعد في كافيه على البحر أو مكان هادي وشوف الغروب.', baseCost: 10 },
    ],
    shopping: [
      { title: 'السوق الشعبي', description: 'فاصل على الهدايا والتوابل والمشغولات اليدوية.', baseCost: 30 },
      { title: 'شارع التسوق الرئيسي', description: 'ماركات محلية ومحلات وكافيهات في شارع واحد.', baseCost: 50 },
      { title: 'ورش الحرفيين', description: 'اشتري من الصناع مباشرة وشوف الحاجة بتتعمل إزاي.', baseCost: 30 },
    ],
    nightlife: [
      { title: 'سهرة في الحي الحيوي', description: 'كافيهات وموسيقى لايف في المكان اللي أهل البلد بيسهروا فيه.', baseCost: 25 },
      { title: 'سوق ليلي', description: 'سناكس وأنوار وتسوق لآخر الليل.', baseCost: 20 },
      { title: 'مكان موسيقى لايف', description: 'اسمع فرقة محلية أو دي جي.', baseCost: 30 },
    ],
    relaxation: [
      { title: 'سبا واسترخاء', description: 'حمام تركي أو مساج أو سبا عشان تفصل.', baseCost: 45 },
      { title: 'صباحية في كافيه', description: 'قهوة وكتاب ومن غير أي مواعيد.', baseCost: 8 },
      { title: 'تمشية في جنينة أو على المية', description: 'مشي خفيف على راحتك.', baseCost: 0 },
    ],
  },
};

const TIPS: Record<Lang, { always: string[]; low: string; medium: string; high: string; book: (c: string) => string }> = {
  en: {
    book: (c) => `Book your top attractions in ${c} online in advance to skip the queues.`,
    always: ['Keep a digital and a paper copy of your passport and bookings.', 'Download offline maps before you go so you can navigate without data.'],
    low: 'Use public transport and eat where locals eat — it is cheaper and often better.',
    medium: 'Mix ride-hailing for long trips with walking in the centre to balance cost and comfort.',
    high: 'Consider a private guide for the main sights — it saves time and adds depth.',
  },
  ar: {
    book: (c) => `احجز أهم الأماكن في ${c} أونلاين بدري عشان متقفش في طوابير.`,
    always: ['خلي معاك نسخة ورق ونسخة على الموبايل من الباسبور والحجوزات.', 'نزّل الخرائط أوفلاين قبل ما تسافر عشان تعرف تتحرك من غير نت.'],
    low: 'استخدم المواصلات العامة وكُل في الأماكن اللي أهل البلد بياكلوا فيها — أرخص وغالباً أحلى.',
    medium: 'اجمع بين أوبر للمسافات الطويلة والمشي في وسط البلد عشان توازن بين التكلفة والراحة.',
    high: 'فكّر في مرشد خاص للأماكن الأساسية — هيوفر وقتك ويعرفك تفاصيل أكتر.',
  },
};

const MULT = { low: 0.5, medium: 1, high: 2.2 } as const;
const HOTEL = { low: 25, medium: 80, high: 250 } as const;

export function generateMockTrip(req: TripRequest): Trip {
  const lang: Lang = req.language === 'ar' ? 'ar' : 'en';
  const dict = translations[lang];
  const label = (i: string) => dict[interestKey(i)];
  const n = Math.max(1, tripLength(req.startDate, req.endDate));
  const interests = req.interests.length ? req.interests : ['culture', 'food', 'nature'];
  const m = MULT[req.budget];
  const city = req.destination.trim();

  const pick = (key: string, i: number): Template => {
    const list = T[lang][key] ?? T[lang].culture;
    return list[i % list.length];
  };
  const toActivity = (time: string, category: string, t: Template): Activity => ({
    time,
    title: t.title,
    description: t.description,
    category,
    location: `${t.title}, ${city}`,
    estimatedCost: Math.round(t.baseCost * m * req.travelers),
  });

  const days: DayPlan[] = Array.from({ length: n }, (_, i) => {
    const main = interests[i % interests.length];
    const second = interests[(i + 1) % interests.length];
    const evening = i % 2 ? 'nightlife' : 'food';
    const and = lang === 'ar' ? ' و' : ' & ';
    let title = label(main) + and + label(second);
    if (i === 0) title = (lang === 'ar' ? 'الوصول و' : 'Arrival & ') + label(main);
    else if (i === n - 1 && n > 1) title = label(main) + (lang === 'ar' ? ' والمغادرة' : ' & Departure');

    return {
      day: i + 1,
      date: addDays(req.startDate, i),
      title,
      activities: [
        toActivity('09:00', main, pick(main, i)),
        toActivity('12:30', 'food', pick('food', 0)),
        toActivity('15:00', second, pick(second, i + 1)),
        toActivity('19:30', evening, pick(evening, i % 2 ? i : 2)),
      ],
    };
  });

  const activitiesTotal = days.flatMap((d) => d.activities).reduce((s, a) => s + a.estimatedCost, 0);
  const rooms = Math.ceil(req.travelers / 2);
  const estimatedTotal = activitiesTotal + HOTEL[req.budget] * rooms * Math.max(1, n - 1);
  const tips = TIPS[lang];

  return {
    id: crypto.randomUUID(),
    destination: city,
    startDate: req.startDate,
    endDate: req.endDate,
    travelers: req.travelers,
    budget: req.budget,
    interests,
    notes: req.notes,
    days,
    tips: [tips.book(city), ...tips.always, tips[req.budget]],
    estimatedTotal,
    currency: 'USD',
    createdAt: new Date().toISOString(),
  };
}
