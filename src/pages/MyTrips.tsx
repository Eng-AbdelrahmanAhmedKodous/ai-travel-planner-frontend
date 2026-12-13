import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { tripService } from '../api/services';
import type { Trip } from '../types';
import TripCard from '../components/TripCard';
import Loader from '../components/Loader';
import { today } from '../utils/format';
import { useSettings } from '../context/SettingsContext';

type Filter = 'all' | 'upcoming' | 'past';

export default function MyTrips() {
  const { t } = useSettings();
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
    const now = today();
    return trips
      .filter((trip) => (filter === 'upcoming' ? trip.endDate >= now : filter === 'past' ? trip.endDate < now : true))
      .filter((trip) => trip.destination.toLowerCase().includes(q.trim().toLowerCase()));
  }, [trips, filter, q]);

  if (loading) return <Loader text={t('trips.loading')} />;

  return (
    <div className="container page">
      <div className="page__head page__head--row">
        <div>
          <h1>{t('trips.title')}</h1>
          <p className="muted">{t('trips.count', { n: trips.length })}</p>
        </div>
        <Link to="/plan" className="btn btn--primary">{t('trips.new')}</Link>
      </div>

      {error && <div className="alert alert--error">{error}</div>}

      {trips.length === 0 ? (
        <div className="empty">
          <div className="empty__icon">🧳</div>
          <h3>{t('trips.emptyT')}</h3>
          <p className="muted">{t('trips.emptyS')}</p>
          <Link to="/plan" className="btn btn--primary">{t('trips.first')}</Link>
        </div>
      ) : (
        <>
          <div className="toolbar">
            <input className="search" placeholder={t('trips.search')} value={q} onChange={(e) => setQ(e.target.value)} />
            <div className="tabs">
              {(['all', 'upcoming', 'past'] as Filter[]).map((f) => (
                <button key={f} className={`tab ${filter === f ? 'is-active' : ''}`} onClick={() => setFilter(f)}>
                  {t(`trips.${f}`)}
                </button>
              ))}
            </div>
          </div>
          {shown.length === 0 ? (
            <div className="empty">{t('trips.noMatch')}</div>
          ) : (
            <div className="grid grid--3">
              {shown.map((trip) => <TripCard key={trip.id} trip={trip} />)}
            </div>
          )}
        </>
      )}
    </div>
  );
}
