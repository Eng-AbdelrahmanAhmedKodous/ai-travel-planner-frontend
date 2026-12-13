/**
 * Offline stand-in for the Python AI service.
 * Produces a believable itinerary so the UI can be built and demoed
 * before the real AI endpoint (OpenAI + Places API) is ready.
 */
import type { Activity, DayPlan, Trip, TripRequest } from '../types';
import { addDays, tripLength } from '../utils/format';
import { interestLabel } from '../utils/constants';

type Template = { title: string; description: string; category: string; baseCost: number };

const T: Record<string, Template[]> = {
  culture: [
    { title: 'Main art museum', description: 'Spend the morning with the city\'s most important art and artefacts.', category: 'culture', baseCost: 20 },
    { title: 'Old town walking tour', description: 'A guided walk through the historic centre and its hidden corners.', category: 'culture', baseCost: 15 },
    { title: 'Local theatre or music show', description: 'Catch a traditional performance to feel the local culture.', category: 'culture', baseCost: 30 },
  ],
  history: [
    { title: 'Ancient landmark visit', description: 'Explore the most famous historic site — go early to beat the crowds.', category: 'history', baseCost: 25 },
    { title: 'History museum', description: 'Understand the story of the city from its origins to today.', category: 'history', baseCost: 15 },
    { title: 'Heritage district', description: 'Wander between centuries-old buildings, mosques, churches and gates.', category: 'history', baseCost: 5 },
  ],
  food: [
    { title: 'Lunch at a local favourite', description: 'Try the signature dish of the region at a well-rated local spot.', category: 'food', baseCost: 15 },
    { title: 'Street-food tour', description: 'Taste 6–8 classic bites with a local guide.', category: 'food', baseCost: 35 },
    { title: 'Dinner with a view', description: 'End the day at a rooftop or waterfront restaurant.', category: 'food', baseCost: 40 },
  ],
  nature: [
    { title: 'City park & gardens', description: 'A relaxed walk through the largest green space in town.', category: 'nature', baseCost: 0 },
    { title: 'Scenic viewpoint hike', description: 'A short hike to the best panoramic view of the area.', category: 'nature', baseCost: 5 },
    { title: 'Day trip to the countryside', description: 'Lakes, mountains or desert — whatever nature is nearby.', category: 'nature', baseCost: 45 },
  ],
  adventure: [
    { title: 'Outdoor adventure activity', description: 'Ziplining, quad biking, diving or paragliding depending on the location.', category: 'adventure', baseCost: 70 },
    { title: 'Bike tour', description: 'Cover more ground on two wheels with a small group.', category: 'adventure', baseCost: 30 },
    { title: 'Boat or kayak trip', description: 'See the city from the water.', category: 'adventure', baseCost: 40 },
  ],
  beaches: [
    { title: 'Beach morning', description: 'Swim, sunbathe and grab fresh juice by the sea.', category: 'beaches', baseCost: 10 },
    { title: 'Snorkelling spot', description: 'Rent gear and explore the reef or rocky coast.', category: 'beaches', baseCost: 25 },
    { title: 'Sunset at the shore', description: 'Find a beach bar or quiet spot to watch the sunset.', category: 'beaches', baseCost: 10 },
  ],
  shopping: [
    { title: 'Traditional market', description: 'Haggle for souvenirs, spices and handmade crafts.', category: 'shopping', baseCost: 30 },
    { title: 'Main shopping street', description: 'Local brands, boutiques and cafés in one walkable strip.', category: 'shopping', baseCost: 50 },
    { title: 'Artisan workshops', description: 'Buy directly from local makers and see how things are made.', category: 'shopping', baseCost: 30 },
  ],
  nightlife: [
    { title: 'Evening in the lively district', description: 'Cafés, live music and people-watching where the locals go out.', category: 'nightlife', baseCost: 25 },
    { title: 'Night market', description: 'Snacks, lights and late-night shopping.', category: 'nightlife', baseCost: 20 },
    { title: 'Live music venue', description: 'Catch a local band or DJ set.', category: 'nightlife', baseCost: 30 },
  ],
  relaxation: [
    { title: 'Spa & wellness', description: 'Hammam, massage or spa session to recharge.', category: 'relaxation', baseCost: 45 },
    { title: 'Slow café morning', description: 'Coffee, a book and no schedule.', category: 'relaxation', baseCost: 8 },
    { title: 'Garden or waterfront stroll', description: 'An easy walk at your own pace.', category: 'relaxation', baseCost: 0 },
  ],
};

const MULT = { low: 0.5, medium: 1, high: 2.2 } as const;
const HOTEL = { low: 25, medium: 80, high: 250 } as const;

const pick = (key: string, i: number): Template => {
  const list = T[key] ?? T.culture;
  return list[i % list.length];
};

export function generateMockTrip(req: TripRequest): Trip {
  const n = Math.max(1, tripLength(req.startDate, req.endDate));
  const interests = req.interests.length ? req.interests : ['culture', 'food', 'nature'];
  const m = MULT[req.budget];
  const city = req.destination.trim();

  const toActivity = (time: string, t: Template): Activity => ({
    time,
    title: t.title,
    description: t.description,
    category: t.category,
    location: `${t.title}, ${city}`,
    estimatedCost: Math.round(t.baseCost * m * req.travelers),
  });

  const days: DayPlan[] = Array.from({ length: n }, (_, i) => {
    const main = interests[i % interests.length];
    const second = interests[(i + 1) % interests.length];
    let title = `${interestLabel(main)} & ${interestLabel(second)}`;
    if (i === 0) title = `Arrival & ${interestLabel(main)}`;
    else if (i === n - 1 && n > 1) title = `${interestLabel(main)} & Departure`;

    return {
      day: i + 1,
      date: addDays(req.startDate, i),
      title,
      activities: [
        toActivity('09:00', pick(main, i)),
        toActivity('12:30', pick('food', 0)),
        toActivity('15:00', pick(second, i + 1)),
        toActivity('19:30', pick(i % 2 ? 'nightlife' : 'food', i % 2 ? i : 2)),
      ],
    };
  });

  const activitiesTotal = days.flatMap((d) => d.activities).reduce((s, a) => s + a.estimatedCost, 0);
  const rooms = Math.ceil(req.travelers / 2);
  const estimatedTotal = activitiesTotal + HOTEL[req.budget] * rooms * Math.max(1, n - 1);

  const tips = [
    `Book your top attractions in ${city} online in advance to skip the queues.`,
    'Keep a digital and a paper copy of your passport and bookings.',
    'Download offline maps before you go so you can navigate without data.',
    req.budget === 'low'
      ? 'Use public transport and eat where locals eat — it is cheaper and often better.'
      : req.budget === 'high'
        ? 'Consider a private guide for the main sights — it saves time and adds depth.'
        : 'Mix ride-hailing for long trips with walking in the centre to balance cost and comfort.',
  ];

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
    tips,
    estimatedTotal,
    currency: 'USD',
    createdAt: new Date().toISOString(),
  };
}
