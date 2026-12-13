import { useState, type FormEvent } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { tripService } from '../api/services';
import { useAuth } from '../context/AuthContext';
import { useSettings } from '../context/SettingsContext';
import type { TripRequest } from '../types';
import { BUDGETS, INTERESTS } from '../utils/constants';
import { addDays, today, tripLength } from '../utils/format';

const LOADING_MESSAGES = ['plan.msg1', 'plan.msg2', 'plan.msg3', 'plan.msg4'] as const;

export default function PlanTrip() {
  const { user } = useAuth();
  const { t, lang } = useSettings();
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
    if (!form.destination.trim()) return setError(t('err.dest'));
    if (form.startDate < today()) return setError(t('err.past'));
    if (days < 1) return setError(t('err.endAfter'));
    if (days > 14) return setError(t('err.max14'));
    if (form.interests.length === 0) return setError(t('err.interest'));

    setBusy(true);
    setMsgIndex(0);
    const timer = setInterval(() => setMsgIndex((i) => (i + 1) % LOADING_MESSAGES.length), 900);
    try {
      const trip = await tripService.generate({ ...form, destination: form.destination.trim(), language: lang });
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
        <h2>{t('plan.planning', { dest: form.destination })}</h2>
        <p className="muted">{t(LOADING_MESSAGES[msgIndex])}</p>
        <div className="progress"><div className="progress__bar" /></div>
      </div>
    );
  }

  return (
    <div className="container page page--narrow">
      <div className="page__head">
        <h1>{t('plan.title')}</h1>
        <p className="muted">{t('plan.sub')}</p>
      </div>

      <form className="card form-card" onSubmit={onSubmit}>
        {error && <div className="alert alert--error">{error}</div>}

        <label className="field">
          <span>{t('plan.destination')}</span>
          <input maxLength={100} value={form.destination} onChange={(e) => update('destination', e.target.value)} placeholder={t('plan.destPh')} />
        </label>

        <div className="row row--3">
          <label className="field">
            <span>{t('plan.start')}</span>
            <input type="date" min={today()} value={form.startDate} onChange={(e) => update('startDate', e.target.value)} />
          </label>
          <label className="field">
            <span>{t('plan.end')}</span>
            <input type="date" min={form.startDate} value={form.endDate} onChange={(e) => update('endDate', e.target.value)} />
          </label>
          <label className="field">
            <span>{t('plan.travelers')}</span>
            <input type="number" min={1} max={20} value={form.travelers} onChange={(e) => update('travelers', Math.max(1, Number(e.target.value)))} />
          </label>
        </div>
        {days > 0 && <p className="small muted">{t('plan.length')} <b>{t('common.days', { n: days })}</b></p>}

        <div className="field">
          <span>{t('plan.budget')}</span>
          <div className="budget-options">
            {BUDGETS.map((b) => (
              <button type="button" key={b.id} className={`budget-option ${form.budget === b.id ? 'is-active' : ''}`} onClick={() => update('budget', b.id)}>
                <span className="budget-option__emoji">{b.emoji}</span>
                <strong>{t(`budget.${b.id}`)}</strong>
                <span className="small muted">{t(`budget.${b.id}.hint`)}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="field">
          <span>{t('plan.interests')} <small className="muted">{t('plan.chooseMore')}</small></span>
          <div className="chips">
            {INTERESTS.map((i) => (
              <button type="button" key={i.id} className={`chip ${form.interests.includes(i.id) ? 'is-active' : ''}`} onClick={() => toggleInterest(i.id)}>
                {i.emoji} {t(`interest.${i.id}`)}
              </button>
            ))}
          </div>
        </div>

        <label className="field">
          <span>{t('plan.notes')} <small className="muted">{t('plan.optional')}</small></span>
          <textarea rows={3} maxLength={500} value={form.notes} onChange={(e) => update('notes', e.target.value)} placeholder={t('plan.notesPh')} />
        </label>

        <button className="btn btn--primary btn--block btn--lg">{t('plan.generate')}</button>
      </form>
    </div>
  );
}
