import { useEffect, useMemo, useState } from 'react';
import { destinationService } from '../api/services';
import type { Destination } from '../types';
import DestinationCard from '../components/DestinationCard';
import Loader from '../components/Loader';
import { INTERESTS } from '../utils/constants';

export default function Explore() {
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
    return all.filter(
      (d) =>
        (!s || `${d.name} ${d.country} ${d.description}`.toLowerCase().includes(s)) &&
        (!tag || d.tags.includes(tag)),
    );
  }, [all, q, tag]);

  return (
    <div className="container page">
      <div className="page__head">
        <h1>Explore destinations</h1>
        <p className="muted">Find inspiration, then let the AI plan the details.</p>
      </div>

      <input className="search" placeholder="🔍 Search by city or country…" value={q} onChange={(e) => setQ(e.target.value)} />

      <div className="chips">
        <button className={`chip ${!tag ? 'is-active' : ''}`} onClick={() => setTag(null)}>All</button>
        {INTERESTS.map((i) => (
          <button key={i.id} className={`chip ${tag === i.id ? 'is-active' : ''}`} onClick={() => setTag(i.id)}>
            {i.emoji} {i.label}
          </button>
        ))}
      </div>

      {loading ? (
        <Loader />
      ) : error ? (
        <div className="alert alert--error">{error}</div>
      ) : shown.length === 0 ? (
        <div className="empty">No destinations match your search.</div>
      ) : (
        <div className="grid grid--3">
          {shown.map((d) => <DestinationCard key={d.id} d={d} />)}
        </div>
      )}
    </div>
  );
}
