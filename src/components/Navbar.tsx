import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const close = () => setOpen(false);

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link to="/" className="logo" onClick={close}>
          <span className="logo__icon">✈️</span> AI Travel Planner
        </Link>

        <button className="navbar__toggle" aria-label="Menu" onClick={() => setOpen(!open)}>
          {open ? '✕' : '☰'}
        </button>

        <nav className={`navbar__links ${open ? 'is-open' : ''}`}>
          <NavLink to="/explore" onClick={close}>Explore</NavLink>
          {user && <NavLink to="/trips" onClick={close}>My Trips</NavLink>}
          {user && <NavLink to="/profile" onClick={close}>Profile</NavLink>}
          {user ? (
            <>
              <Link to="/plan" className="btn btn--primary btn--sm" onClick={close}>+ Plan a trip</Link>
              <button
                className="btn btn--ghost btn--sm"
                onClick={() => {
                  logout();
                  close();
                  navigate('/');
                }}
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" onClick={close}>Log in</NavLink>
              <Link to="/register" className="btn btn--primary btn--sm" onClick={close}>Sign up</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
