import type { Destination } from '../types';

export const DESTINATIONS: Destination[] = [
  { id: 'cairo', name: 'Cairo', country: 'Egypt', emoji: '🐫', tags: ['history', 'culture', 'food'], bestTime: 'Oct – Apr', avgDailyCost: 60, description: 'Pyramids of Giza, the Grand Egyptian Museum and the buzz of Khan El-Khalili.',
    ar: { name: 'القاهرة', country: 'مصر', bestTime: 'أكتوبر – أبريل', description: 'أهرامات الجيزة، المتحف المصري الكبير، وزحمة خان الخليلي الحلوة.' } },
  { id: 'luxor', name: 'Luxor', country: 'Egypt', emoji: '🏺', tags: ['history', 'culture'], bestTime: 'Nov – Feb', avgDailyCost: 50, description: 'An open-air museum: Karnak, the Valley of the Kings and sunrise balloon rides.',
    ar: { name: 'الأقصر', country: 'مصر', bestTime: 'نوفمبر – فبراير', description: 'متحف مفتوح: معبد الكرنك، وادي الملوك، ورحلات البالون وقت الشروق.' } },
  { id: 'sharm', name: 'Sharm El-Sheikh', country: 'Egypt', emoji: '🐠', tags: ['beaches', 'adventure', 'relaxation'], bestTime: 'Mar – May, Sep – Nov', avgDailyCost: 80, description: 'Red Sea coral reefs, world-class diving and relaxed resorts.',
    ar: { name: 'شرم الشيخ', country: 'مصر', bestTime: 'مارس – مايو، سبتمبر – نوفمبر', description: 'شعاب البحر الأحمر المرجانية، غطس عالمي، ومنتجعات هادية.' } },
  { id: 'istanbul', name: 'Istanbul', country: 'Türkiye', emoji: '🕌', tags: ['culture', 'food', 'shopping', 'history'], bestTime: 'Apr – May, Sep – Nov', avgDailyCost: 90, description: 'Where Europe meets Asia: Hagia Sophia, the Grand Bazaar and Bosphorus cruises.',
    ar: { name: 'إسطنبول', country: 'تركيا', bestTime: 'أبريل – مايو، سبتمبر – نوفمبر', description: 'ملتقى أوروبا وآسيا: آيا صوفيا، البازار الكبير، ورحلات البوسفور.' } },
  { id: 'dubai', name: 'Dubai', country: 'UAE', emoji: '🏙️', tags: ['shopping', 'adventure', 'nightlife'], bestTime: 'Nov – Mar', avgDailyCost: 180, description: 'Skyscrapers, desert safaris and some of the biggest malls in the world.',
    ar: { name: 'دبي', country: 'الإمارات', bestTime: 'نوفمبر – مارس', description: 'ناطحات سحاب، سفاري في الصحرا، ومن أكبر المولات في العالم.' } },
  { id: 'paris', name: 'Paris', country: 'France', emoji: '🗼', tags: ['culture', 'food', 'shopping'], bestTime: 'Apr – Jun, Sep – Oct', avgDailyCost: 170, description: 'Art, cafés and boulevards — from the Louvre to Montmartre.',
    ar: { name: 'باريس', country: 'فرنسا', bestTime: 'أبريل – يونيو، سبتمبر – أكتوبر', description: 'فن وكافيهات وشوارع واسعة — من اللوفر لمونمارتر.' } },
  { id: 'rome', name: 'Rome', country: 'Italy', emoji: '🏛️', tags: ['history', 'culture', 'food'], bestTime: 'Apr – Jun, Sep – Oct', avgDailyCost: 140, description: 'The Colosseum, the Vatican and the best pasta of your life.',
    ar: { name: 'روما', country: 'إيطاليا', bestTime: 'أبريل – يونيو، سبتمبر – أكتوبر', description: 'الكولوسيوم، الفاتيكان، وأحلى باستا هتاكلها في حياتك.' } },
  { id: 'bali', name: 'Bali', country: 'Indonesia', emoji: '🌴', tags: ['beaches', 'nature', 'relaxation'], bestTime: 'Apr – Oct', avgDailyCost: 70, description: 'Rice terraces, temples, surf beaches and yoga retreats.',
    ar: { name: 'بالي', country: 'إندونيسيا', bestTime: 'أبريل – أكتوبر', description: 'مدرجات الأرز، المعابد، شواطئ ركوب الأمواج، ومنتجعات اليوجا.' } },
  { id: 'tokyo', name: 'Tokyo', country: 'Japan', emoji: '🗾', tags: ['culture', 'food', 'shopping', 'nightlife'], bestTime: 'Mar – May, Oct – Nov', avgDailyCost: 150, description: 'Neon streets, ancient shrines and endless food adventures.',
    ar: { name: 'طوكيو', country: 'اليابان', bestTime: 'مارس – مايو، أكتوبر – نوفمبر', description: 'شوارع النيون، المعابد القديمة، ومغامرات أكل مالهاش آخر.' } },
  { id: 'interlaken', name: 'Interlaken', country: 'Switzerland', emoji: '🏔️', tags: ['nature', 'adventure'], bestTime: 'Jun – Sep, Dec – Mar', avgDailyCost: 220, description: 'Alpine lakes, paragliding and gateway to the Jungfrau region.',
    ar: { name: 'إنترلاكن', country: 'سويسرا', bestTime: 'يونيو – سبتمبر، ديسمبر – مارس', description: 'بحيرات جبال الألب، الطيران الشراعي، وبوابة منطقة يونغفراو.' } },
  { id: 'marrakech', name: 'Marrakech', country: 'Morocco', emoji: '🕌', tags: ['culture', 'shopping', 'food'], bestTime: 'Mar – May, Sep – Nov', avgDailyCost: 65, description: 'Colourful souks, riads and day trips into the Atlas Mountains.',
    ar: { name: 'مراكش', country: 'المغرب', bestTime: 'مارس – مايو، سبتمبر – نوفمبر', description: 'أسواق ملونة، رياضات تقليدية، ورحلات يوم لجبال الأطلس.' } },
  { id: 'barcelona', name: 'Barcelona', country: 'Spain', emoji: '⛪', tags: ['beaches', 'culture', 'nightlife', 'food'], bestTime: 'May – Jun, Sep – Oct', avgDailyCost: 130, description: 'Gaudí architecture, tapas bars and Mediterranean beaches.',
    ar: { name: 'برشلونة', country: 'إسبانيا', bestTime: 'مايو – يونيو، سبتمبر – أكتوبر', description: 'عمارة غاودي، مطاعم التاباس، وشواطئ البحر المتوسط.' } },
];

/** Returns the destination's text in the chosen language. */
export const localized = (d: Destination, lang: string) =>
  lang === 'ar' && d.ar ? { ...d, ...d.ar } : d;
