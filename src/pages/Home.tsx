import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { destinationService } from '../api/services';
import type { Destination } from '../types';
import DestinationCard from '../components/DestinationCard';
import { useSettings } from '../context/SettingsContext';

const FEATURES = [
  { icon: '🤖', title: 'home.f1t', text: 'home.f1' },
  { icon: '🗺️', title: 'home.f2t', text: 'home.f2' },
  { icon: '💰', title: 'home.f3t', text: 'home.f3' },
  { icon: '💾', title: 'home.f4t', text: 'home.f4' },
] as const;

const STEPS = [
  { n: 1, title: 'home.s1t', text: 'home.s1' },
  { n: 2, title: 'home.s2t', text: 'home.s2' },
  { n: 3, title: 'home.s3t', text: 'home.s3' },
] as const;

export default function Home() {
  const { t } = useSettings();
  const [query, setQuery] = useState('');
  const [popular, setPopular] = useState<Destination[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    destinationService.list().then((d) => setPopular(d.slice(0, 3))).catch(() => {});
  }, []);

  const onSearch = (e: FormEvent) => {
    e.preventDefault();
    navigate(query.trim() ? `/plan?destination=${encodeURIComponent(query.trim())}` : '/plan');
  };

  return (
    <>
      <section className="hero">
        <div className="container hero__inner">
          <span className="pill">{t('home.pill')}</span>
          <h1>{t('home.title1')}<br />{t('home.title2')}</h1>
          <p className="hero__sub">{t('home.sub')}</p>
          <form className="hero__search" onSubmit={onSearch}>
            <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t('home.placeholder')} aria-label="Destination" />
            <button className="btn btn--primary">{t('home.cta')}</button>
          </form>
        </div>
      </section>

      <section className="section container">
        <h2 className="section__title">{t('home.whyTitle')}</h2>
        <div className="grid grid--4">
          {FEATURES.map((f) => (
            <div key={f.title} className="card feature">
              <div className="feature__icon">{f.icon}</div>
              <h3>{t(f.title)}</h3>
              <p className="muted">{t(f.text)}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <h2 className="section__title">{t('home.howTitle')}</h2>
          <div className="grid grid--3">
            {STEPS.map((s) => (
              <div key={s.n} className="step">
                <div className="step__num">{s.n}</div>
                <h3>{t(s.title)}</h3>
                <p className="muted">{t(s.text)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section__head">
          <h2 className="section__title">{t('home.popular')}</h2>
          <Link to="/explore" className="link">{t('common.seeAll')}</Link>
        </div>
        <div className="grid grid--3">
          {popular.map((d) => <DestinationCard key={d.id} d={d} />)}
        </div>
      </section>

      <section className="section container">
        <div className="cta">
          <h2>{t('home.readyTitle')}</h2>
          <p>{t('home.readyText')}</p>
          <Link to="/plan" className="btn btn--light">{t('home.readyBtn')}</Link>
        </div>
      </section>
    </>
  );
}
