import { useState } from 'react';
import { usePlanner } from '../context/PlannerContext';

export default function Auth() {
  const { signIn, signUp, authLoading, authError } = usePlanner();
  const [mode, setMode] = useState('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setBusy(true);
    if (mode === 'signin') {
      await signIn(email, password);
    } else {
      await signUp(email, password);
    }
    setBusy(false);
  };

  return (
    <div className="auth-wrapper">
      <div className="header">
        <div className="header-decor">
          <span className="decor">🦋</span>
          <span className="brand">
            <span className="brand-s">S</span>eher's
            <span className="brand-11">11</span>
            Journey
          </span>
          <span className="decor">🦋</span>
        </div>
        <div className="subtitle">✨ Every step forward counts ✨</div>
      </div>

      <div className="auth-card">
        <div className="auth-emoji">🌸</div>
        <h2 className="auth-title">{mode === 'signin' ? 'Welcome Back!' : 'Create Your Account'}</h2>
        <p className="auth-sub">
          {mode === 'signin'
            ? 'Log in to continue your journey.'
            : 'Start your fresh, confident journey today.'}
        </p>

        <form onSubmit={handleSubmit}>
          <input
            className="auth-input"
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <input
            className="auth-input"
            type="password"
            placeholder="Password (min 6 characters)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            minLength={6}
            required
          />

          <button className="auth-btn" type="submit" disabled={busy || authLoading}>
            {busy || authLoading
              ? <><span className="spinner" />&nbsp;Please wait...</>
              : (mode === 'signin' ? '🌸 Log In' : '🌸 Sign Up')}
          </button>
        </form>

        {authError && <div className="auth-error">{authError}</div>}

        <p className="auth-switch">
          {mode === 'signin' ? "Don't have an account?" : 'Already have an account?'}{' '}
          <button
            className="auth-switch-btn"
            onClick={() => {
              setMode(mode === 'signin' ? 'signup' : 'signin');
              setEmail('');
              setPassword('');
            }}
          >
            {mode === 'signin' ? 'Create one' : 'Log in'}
          </button>
        </p>
      </div>

      <p className="auth-footnote">🦋 Your progress is saved privately to your account.</p>
    </div>
  );
}