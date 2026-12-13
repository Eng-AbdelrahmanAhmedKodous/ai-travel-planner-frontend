import type { Trip } from '../types';
import type { TKey } from '../i18n/translations';

export interface PackItem {
  key: TKey;
  vars?: Record<string, number>;
}

const BASE: TKey[] = ['pack.passport', 'pack.charger', 'pack.adapter', 'pack.shoes', 'pack.bottle', 'pack.meds'];

const BY_INTEREST: Record<string, TKey[]> = {
  beaches: ['pack.swimsuit', 'pack.sunscreen', 'pack.sunglasses', 'pack.flipflops'],
  nature: ['pack.raincoat', 'pack.repellent', 'pack.backpack'],
  adventure: ['pack.sportswear', 'pack.camera', 'pack.insurance'],
  culture: ['pack.modest', 'pack.guidebook'],
  history: ['pack.studentCard', 'pack.notebook'],
  nightlife: ['pack.outfit'],
  shopping: ['pack.bag'],
  relaxation: ['pack.book', 'pack.earplugs'],
  food: ['pack.antacids'],
};

/** Rule-based packing list built from the trip's interests, length and budget. */
export function packingList(trip: Trip): PackItem[] {
  const keys = new Set<TKey>(BASE);
  trip.interests.forEach((i) => (BY_INTEREST[i] ?? []).forEach((k) => keys.add(k)));
  if (trip.budget === 'low') keys.add('pack.padlock');
  if (trip.travelers > 2) keys.add('pack.groupChat');
  return [...[...keys].map((key) => ({ key })), { key: 'pack.clothes', vars: { n: trip.days.length } }];
}
