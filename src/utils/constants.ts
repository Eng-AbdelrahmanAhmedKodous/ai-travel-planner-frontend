import type { Budget } from '../types';

// Labels come from translations: t(`interest.${id}`) and t(`budget.${id}`)
export const INTERESTS = [
  { id: 'culture', emoji: '🏛️' },
  { id: 'history', emoji: '📜' },
  { id: 'food', emoji: '🍽️' },
  { id: 'nature', emoji: '🌿' },
  { id: 'adventure', emoji: '🧗' },
  { id: 'beaches', emoji: '🏖️' },
  { id: 'shopping', emoji: '🛍️' },
  { id: 'nightlife', emoji: '🌙' },
  { id: 'relaxation', emoji: '🧘' },
] as const;

export type InterestId = (typeof INTERESTS)[number]['id'];

export const BUDGETS: { id: Budget; emoji: string }[] = [
  { id: 'low', emoji: '💸' },
  { id: 'medium', emoji: '💳' },
  { id: 'high', emoji: '💎' },
];

export const interestEmoji = (id: string) => INTERESTS.find((i) => i.id === id)?.emoji ?? '📍';

/** Typed helper so `t(interestKey(id))` compiles for any interest id. */
export const interestKey = (id: string) => `interest.${(INTERESTS.some((i) => i.id === id) ? id : 'culture') as InterestId}` as const;
