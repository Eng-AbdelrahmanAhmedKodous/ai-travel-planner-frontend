import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useSettings, type Lang } from '../context/SettingsContext';
import { CURRENCIES, type CurrencyCode } from '../i18n/currencies';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { t, lang, setLang, currency, setCurrency } = useSettings();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const close = () => setOpen(false);

  const [dark, setDark] = useState(document.documentElement.dataset.theme === 'dark');
  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? 'dark' : 'light';
    localStorage.setItem('atp_theme', next ? 'dark' : 'light');
  };

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link to="/" className="logo" onClick={close}>
          <span className="logo__icon">✈️</span> {lang === 'ar' ? 'مخطط الرحلات الذكي' : 'AI Travel Planner'}
        </Link>

        <button className="navbar__toggle" aria-label="Menu" onClick={() => setOpen(!open)}>
          {open ? '✕' : '☰'}
        </button>

        <nav className={`navbar__links ${open ? 'is-open' : ''}`}>
          <div className="settings">
            <select className="select" aria-label={t('nav.language')} title={t('nav.language')} value={lang} onChange={(e) => setLang(e.target.value as Lang)}>
              <option value="en">🌐 English</option>
              <option value="ar">🌐 العربية</option>
            </select>
            <select className="select" aria-label={t('nav.currency')} title={t('nav.currency')} value={currency} onChange={(e) => setCurrency(e.target.value as CurrencyCode)}>
              {CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>{c.label}</option>
              ))}
            </select>
            <button className="theme-toggle" onClick={toggleTheme} aria-label={t('nav.theme')} title={t('nav.theme')}>
              {dark ? '☀️' : '🌙'}
            </button>
          </div>
          <NavLink to="/explore" onClick={close}>{t('nav.explore')}</NavLink>
          {user && <NavLink to="/trips" onClick={close}>{t('nav.trips')}</NavLink>}
          {user && <NavLink to="/profile" onClick={close}>{t('nav.profile')}</NavLink>}
          {user ? (
            <>
              <Link to="/plan" className="btn btn--primary btn--sm" onClick={close}>{t('nav.plan')}</Link>
              <button
                className="btn btn--ghost btn--sm"
                onClick={() => {
                  logout();
                  close();
                  navigate('/');
                }}
              >
                {t('nav.logout')}
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" onClick={close}>{t('nav.login')}</NavLink>
              <Link to="/register" className="btn btn--primary btn--sm" onClick={close}>{t('nav.signup')}</Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
