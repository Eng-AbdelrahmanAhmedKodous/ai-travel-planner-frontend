import { useState, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useSettings } from '../context/SettingsContext';
import { tripService } from '../api/services';
import { addDays, today } from '../utils/format';

const DEMO = { email: 'demo@travelplanner.ai', password: 'demo123' };

export default function Login() {
  const { login, register } = useAuth();
  const { t, lang } = useSettings();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? '/trips';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  /** One-click demo for presentations: logs in (or creates) a demo user with a sample trip. */
  const onDemo = async () => {
    setError('');
    setBusy(true);
    try {
      try {
        await login(DEMO.email, DEMO.password);
      } catch {
        await register(lang === 'ar' ? 'مسافر تجريبي' : 'Demo Traveler', DEMO.email, DEMO.password);
        await tripService.generate({
          destination: lang === 'ar' ? 'إسطنبول، تركيا' : 'Istanbul, Türkiye',
          startDate: addDays(today(), 10),
          endDate: addDays(today(), 13),
          travelers: 2,
          budget: 'medium',
          interests: ['culture', 'food', 'shopping'],
          language: lang,
        });
      }
      navigate('/trips', { replace: true });
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      await login(email.trim(), password);
      navigate(from, { replace: true });
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="auth">
      <form className="card auth__card" onSubmit={onSubmit}>
        <h1>{t('auth.welcome')}</h1>
        <p className="muted">{t('auth.loginSub')}</p>

        {error && <div className="alert alert--error">{error}</div>}

        <label className="field">
          <span>{t('auth.email')}</span>
          <input type="email" dir="ltr" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
        </label>
        <label className="field">
          <span>{t('auth.password')}</span>
          <input type="password" dir="ltr" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" />
        </label>

        <button className="btn btn--primary btn--block" disabled={busy}>
          {busy ? t('auth.loggingIn') : t('auth.login')}
        </button>
        <div className="divider"><span>{t('common.or')}</span></div>
        <button type="button" className="btn btn--ghost btn--block" onClick={onDemo} disabled={busy}>
          {t('auth.demo')}
        </button>
        <p className="center small">
          {t('auth.noAccount')} <Link to="/register" state={{ from }} className="link">{t('auth.signup')}</Link>
        </p>
      </form>
    </div>
  );
}
