import { useEffect, useMemo, useState } from 'react';
import { destinationService } from '../api/services';
import type { Destination } from '../types';
import DestinationCard from '../components/DestinationCard';
import Loader from '../components/Loader';
import { INTERESTS } from '../utils/constants';
import { useSettings } from '../context/SettingsContext';

export default function Explore() {
  const { t } = useSettings();
  const [all, setAll] = useState<Destination[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [q, setQ] = useState('');
  const [tag, setTag] = useState<string | null>(null);

  useEffect(() => {
    destinationService
      .list()
      .then(setAll)
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const shown = useMemo(() => {
    const s = q.trim().toLowerCase();
    return all.filter((d) => {
      const text = `${d.name} ${d.country} ${d.description} ${d.ar?.name ?? ''} ${d.ar?.country ?? ''} ${d.ar?.description ?? ''}`.toLowerCase();
      return (!s || text.includes(s)) && (!tag || d.tags.includes(tag));
    });
  }, [all, q, tag]);

  return (
    <div className="container page">
      <div className="page__head">
        <h1>{t('explore.title')}</h1>
        <p className="muted">{t('explore.sub')}</p>
      </div>

      <input className="search" placeholder={t('explore.search')} value={q} onChange={(e) => setQ(e.target.value)} />

      <div className="chips">
        <button className={`chip ${!tag ? 'is-active' : ''}`} onClick={() => setTag(null)}>{t('explore.all')}</button>
        {INTERESTS.map((i) => (
          <button key={i.id} className={`chip ${tag === i.id ? 'is-active' : ''}`} onClick={() => setTag(i.id)}>
            {i.emoji} {t(`interest.${i.id}`)}
          </button>
        ))}
      </div>

      {loading ? (
        <Loader />
      ) : error ? (
        <div className="alert alert--error">{error}</div>
      ) : shown.length === 0 ? (
        <div className="empty">{t('explore.none')}</div>
      ) : (
        <div className="grid grid--3">
          {shown.map((d) => <DestinationCard key={d.id} d={d} />)}
        </div>
      )}
    </div>
  );
}
