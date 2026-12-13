import { Link } from 'react-router-dom';
import type { Destination } from '../types';
import { placeGradient } from '../utils/format';
import { interestEmoji, interestKey } from '../utils/constants';
import { useSettings } from '../context/SettingsContext';
import { localized } from '../mock/destinations';

export default function DestinationCard({ d }: { d: Destination }) {
  const { t, money, lang } = useSettings();
  const l = localized(d, lang);
  return (
    <article className="card dest-card">
      <div className="dest-card__cover" style={{ background: placeGradient(d.name) }}>
        <span>{d.emoji}</span>
      </div>
      <div className="dest-card__body">
        <h3>{l.name}</h3>
        <p className="muted small">{l.country} · {t('common.best', { time: l.bestTime })}</p>
        <p className="dest-card__desc">{l.description}</p>
        <div className="tags">
          {d.tags.map((tag) => (
            <span key={tag} className="tag">{interestEmoji(tag)} {t(interestKey(tag))}</span>
          ))}
        </div>
        <div className="dest-card__footer">
          <span className="small">~{money(d.avgDailyCost)}{t('common.perDay')}</span>
          <Link to={`/plan?destination=${encodeURIComponent(`${l.name}, ${l.country}`)}`} className="btn btn--primary btn--sm">
            {t('common.planTrip')}
          </Link>
        </div>
      </div>
    </article>
  );
}
