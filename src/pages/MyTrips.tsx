import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { tripService } from '../api/services';
import type { Trip } from '../types';
import TripCard from '../components/TripCard';
import Loader from '../components/Loader';
import { today } from '../utils/format';

type Filter = 'all' | 'upcoming' | 'past';

export default function MyTrips() {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState<Filter>('all');
  const [q, setQ] = useState('');

  useEffect(() => {
    tripService
      .list()
      .then(setTrips)
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const shown = useMemo(() => {
    const t = today();
    return trips
      .filter((trip) => (filter === 'upcoming' ? trip.endDate >= t : filter === 'past' ? trip.endDate < t : true))
      .filter((trip) => trip.destination.toLowerCase().includes(q.trim().toLowerCase()));
  }, [trips, filter, q]);

  if (loading) return <Loader text="Loading your trips…" />;

  return (
    <div className="container page">
      <div className="page__head page__head--row">
        <div>
          <h1>My trips</h1>
          <p className="muted">{trips.length} saved trip{trips.length === 1 ? '' : 's'}</p>
        </div>
        <Link to="/plan" className="btn btn--primary">+ Plan a new trip</Link>
      </div>

      {error && <div className="alert alert--error">{error}</div>}

      {trips.length === 0 ? (
        <div className="empty">
          <div className="empty__icon">🧳</div>
          <h3>No trips yet</h3>
          <p className="muted">Your AI-generated itineraries will show up here.</p>
          <Link to="/plan" className="btn btn--primary">Plan your first trip</Link>
        </div>
      ) : (
        <>
          <div className="toolbar">
            <input className="search" placeholder="🔍 Search trips…" value={q} onChange={(e) => setQ(e.target.value)} />
            <div className="tabs">
              {(['all', 'upcoming', 'past'] as Filter[]).map((f) => (
                <button key={f} className={`tab ${filter === f ? 'is-active' : ''}`} onClick={() => setFilter(f)}>
                  {f[0].toUpperCase() + f.slice(1)}
                </button>
              ))}
            </div>
          </div>
          {shown.length === 0 ? (
            <div className="empty">No trips match this filter.</div>
          ) : (
            <div className="grid grid--3">
              {shown.map((t) => <TripCard key={t.id} trip={t} />)}
            </div>
          )}
        </>
      )}
    </div>
  );
}
