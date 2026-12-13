import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { tripService } from '../api/services';
import type { Activity, Trip } from '../types';
import Loader from '../components/Loader';
import { BUDGETS, interestEmoji, interestLabel } from '../utils/constants';
import { formatDate, formatMoney, mapEmbedUrl, placeGradient } from '../utils/format';

export default function Itinerary() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [trip, setTrip] = useState<Trip | null>(null);
  const [error, setError] = useState('');
  const [dayIndex, setDayIndex] = useState(0);
  const [selected, setSelected] = useState<Activity | null>(null);

  useEffect(() => {
    if (!id) return;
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
          <Link to="/trips" className="btn btn--primary">Back to my trips</Link>
        </div>
      </div>
    );
  if (!trip) return <Loader text="Loading itinerary…" />;

  const day = trip.days[dayIndex];
  const dayCost = day.activities.reduce((s, a) => s + a.estimatedCost, 0);
  const mapQuery = selected?.location ?? trip.destination;
  const budget = BUDGETS.find((b) => b.id === trip.budget);

  const onDelete = async () => {
    if (!window.confirm(`Delete your trip to ${trip.destination}? This cannot be undone.`)) return;
    await tripService.remove(trip.id);
    navigate('/trips');
  };

  return (
    <div className="itinerary">
      <section className="itinerary__hero" style={{ background: placeGradient(trip.destination) }}>
        <div className="container">
          <Link to="/trips" className="back">← My trips</Link>
          <h1>{trip.destination}</h1>
          <div className="itinerary__meta">
            <span>📅 {formatDate(trip.startDate)} → {formatDate(trip.endDate)}</span>
            <span>🗓️ {trip.days.length} days</span>
            <span>👥 {trip.travelers} traveler{trip.travelers > 1 ? 's' : ''}</span>
            <span>{budget?.emoji} {budget?.label}</span>
          </div>
          <div className="itinerary__actions no-print">
            <button className="btn btn--light btn--sm" onClick={() => window.print()}>🖨️ Print / PDF</button>
            <button className="btn btn--danger btn--sm" onClick={onDelete}>🗑️ Delete</button>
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
                <strong>Day {d.day}</strong>
                <span>{formatDate(d.date, { day: 'numeric', month: 'short' })}</span>
              </button>
            ))}
          </div>

          {/* On screen: one day at a time. When printing: all days (see CSS). */}
          {trip.days.map((d, i) => (
            <section key={d.day} className={`card day ${i === dayIndex ? '' : 'print-only'}`}>
              <div className="day__head">
                <div>
                  <h2>Day {d.day}: {d.title}</h2>
                  <p className="muted small">{formatDate(d.date, { weekday: 'long', day: 'numeric', month: 'long' })}</p>
                </div>
                {i === dayIndex && <span className="badge badge--soft">~{formatMoney(dayCost, trip.currency)}</span>}
              </div>

              <ol className="timeline">
                {d.activities.map((a, j) => (
                  <li
                    key={j}
                    className={`timeline__item ${selected === a ? 'is-selected' : ''}`}
                    onClick={() => setSelected(a)}
                  >
                    <div className="timeline__time">{a.time}</div>
                    <div className="timeline__dot">{interestEmoji(a.category)}</div>
                    <div className="timeline__content">
                      <h4>{a.title}</h4>
                      <p className="muted">{a.description}</p>
                      <div className="timeline__info small">
                        <span>📍 {a.location}</span>
                        <span>💵 {a.estimatedCost === 0 ? 'Free' : formatMoney(a.estimatedCost, trip.currency)}</span>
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
            <iframe title="map" src={mapEmbedUrl(mapQuery)} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
            <p className="small muted">{selected ? `📍 ${selected.title}` : 'Click an activity to see it on the map'}</p>
          </div>

          <div className="card summary">
            <h3>Trip summary</h3>
            <div className="summary__total">
              <span className="muted small">Estimated total</span>
              <strong>{formatMoney(trip.estimatedTotal, trip.currency)}</strong>
              <span className="muted small">incl. accommodation & activities</span>
            </div>
            <div className="tags">
              {trip.interests.map((i) => (
                <span className="tag" key={i}>{interestEmoji(i)} {interestLabel(i)}</span>
              ))}
            </div>
            {trip.notes && <p className="small"><b>Your notes:</b> {trip.notes}</p>}
          </div>

          <div className="card tips">
            <h3>💡 AI travel tips</h3>
            <ul>
              {trip.tips.map((t, i) => <li key={i}>{t}</li>)}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
