export const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000/api';
/** Python AI service. When set, mock mode still uses the real AI for trip generation. */
export const AI_URL = (import.meta.env.VITE_AI_URL ?? '').replace(/\/$/, '');
export const USE_MOCK = (import.meta.env.VITE_USE_MOCK ?? 'true') === 'true';

const TOKEN_KEY = 'atp_token';

export const tokenStore = {
  get: () => localStorage.getItem(TOKEN_KEY),
  set: (t: string) => localStorage.setItem(TOKEN_KEY, t),
  clear: () => localStorage.removeItem(TOKEN_KEY),
};

/** Small fetch wrapper: JSON in/out, Bearer token, readable errors. */
export async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = tokenStore.get();
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const body = await res.json();
      // NestJS error format: { statusCode, message, error }
      message = Array.isArray(body.message) ? body.message.join(', ') : body.message ?? message;
    } catch {
      /* non-JSON error body */
    }
    throw new Error(message);
  }

  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}

export const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));
