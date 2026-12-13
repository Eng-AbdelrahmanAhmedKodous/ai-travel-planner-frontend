import type { Destination } from '../types';

export const DESTINATIONS: Destination[] = [
  { id: 'cairo', name: 'Cairo', country: 'Egypt', emoji: '🐫', tags: ['history', 'culture', 'food'], bestTime: 'Oct – Apr', avgDailyCost: 60, description: 'Pyramids of Giza, the Grand Egyptian Museum and the buzz of Khan El-Khalili.' },
  { id: 'luxor', name: 'Luxor', country: 'Egypt', emoji: '🏺', tags: ['history', 'culture'], bestTime: 'Nov – Feb', avgDailyCost: 50, description: 'An open-air museum: Karnak, the Valley of the Kings and sunrise balloon rides.' },
  { id: 'sharm', name: 'Sharm El-Sheikh', country: 'Egypt', emoji: '🐠', tags: ['beaches', 'adventure', 'relaxation'], bestTime: 'Mar – May, Sep – Nov', avgDailyCost: 80, description: 'Red Sea coral reefs, world-class diving and relaxed resorts.' },
  { id: 'istanbul', name: 'Istanbul', country: 'Türkiye', emoji: '🕌', tags: ['culture', 'food', 'shopping', 'history'], bestTime: 'Apr – May, Sep – Nov', avgDailyCost: 90, description: 'Where Europe meets Asia: Hagia Sophia, the Grand Bazaar and Bosphorus cruises.' },
  { id: 'dubai', name: 'Dubai', country: 'UAE', emoji: '🏙️', tags: ['shopping', 'adventure', 'nightlife'], bestTime: 'Nov – Mar', avgDailyCost: 180, description: 'Skyscrapers, desert safaris and some of the biggest malls in the world.' },
  { id: 'paris', name: 'Paris', country: 'France', emoji: '🗼', tags: ['culture', 'food', 'shopping'], bestTime: 'Apr – Jun, Sep – Oct', avgDailyCost: 170, description: 'Art, cafés and boulevards — from the Louvre to Montmartre.' },
  { id: 'rome', name: 'Rome', country: 'Italy', emoji: '🏛️', tags: ['history', 'culture', 'food'], bestTime: 'Apr – Jun, Sep – Oct', avgDailyCost: 140, description: 'The Colosseum, the Vatican and the best pasta of your life.' },
  { id: 'bali', name: 'Bali', country: 'Indonesia', emoji: '🌴', tags: ['beaches', 'nature', 'relaxation'], bestTime: 'Apr – Oct', avgDailyCost: 70, description: 'Rice terraces, temples, surf beaches and yoga retreats.' },
  { id: 'tokyo', name: 'Tokyo', country: 'Japan', emoji: '🗾', tags: ['culture', 'food', 'shopping', 'nightlife'], bestTime: 'Mar – May, Oct – Nov', avgDailyCost: 150, description: 'Neon streets, ancient shrines and endless food adventures.' },
  { id: 'interlaken', name: 'Interlaken', country: 'Switzerland', emoji: '🏔️', tags: ['nature', 'adventure'], bestTime: 'Jun – Sep, Dec – Mar', avgDailyCost: 220, description: 'Alpine lakes, paragliding and gateway to the Jungfrau region.' },
  { id: 'marrakech', name: 'Marrakech', country: 'Morocco', emoji: '🕌', tags: ['culture', 'shopping', 'food'], bestTime: 'Mar – May, Sep – Nov', avgDailyCost: 65, description: 'Colourful souks, riads and day trips into the Atlas Mountains.' },
  { id: 'barcelona', name: 'Barcelona', country: 'Spain', emoji: '⛪', tags: ['beaches', 'culture', 'nightlife', 'food'], bestTime: 'May – Jun, Sep – Oct', avgDailyCost: 130, description: 'Gaudí architecture, tapas bars and Mediterranean beaches.' },
];
