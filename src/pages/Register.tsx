import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useSettings } from '../context/SettingsContext';

export default function Register() {
  const { register } = useAuth();
  const { t } = useSettings();
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: string } | null)?.from ?? '/plan';

  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k: keyof typeof form) => (e: ChangeEvent<HTMLInputElement>) => setForm({ ...form, [k]: e.target.value });

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (form.name.trim().length < 2) return setError(t('err.name'));
    if (form.password.length < 6) return setError(t('err.passLen'));
    if (form.password !== form.confirm) return setError(t('err.passMatch'));

    setBusy(true);
    try {
      await register(form.name.trim(), form.email.trim(), form.password);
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
        <h1>{t('auth.createTitle')}</h1>
        <p className="muted">{t('auth.createSub')}</p>

        {error && <div className="alert alert--error">{error}</div>}

        <label className="field">
          <span>{t('auth.fullName')}</span>
          <input required value={form.name} onChange={set('name')} placeholder={t('auth.namePh')} />
        </label>
        <label className="field">
          <span>{t('auth.email')}</span>
          <input type="email" dir="ltr" required value={form.email} onChange={set('email')} placeholder="you@example.com" />
        </label>
        <div className="row">
          <label className="field">
            <span>{t('auth.password')}</span>
            <input type="password" dir="ltr" required value={form.password} onChange={set('password')} placeholder={t('auth.minChars')} />
          </label>
          <label className="field">
            <span>{t('auth.confirm')}</span>
            <input type="password" dir="ltr" required value={form.confirm} onChange={set('confirm')} />
          </label>
        </div>

        <button className="btn btn--primary btn--block" disabled={busy}>
          {busy ? t('auth.creating') : t('auth.signup')}
        </button>
        <p className="center small">
          {t('auth.haveAccount')} <Link to="/login" state={{ from }} className="link">{t('auth.login')}</Link>
        </p>
      </form>
    </div>
  );
}
