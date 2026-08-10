import { useState } from 'react';
import { usePlanner } from './context/PlannerContext';
import Butterflies from './components/Butterflies';
import Confetti from './components/Confetti';
import Header from './components/Header';
import Auth from './components/Auth';
import Dashboard from './components/Dashboard';
import Journal from './components/Journal';
import English from './components/English';
import Recipes from './components/Recipes';

const TABS = [
  { id: 'dashboard', icon: '🌸', label: 'Dashboard' },
  { id: 'journal', icon: '📝', label: 'Journal' },
  { id: 'english', icon: '💬', label: 'English & Confidence' },
  { id: 'recipes', icon: '🥗', label: 'Recipes & Tips' },
];

export default function App() {
  const { user, authLoading } = usePlanner();
  const [activeSection, setActiveSection] = useState('dashboard');

  if (authLoading) {
    return (
      <div className="auth-loading">
        <span className="spinner" />
      </div>
    );
  }

  if (!user) {
    return (
      <>
        <Butterflies />
        <Auth />
      </>
    );
  }

  return (
    <>
      <Butterflies />
      <Confetti />
      <div className="app-container">
        <Header />

        <nav className="nav">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              className={'nav-btn' + (activeSection === tab.id ? ' active' : '')}
              data-section={tab.id}
              onClick={() => setActiveSection(tab.id)}
            >
              <span className="icon">{tab.icon}</span> {tab.label}
            </button>
          ))}
        </nav>

        <div className="section active">
          {activeSection === 'dashboard' && <Dashboard />}
          {activeSection === 'journal' && <Journal />}
          {activeSection === 'english' && <English />}
          {activeSection === 'recipes' && <Recipes />}
        </div>
      </div>
    </>
  );
}