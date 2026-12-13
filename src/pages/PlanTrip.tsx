import { useState, type FormEvent } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { tripService } from '../api/services';
import { useAuth } from '../context/AuthContext';
import type { Budget, TripRequest } from '../types';
import { BUDGETS, INTERESTS } from '../utils/constants';
import { addDays, today, tripLength } from '../utils/format';

const LOADING_MESSAGES = [
  'Analysing your preferences…',
  'Finding the best places…',
  'Optimising your daily routes…',
  'Estimating your budget…',
];

export default function PlanTrip() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();

  const [form, setForm] = useState<TripRequest>({
    destination: params.get('destination') ?? '',
    startDate: addDays(today(), 14),
    endDate: addDays(today(), 17),
    travelers: 2,
    budget: user?.preferences?.budget ?? 'medium',
    interests: user?.preferences?.interests ?? ['culture', 'food'],
    notes: '',
  });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [msgIndex, setMsgIndex] = useState(0);

  const update = <K extends keyof TripRequest>(k: K, v: TripRequest[K]) => setForm((f) => ({ ...f, [k]: v }));
  const toggleInterest = (id: string) =>
    update('interests', form.interests.includes(id) ? form.interests.filter((i) => i !== id) : [...form.interests, id]);

  const days = tripLength(form.startDate, form.endDate);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (!form.destination.trim()) return setError('Please enter a destination');
    if (form.startDate < today()) return setError('Start date cannot be in the past');
    if (days < 1) return setError('End date must be after the start date');
    if (days > 14) return setError('Trips can be up to 14 days');
    if (form.interests.length === 0) return setError('Choose at least one interest');

    setBusy(true);
    setMsgIndex(0);
    const timer = setInterval(() => setMsgIndex((i) => (i + 1) % LOADING_MESSAGES.length), 900);
    try {
      const trip = await tripService.generate({ ...form, destination: form.destination.trim() });
      navigate(`/trips/${trip.id}`);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      clearInterval(timer);
      setBusy(false);
    }
  };

  if (busy) {
    return (
      <div className="generating">
        <div className="generating__plane">✈️</div>
        <h2>Planning your trip to {form.destination}</h2>
        <p className="muted">{LOADING_MESSAGES[msgIndex]}</p>
        <div className="progress"><div className="progress__bar" /></div>
      </div>
    );
  }

  return (
    <div className="container page page--narrow">
      <div className="page__head">
        <h1>Plan a new trip</h1>
        <p className="muted">Tell the AI what you want — it will build a day-by-day itinerary.</p>
      </div>

      <form className="card form-card" onSubmit={onSubmit}>
        {error && <div className="alert alert--error">{error}</div>}

        <label className="field">
          <span>📍 Destination</span>
          <input value={form.destination} onChange={(e) => update('destination', e.target.value)} placeholder="City, Country — e.g. Rome, Italy" />
        </label>

        <div className="row row--3">
          <label className="field">
            <span>📅 Start date</span>
            <input type="date" min={today()} value={form.startDate} onChange={(e) => update('startDate', e.target.value)} />
          </label>
          <label className="field">
            <span>📅 End date</span>
            <input type="date" min={form.startDate} value={form.endDate} onChange={(e) => update('endDate', e.target.value)} />
          </label>
          <label className="field">
            <span>👥 Travelers</span>
            <input type="number" min={1} max={20} value={form.travelers} onChange={(e) => update('travelers', Math.max(1, Number(e.target.value)))} />
          </label>
        </div>
        {days > 0 && <p className="small muted">Trip length: <b>{days} day{days > 1 ? 's' : ''}</b></p>}

        <div className="field">
          <span>💰 Budget</span>
          <div className="budget-options">
            {BUDGETS.map((b) => (
              <button
                type="button"
                key={b.id}
                className={`budget-option ${form.budget === b.id ? 'is-active' : ''}`}
                onClick={() => update('budget', b.id as Budget)}
              >
                <span className="budget-option__emoji">{b.emoji}</span>
                <strong>{b.label}</strong>
                <span className="small muted">{b.hint}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="field">
          <span>❤️ Interests <small className="muted">(choose one or more)</small></span>
          <div className="chips">
            {INTERESTS.map((i) => (
              <button
                type="button"
                key={i.id}
                className={`chip ${form.interests.includes(i.id) ? 'is-active' : ''}`}
                onClick={() => toggleInterest(i.id)}
              >
                {i.emoji} {i.label}
              </button>
            ))}
          </div>
        </div>

        <label className="field">
          <span>📝 Anything else? <small className="muted">(optional)</small></span>
          <textarea
            rows={3}
            value={form.notes}
            onChange={(e) => update('notes', e.target.value)}
            placeholder="e.g. Travelling with kids, vegetarian food, avoid long walks…"
          />
        </label>

        <button className="btn btn--primary btn--block btn--lg">✨ Generate my itinerary</button>
      </form>
    </div>
  );
}
