import { useEffect, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { destinationService } from '../api/services';
import type { Destination } from '../types';
import DestinationCard from '../components/DestinationCard';

const FEATURES = [
  { icon: '🤖', title: 'AI-generated itineraries', text: 'Tell us your dates, budget and interests — the AI builds a day-by-day plan in seconds.' },
  { icon: '🗺️', title: 'Maps & places', text: 'Every activity is pinned on the map with real places nearby.' },
  { icon: '💰', title: 'Budget-aware', text: 'Plans are tuned to your budget with an estimated total cost.' },
  { icon: '💾', title: 'Save & revisit', text: 'All your trips are saved to your account so you can open them anytime.' },
];

const STEPS = [
  { n: 1, title: 'Choose a destination', text: 'Pick a city or browse ideas in Explore.' },
  { n: 2, title: 'Set your preferences', text: 'Dates, travelers, budget and what you love doing.' },
  { n: 3, title: 'Get your plan', text: 'Review your AI itinerary, map and tips — then go!' },
];

export default function Home() {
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
          <span className="pill">✨ Powered by AI</span>
          <h1>Plan your perfect trip<br />in seconds, not hours.</h1>
          <p className="hero__sub">
            Your personal AI travel assistant builds a complete itinerary — activities, timing, map and budget — tailored to you.
          </p>
          <form className="hero__search" onSubmit={onSearch}>
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Where do you want to go? e.g. Istanbul"
              aria-label="Destination"
            />
            <button className="btn btn--primary">Plan my trip →</button>
          </form>
        </div>
      </section>

      <section className="section container">
        <h2 className="section__title">Why AI Travel Planner?</h2>
        <div className="grid grid--4">
          {FEATURES.map((f) => (
            <div key={f.title} className="card feature">
              <div className="feature__icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p className="muted">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <h2 className="section__title">How it works</h2>
          <div className="grid grid--3">
            {STEPS.map((s) => (
              <div key={s.n} className="step">
                <div className="step__num">{s.n}</div>
                <h3>{s.title}</h3>
                <p className="muted">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section container">
        <div className="section__head">
          <h2 className="section__title">Popular destinations</h2>
          <Link to="/explore" className="link">See all →</Link>
        </div>
        <div className="grid grid--3">
          {popular.map((d) => <DestinationCard key={d.id} d={d} />)}
        </div>
      </section>

      <section className="section container">
        <div className="cta">
          <h2>Ready for your next adventure?</h2>
          <p>Create a free account and get your first AI itinerary now.</p>
          <Link to="/plan" className="btn btn--light">Start planning</Link>
        </div>
      </section>
    </>
  );
}
