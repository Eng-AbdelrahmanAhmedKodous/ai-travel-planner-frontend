import { Link } from 'react-router-dom';
import type { Trip } from '../types';
import { placeGradient } from '../utils/format';
import { interestEmoji } from '../utils/constants';
import { useSettings } from '../context/SettingsContext';

export default function TripCard({ trip }: { trip: Trip }) {
  const { t, money, date } = useSettings();
  return (
    <Link to={`/trips/${trip.id}`} className="card trip-card">
      <div className="trip-card__cover" style={{ background: placeGradient(trip.destination) }}>
        <h3>{trip.destination}</h3>
        <span className="badge">{t('common.days', { n: trip.days.length })}</span>
      </div>
      <div className="trip-card__body">
        <p className="small">📅 {date(trip.startDate)} → {date(trip.endDate)}</p>
        <p className="small">👥 {t('common.travelers', { n: trip.travelers })} · 💰 ~{money(trip.estimatedTotal, trip.currency)}</p>
        <p className="small">{trip.interests.map(interestEmoji).join(' ')}</p>
      </div>
    </Link>
  );
}
