import { useState, type ChangeEvent, type FormEvent } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const { register } = useAuth();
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
    if (form.name.trim().length < 2) return setError('Please enter your name');
    if (form.password.length < 6) return setError('Password must be at least 6 characters');
    if (form.password !== form.confirm) return setError('Passwords do not match');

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
        <h1>Create your account</h1>
        <p className="muted">It's free — start planning in under a minute.</p>

        {error && <div className="alert alert--error">{error}</div>}

        <label className="field">
          <span>Full name</span>
          <input required value={form.name} onChange={set('name')} placeholder="Ahmed Mohamed" />
        </label>
        <label className="field">
          <span>Email</span>
          <input type="email" required value={form.email} onChange={set('email')} placeholder="you@example.com" />
        </label>
        <div className="row">
          <label className="field">
            <span>Password</span>
            <input type="password" required value={form.password} onChange={set('password')} placeholder="Min. 6 characters" />
          </label>
          <label className="field">
            <span>Confirm password</span>
            <input type="password" required value={form.confirm} onChange={set('confirm')} />
          </label>
        </div>

        <button className="btn btn--primary btn--block" disabled={busy}>
          {busy ? 'Creating account…' : 'Sign up'}
        </button>
        <p className="center small">
          Already have an account? <Link to="/login" state={{ from }} className="link">Log in</Link>
        </p>
      </form>
    </div>
  );
}
