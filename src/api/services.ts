/**
 * All backend calls live here. Each function has two paths:
 *  - real:  calls the NestJS API (see README for the endpoint contract)
 *  - mock:  works offline using localStorage, so the UI can be demoed anytime
 * Switch with VITE_USE_MOCK in .env
 */
import { AI_URL, USE_MOCK, delay, request, tokenStore } from './client';
import type { AuthResponse, Destination, Trip, TripRequest, User } from '../types';
import { generateMockTrip } from '../mock/aiGenerator';
import { DESTINATIONS } from '../mock/destinations';

/* ---------- mock storage helpers ---------- */
type StoredUser = User & { password: string };
const read = <T,>(k: string, fallback: T): T => {
  try {
    return JSON.parse(localStorage.getItem(k) ?? '') as T;
  } catch {
    return fallback;
  }
};
const write = (k: string, v: unknown) => localStorage.setItem(k, JSON.stringify(v));
const USERS = 'atp_mock_users';
const tripsKey = (userId: string) => `atp_mock_trips_${userId}`;
const publicUser = ({ password: _p, ...u }: StoredUser): User => u;
const currentMockUser = (): StoredUser => {
  const id = tokenStore.get()?.replace('mock-', '');
  const user = read<StoredUser[]>(USERS, []).find((u) => u.id === id);
  if (!user) throw new Error('Session expired, please log in again');
  return user;
};

/* ---------- Auth ---------- */
export const authService = {
  async login(email: string, password: string): Promise<AuthResponse> {
    if (!USE_MOCK) return request('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) });
    await delay(400);
    const user = read<StoredUser[]>(USERS, []).find((u) => u.email === email.toLowerCase());
    if (!user || user.password !== password) throw new Error('Invalid email or password');
    return { accessToken: `mock-${user.id}`, user: publicUser(user) };
  },

  async register(name: string, email: string, password: string): Promise<AuthResponse> {
    if (!USE_MOCK) return request('/auth/register', { method: 'POST', body: JSON.stringify({ name, email, password }) });
    await delay(400);
    const users = read<StoredUser[]>(USERS, []);
    if (users.some((u) => u.email === email.toLowerCase())) throw new Error('This email is already registered');
    const user: StoredUser = {
      id: crypto.randomUUID(),
      name,
      email: email.toLowerCase(),
      password,
      preferences: { budget: 'medium', interests: ['culture', 'food'] },
    };
    write(USERS, [...users, user]);
    return { accessToken: `mock-${user.id}`, user: publicUser(user) };
  },

  async me(): Promise<User> {
    if (!USE_MOCK) return request('/users/me');
    return publicUser(currentMockUser());
  },

  async updateProfile(data: Partial<User>): Promise<User> {
    if (!USE_MOCK) return request('/users/me', { method: 'PATCH', body: JSON.stringify(data) });
    await delay(300);
    const me = currentMockUser();
    const updated = { ...me, ...data, id: me.id };
    write(USERS, read<StoredUser[]>(USERS, []).map((u) => (u.id === me.id ? updated : u)));
    return publicUser(updated);
  },
};

/* ---------- Trips (AI) ---------- */

/** Calls the Python AI service directly (demo without NestJS). Returns null if it is not running. */
async function generateWithAiService(req: TripRequest): Promise<Trip | null> {
  if (!AI_URL) return null;
  let res: Response;
  try {
    res = await fetch(`${AI_URL}/ai/generate-trip`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(req),
    });
  } catch {
    console.warn(`AI service not reachable at ${AI_URL} — using the offline generator`);
    return null;
  }
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    const detail = body.detail;
    throw new Error(Array.isArray(detail) ? detail.map((d: { msg: string }) => d.msg).join(', ') : detail ?? `AI service error (${res.status})`);
  }
  return res.json();
}
export const tripService = {
  /** Sends the user's preferences to the AI and returns a saved itinerary. */
  async generate(req: TripRequest): Promise<Trip> {
    if (!USE_MOCK) return request('/trips/generate', { method: 'POST', body: JSON.stringify(req) });
    const me = currentMockUser();
    const trip = (await generateWithAiService(req)) ?? (await delay(1800), generateMockTrip(req));
    write(tripsKey(me.id), [trip, ...read<Trip[]>(tripsKey(me.id), [])]);
    return trip;
  },

  async list(): Promise<Trip[]> {
    if (!USE_MOCK) return request('/trips');
    await delay(250);
    return read<Trip[]>(tripsKey(currentMockUser().id), []);
  },

  async get(id: string): Promise<Trip> {
    if (!USE_MOCK) return request(`/trips/${id}`);
    await delay(200);
    const trip = read<Trip[]>(tripsKey(currentMockUser().id), []).find((t) => t.id === id);
    if (!trip) throw new Error('Trip not found');
    return trip;
  },

  async remove(id: string): Promise<void> {
    if (!USE_MOCK) return request(`/trips/${id}`, { method: 'DELETE' });
    const key = tripsKey(currentMockUser().id);
    write(key, read<Trip[]>(key, []).filter((t) => t.id !== id));
  },
};

/* ---------- Destinations ---------- */
export const destinationService = {
  async list(): Promise<Destination[]> {
    if (!USE_MOCK) return request('/destinations');
    await delay(200);
    return DESTINATIONS;
  },
};
