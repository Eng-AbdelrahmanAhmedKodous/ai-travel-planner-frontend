import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="container page">
      <div className="empty">
        <div className="empty__icon">🗺️</div>
        <h1>404 — Lost?</h1>
        <p className="muted">This page doesn't exist. Let's get you back on track.</p>
        <Link to="/" className="btn btn--primary">Go home</Link>
      </div>
    </div>
  );
}
