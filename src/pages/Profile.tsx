import { useState, type FormEvent } from 'react';
import { useAuth } from '../context/AuthContext';
import type { Budget } from '../types';
import { BUDGETS, INTERESTS } from '../utils/constants';

export default function Profile() {
  const { user, updateUser } = useAuth();
  const [name, setName] = useState(user?.name ?? '');
  const [budget, setBudget] = useState<Budget>(user?.preferences?.budget ?? 'medium');
  const [interests, setInterests] = useState<string[]>(user?.preferences?.interests ?? []);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  if (!user) return null;

  const toggle = (id: string) => setInterests((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus(null);
    if (name.trim().length < 2) return setStatus({ type: 'error', text: 'Please enter your name' });
    setBusy(true);
    try {
      await updateUser({ name: name.trim(), preferences: { budget, interests } });
      setStatus({ type: 'success', text: 'Profile saved ✓' });
    } catch (err) {
      setStatus({ type: 'error', text: (err as Error).message });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="container page page--narrow">
      <div className="profile-head">
        <div className="avatar">{user.name.charAt(0).toUpperCase()}</div>
        <div>
          <h1>{user.name}</h1>
          <p className="muted">{user.email}</p>
        </div>
      </div>

      <form className="card form-card" onSubmit={onSubmit}>
        {status && <div className={`alert alert--${status.type}`}>{status.text}</div>}

        <h3>Personal info</h3>
        <div className="row">
          <label className="field">
            <span>Full name</span>
            <input value={name} onChange={(e) => setName(e.target.value)} />
          </label>
          <label className="field">
            <span>Email</span>
            <input value={user.email} disabled />
          </label>
        </div>

        <h3>Travel preferences</h3>
        <p className="muted small">These are used as defaults when you plan a new trip.</p>
        <div className="field">
          <span>Default budget</span>
          <div className="budget-options">
            {BUDGETS.map((b) => (
              <button type="button" key={b.id} className={`budget-option ${budget === b.id ? 'is-active' : ''}`} onClick={() => setBudget(b.id)}>
                <span className="budget-option__emoji">{b.emoji}</span>
                <strong>{b.label}</strong>
              </button>
            ))}
          </div>
        </div>
        <div className="field">
          <span>Favourite interests</span>
          <div className="chips">
            {INTERESTS.map((i) => (
              <button type="button" key={i.id} className={`chip ${interests.includes(i.id) ? 'is-active' : ''}`} onClick={() => toggle(i.id)}>
                {i.emoji} {i.label}
              </button>
            ))}
          </div>
        </div>

        <button className="btn btn--primary" disabled={busy}>{busy ? 'Saving…' : 'Save changes'}</button>
      </form>
    </div>
  );
}
