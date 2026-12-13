import { Link } from 'react-router-dom';
import type { Trip } from '../types';
import { formatDate, formatMoney, placeGradient } from '../utils/format';
import { interestEmoji } from '../utils/constants';

export default function TripCard({ trip }: { trip: Trip }) {
  return (
    <Link to={`/trips/${trip.id}`} className="card trip-card">
      <div className="trip-card__cover" style={{ background: placeGradient(trip.destination) }}>
        <h3>{trip.destination}</h3>
        <span className="badge">{trip.days.length} days</span>
      </div>
      <div className="trip-card__body">
        <p className="small">📅 {formatDate(trip.startDate)} → {formatDate(trip.endDate)}</p>
        <p className="small">👥 {trip.travelers} traveler{trip.travelers > 1 ? 's' : ''} · 💰 ~{formatMoney(trip.estimatedTotal, trip.currency)}</p>
        <p className="small">{trip.interests.map(interestEmoji).join(' ')}</p>
      </div>
    </Link>
  );
}
