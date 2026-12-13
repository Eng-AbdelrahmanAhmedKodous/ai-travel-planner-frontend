import { Link } from 'react-router-dom';
import type { Destination } from '../types';
import { formatMoney, placeGradient } from '../utils/format';
import { interestEmoji } from '../utils/constants';

export default function DestinationCard({ d }: { d: Destination }) {
  return (
    <article className="card dest-card">
      <div className="dest-card__cover" style={{ background: placeGradient(d.name) }}>
        <span>{d.emoji}</span>
      </div>
      <div className="dest-card__body">
        <h3>{d.name}</h3>
        <p className="muted small">{d.country} · Best: {d.bestTime}</p>
        <p className="dest-card__desc">{d.description}</p>
        <div className="tags">
          {d.tags.map((t) => (
            <span key={t} className="tag">{interestEmoji(t)} {t}</span>
          ))}
        </div>
        <div className="dest-card__footer">
          <span className="small">~{formatMoney(d.avgDailyCost)}/day</span>
          <Link to={`/plan?destination=${encodeURIComponent(`${d.name}, ${d.country}`)}`} className="btn btn--primary btn--sm">
            Plan trip
          </Link>
        </div>
      </div>
    </article>
  );
}
