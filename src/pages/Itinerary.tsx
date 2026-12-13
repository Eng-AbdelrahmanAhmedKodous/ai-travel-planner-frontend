import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { tripService } from '../api/services';
import type { Activity, Trip } from '../types';
import Loader from '../components/Loader';
import { BUDGETS, interestEmoji, interestKey } from '../utils/constants';
import { mapEmbedUrl, placeGradient } from '../utils/format';
import { packingList } from '../utils/packing';
import { useSettings } from '../context/SettingsContext';

export default function Itinerary() {
  const { t, money, date, lang, currency } = useSettings();
  const { id } = useParams();
  const navigate = useNavigate();
  const [trip, setTrip] = useState<Trip | null>(null);
  const [error, setError] = useState('');
  const [dayIndex, setDayIndex] = useState(0);
  const [selected, setSelected] = useState<Activity | null>(null);
  const [packed, setPacked] = useState<string[]>([]);
  const [regenerating, setRegenerating] = useState(false);

  useEffect(() => {
    if (!id) return;
    setTrip(null);
    setDayIndex(0);
    setSelected(null);
    try {
      setPacked(JSON.parse(localStorage.getItem(`atp_pack_${id}`) ?? '[]'));
    } catch {
      setPacked([]);
    }
    tripService
      .get(id)
      .then(setTrip)
      .catch((e: Error) => setError(e.message));
  }, [id]);

  if (error)
    return (
      <div className="container page">
        <div className="empty">
          <div className="empty__icon">🧭</div>
          <h3>{error}</h3>
          <Link to="/trips" className="btn btn--primary">{t('nav.trips')}</Link>
        </div>
      </div>
    );
  if (!trip) return <Loader text={t('it.loading')} />;

  const day = trip.days[dayIndex];
  const dayCost = day.activities.reduce((s, a) => s + a.estimatedCost, 0);
  const mapQuery = selected?.location ?? trip.destination;
  const budget = BUDGETS.find((b) => b.id === trip.budget);
  const m = (v: number) => money(v, trip.currency);

  // Cost split by category (+ accommodation = the rest of the estimate)
  const byCategory: Record<string, number> = {};
  trip.days.flatMap((d) => d.activities).forEach((a) => {
    byCategory[a.category] = (byCategory[a.category] ?? 0) + a.estimatedCost;
  });
  const activitiesTotal = Object.values(byCategory).reduce((s, v) => s + v, 0);
  const breakdown = [
    { key: 'stay', label: t('it.stay'), value: Math.max(0, trip.estimatedTotal - activitiesTotal) },
    ...Object.entries(byCategory).map(([k, v]) => ({ key: k, label: `${interestEmoji(k)} ${t(interestKey(k))}`, value: v })),
  ]
    .filter((b) => b.value > 0)
    .sort((a, b) => b.value - a.value);
  const maxValue = Math.max(1, ...breakdown.map((b) => b.value));

  const packing = packingList(trip);
  const togglePacked = (key: string) => {
    const next = packed.includes(key) ? packed.filter((x) => x !== key) : [...packed, key];
    setPacked(next);
    localStorage.setItem(`atp_pack_${trip.id}`, JSON.stringify(next));
  };

  const onRegenerate = async () => {
    setRegenerating(true);
    try {
      const { destination, startDate, endDate, travelers, budget: b, interests, notes } = trip;
      const fresh = await tripService.generate({ destination, startDate, endDate, travelers, budget: b, interests, notes, language: lang });
      navigate(`/trips/${fresh.id}`);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setRegenerating(false);
    }
  };

  const onDelete = async () => {
    if (!window.confirm(t('it.confirmDelete', { dest: trip.destination }))) return;
    await tripService.remove(trip.id);
    navigate('/trips');
  };

  return (
    <div className="itinerary">
      <section className="itinerary__hero" style={{ background: placeGradient(trip.destination) }}>
        <div className="container">
          <Link to="/trips" className="back">{t('it.back')}</Link>
          <h1>{trip.destination}</h1>
          <div className="itinerary__meta">
            <span>📅 {date(trip.startDate)} → {date(trip.endDate)}</span>
            <span>🗓️ {t('common.days', { n: trip.days.length })}</span>
            <span>👥 {t('common.travelers', { n: trip.travelers })}</span>
            <span>{budget?.emoji} {t(`budget.${trip.budget}`)}</span>
          </div>
          <p className="itinerary__source">
            {trip.generatedBy?.startsWith('llm:') ? t('it.byAi', { model: trip.generatedBy.slice(4) }) : t('it.byMock')}
          </p>
          <div className="itinerary__actions no-print">
            <button className="btn btn--light btn--sm" onClick={onRegenerate} disabled={regenerating}>
              {regenerating ? t('it.generating') : t('it.regenerate')}
            </button>
            <button className="btn btn--light btn--sm" onClick={() => window.print()}>{t('it.print')}</button>
            <button className="btn btn--danger btn--sm" onClick={onDelete}>{t('it.delete')}</button>
          </div>
        </div>
      </section>

      <div className="container itinerary__layout">
        <div>
          <div className="day-tabs no-print">
            {trip.days.map((d, i) => (
              <button
                key={d.day}
                className={`day-tab ${i === dayIndex ? 'is-active' : ''}`}
                onClick={() => {
                  setDayIndex(i);
                  setSelected(null);
                }}
              >
                <strong>{t('common.day', { n: d.day })}</strong>
                <span>{date(d.date, { day: 'numeric', month: 'short' })}</span>
              </button>
            ))}
          </div>

          {/* On screen: one day at a time. When printing: all days (see CSS). */}
          {trip.days.map((d, i) => (
            <section key={d.day} className={`card day ${i === dayIndex ? '' : 'print-only'}`}>
              <div className="day__head">
                <div>
                  <h2>{t('common.day', { n: d.day })}: {d.title}</h2>
                  <p className="muted small">{date(d.date, { weekday: 'long', day: 'numeric', month: 'long' })}</p>
                </div>
                {i === dayIndex && <span className="badge badge--soft">~{m(dayCost)}</span>}
              </div>

              <ol className="timeline">
                {d.activities.map((a, j) => (
                  <li key={j} className={`timeline__item ${selected === a ? 'is-selected' : ''}`} onClick={() => setSelected(a)}>
                    <div className="timeline__time">{a.time}</div>
                    <div className="timeline__dot">{interestEmoji(a.category)}</div>
                    <div className="timeline__content">
                      <h4>{a.title}</h4>
                      <p className="muted">{a.description}</p>
                      <div className="timeline__info small">
                        <span>📍 {a.location}</span>
                        <span>💵 {a.estimatedCost === 0 ? t('common.free') : m(a.estimatedCost)}</span>
                      </div>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          ))}
        </div>

        <aside className="itinerary__side">
          <div className="card map-card no-print">
            <iframe title="map" src={mapEmbedUrl(mapQuery, lang)} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            <p className="small muted">{selected ? `📍 ${selected.title}` : t('it.mapHint')}</p>
          </div>

          <div className="card summary">
            <h3>{t('it.summary')}</h3>
            <div className="summary__total">
              <span className="muted small">{t('it.total')}</span>
              <strong>{m(trip.estimatedTotal)}</strong>
              <span className="muted small">{t('it.totalNote')}</span>
              {currency !== trip.currency && <span className="muted small">* {t('it.rates')}</span>}
            </div>
            <div className="tags">
              {trip.interests.map((i) => (
                <span className="tag" key={i}>{interestEmoji(i)} {t(interestKey(i))}</span>
              ))}
            </div>
            {trip.notes && <p className="small"><b>{t('it.notes')}</b> {trip.notes}</p>}
          </div>

          <div className="card breakdown">
            <h3>{t('it.breakdown')}</h3>
            {breakdown.map((b) => (
              <div key={b.key} className="breakdown__row">
                <div className="breakdown__label small">
                  <span>{b.label}</span>
                  <span>{m(b.value)}</span>
                </div>
                <div className="breakdown__track">
                  <div className="breakdown__bar" style={{ width: `${(b.value / maxValue) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div className="card packing">
            <div className="packing__head">
              <h3>{t('it.packing')}</h3>
              <span className="small muted">{packed.filter((p) => packing.some((x) => x.key === p)).length}/{packing.length}</span>
            </div>
            <ul>
              {packing.map((item) => (
                <li key={item.key}>
                  <label className={packed.includes(item.key) ? 'is-done' : ''}>
                    <input type="checkbox" checked={packed.includes(item.key)} onChange={() => togglePacked(item.key)} />
                    {t(item.key, item.vars)}
                  </label>
                </li>
              ))}
            </ul>
          </div>

          <div className="card tips">
            <h3>{t('it.tips')}</h3>
            <ul>
              {trip.tips.map((tip, i) => <li key={i}>{tip}</li>)}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
