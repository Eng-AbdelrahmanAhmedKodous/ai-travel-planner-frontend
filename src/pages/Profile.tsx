import { useState, type FormEvent } from 'react';
import { useAuth } from '../context/AuthContext';
import { useSettings, type Lang } from '../context/SettingsContext';
import type { Budget } from '../types';
import { BUDGETS, INTERESTS } from '../utils/constants';
import { CURRENCIES, type CurrencyCode } from '../i18n/currencies';

export default function Profile() {
  const { user, updateUser } = useAuth();
  const { t, lang, setLang, currency, setCurrency } = useSettings();
  const [name, setName] = useState(user?.name ?? '');
  const [budget, setBudget] = useState<Budget>(user?.preferences?.budget ?? 'medium');
  const [interests, setInterests] = useState<string[]>(user?.preferences?.interests ?? []);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  if (!user) return null;

  const toggle = (id: string) => setInterests((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus(null);
    if (name.trim().length < 2) return setStatus({ type: 'error', text: t('err.name') });
    setBusy(true);
    try {
      await updateUser({ name: name.trim(), preferences: { budget, interests } });
      setStatus({ type: 'success', text: t('profile.saved') });
    } catch (err) {
      setStatus({ type: 'error', text: (err as Error).message });
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="container page page--narrow">
      <div className="profile-head">
        <div className="avatar">{user.name.charAt(0).toUpperCase()}</div>
        <div>
          <h1>{user.name}</h1>
          <p className="muted">{user.email}</p>
        </div>
      </div>

      <form className="card form-card" onSubmit={onSubmit}>
        {status && <div className={`alert alert--${status.type}`}>{status.text}</div>}

        <h3>{t('profile.personal')}</h3>
        <div className="row">
          <label className="field">
            <span>{t('auth.fullName')}</span>
            <input value={name} onChange={(e) => setName(e.target.value)} />
          </label>
          <label className="field">
            <span>{t('auth.email')}</span>
            <input value={user.email} dir="ltr" disabled />
          </label>
        </div>

        <h3>{t('profile.app')}</h3>
        <div className="row">
          <label className="field">
            <span>🌐 {t('nav.language')}</span>
            <select className="select select--field" value={lang} onChange={(e) => setLang(e.target.value as Lang)}>
              <option value="en">English</option>
              <option value="ar">العربية</option>
            </select>
          </label>
          <label className="field">
            <span>💱 {t('nav.currency')}</span>
            <select className="select select--field" value={currency} onChange={(e) => setCurrency(e.target.value as CurrencyCode)}>
              {CURRENCIES.map((c) => (
                <option key={c.code} value={c.code}>{c.label}</option>
              ))}
            </select>
          </label>
        </div>

        <h3>{t('profile.prefs')}</h3>
        <p className="muted small">{t('profile.prefsHint')}</p>
        <div className="field">
          <span>{t('profile.defaultBudget')}</span>
          <div className="budget-options">
            {BUDGETS.map((b) => (
              <button type="button" key={b.id} className={`budget-option ${budget === b.id ? 'is-active' : ''}`} onClick={() => setBudget(b.id)}>
                <span className="budget-option__emoji">{b.emoji}</span>
                <strong>{t(`budget.${b.id}`)}</strong>
              </button>
            ))}
          </div>
        </div>
        <div className="field">
          <span>{t('profile.favInterests')}</span>
          <div className="chips">
            {INTERESTS.map((i) => (
              <button type="button" key={i.id} className={`chip ${interests.includes(i.id) ? 'is-active' : ''}`} onClick={() => toggle(i.id)}>
                {i.emoji} {t(`interest.${i.id}`)}
              </button>
            ))}
          </div>
        </div>

        <button className="btn btn--primary" disabled={busy}>{busy ? t('profile.saving') : t('profile.save')}</button>
      </form>
    </div>
  );
}
