import { usePlanner } from '../context/PlannerContext';

export default function Header() {
  const { user, signOut } = usePlanner();

  const userBadge = user
    ? (user.user_metadata?.full_name || user.email || '').slice(0, 1).toUpperCase()
    : '';

  return (
    <header className="header">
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

      {user && (
        <div className="user-bar">
          <span className="user-avatar">{userBadge}</span>
          <span className="user-email">{user.email}</span>
          <button className="logout-btn" onClick={() => signOut()}>
            Log out
          </button>
        </div>
      )}
    </header>
  );
}