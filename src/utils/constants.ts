import type { Budget } from '../types';

export const INTERESTS: { id: string; label: string; emoji: string }[] = [
  { id: 'culture', label: 'Culture', emoji: '🏛️' },
  { id: 'history', label: 'History', emoji: '📜' },
  { id: 'food', label: 'Food', emoji: '🍽️' },
  { id: 'nature', label: 'Nature', emoji: '🌿' },
  { id: 'adventure', label: 'Adventure', emoji: '🧗' },
  { id: 'beaches', label: 'Beaches', emoji: '🏖️' },
  { id: 'shopping', label: 'Shopping', emoji: '🛍️' },
  { id: 'nightlife', label: 'Nightlife', emoji: '🌙' },
  { id: 'relaxation', label: 'Relaxation', emoji: '🧘' },
];

export const BUDGETS: { id: Budget; label: string; hint: string; emoji: string }[] = [
  { id: 'low', label: 'Budget', hint: 'Hostels, street food, public transport', emoji: '💸' },
  { id: 'medium', label: 'Moderate', hint: '3–4★ hotels, local restaurants', emoji: '💳' },
  { id: 'high', label: 'Luxury', hint: '5★ hotels, fine dining, private tours', emoji: '💎' },
];

export const interestLabel = (id: string) => INTERESTS.find((i) => i.id === id)?.label ?? id;
export const interestEmoji = (id: string) => INTERESTS.find((i) => i.id === id)?.emoji ?? '📍';
