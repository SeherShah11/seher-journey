import { useState } from 'react';
import { usePlanner } from '../context/PlannerContext';
import { HABITS, STRENGTH_EXERCISES, TOTAL_WATER_CUPS, STEPS_GOAL } from '../constants';
import {
  computeLost,
  formatWeightDate,
  getDayCount,
  getFullDate,
  getGreeting,
  getStreakDots,
  getToday,
} from '../utils';

export default function Dashboard() {
  const { state, toggleHabit, toggleWater, logWeight, logSteps, saveStrength } = usePlanner();

  const [weightInput, setWeightInput] = useState(String(state.weight || 70));
  const [stepsInput, setStepsInput] = useState('');

  const today = getToday();
  const todayHabits = state.habits[today] || {};

  const doneCount = HABITS.filter((h) => todayHabits[h.id]).length;
  const total = HABITS.length;
  const pct = total > 0 ? Math.round((doneCount / total) * 100) : 0;

  const filled = state.waterCups || 0;
  const ml = filled * 250;
  const totalMl = TOTAL_WATER_CUPS * 250;
  const waterPct = Math.round((ml / totalMl) * 100);

  const steps = state.steps || 0;
  const stepsPct = Math.min(100, Math.round((steps / STEPS_GOAL) * 100));

  const lost = computeLost(state);
  const streak = state.streak || 0;
  const dots = getStreakDots(state);
  const history = state.weightHistory ? [...state.weightHistory].reverse() : [];

  const handleLogWeight = () => {
    const val = parseFloat(weightInput);
    if (logWeight(val)) {
      setWeightInput(String(val));
    } else {
      alert('Please enter a valid weight (30–200 kg)');
    }
  };

  const handleLogSteps = () => {
    const val = parseInt(stepsInput);
    if (logSteps(val)) {
      setStepsInput('');
    } else {
      alert('Please enter valid steps');
    }
  };

  return (
    <>
      {/* Greeting */}
      <div className="card greeting-card">
        <div className="greeting">{getGreeting()}, Seher! 🌸</div>
        <div className="greeting-sub">Your journey to a healthier, confident you starts today.</div>
        <div className="date-display">{getFullDate()}</div>
        <div style={{ marginTop: 8, fontSize: 13, color: 'var(--text-light)' }}>
          <span className="badge-11">
            ✨ Day <span>{getDayCount(state.startDate)}</span> of 60 ✨
          </span>
        </div>
      </div>

      {/* Stats Row */}
      <div className="stats-row">
        <div className="stat-card">
          <div className="num">{state.weight || 70}</div>
          <div className="stat-label">Current Weight</div>
        </div>
        <div className="stat-card">
          <div className="num">{state.goalWeight || 63}</div>
          <div className="stat-label">Goal Weight</div>
        </div>
        <div className="stat-card">
          <div className="num">{lost > 0 ? lost.toFixed(1) + ' kg' : '✨ Goal!'}</div>
          <div className="stat-label">Lost So Far</div>
        </div>
        <div className="stat-card">
          <div className="num">{streak}</div>
          <div className="stat-label">Day Streak 🔥</div>
        </div>
      </div>

      {/* Daily Non-Negotiables */}
      <div className="card">
        <div className="card-title">
          <span className="emoji">✅</span> Daily Non-Negotiables
        </div>
        <div className="checklist">
          {HABITS.map((habit) => {
            const isDone = !!todayHabits[habit.id];
            return (
              <label key={habit.id} className={'check-item' + (isDone ? ' done' : '')}>
                <input
                  type="checkbox"
                  checked={isDone}
                  onChange={() => toggleHabit(habit.id)}
                />
                <span className="label">{habit.label}</span>
              </label>
            );
          })}
        </div>
        <div className="progress-section">
          <div className="progress-label">
            <span>Today's Progress</span>
            <span>{pct}%</span>
          </div>
          <div className="progress-bar-bg">
            <div className="progress-bar-fill" style={{ width: pct + '%' }} />
          </div>
        </div>
        <div className="habit-streak">
          {dots.map((d) => (
            <div
              key={d.dateStr}
              className={'streak-dot' + (d.done ? ' active' : '')}
              title={d.weekday}
            >
              {d.done ? '✓' : ''}
            </div>
          ))}
        </div>
      </div>

      {/* Water Tracker */}
      <div className="card">
        <div className="card-title">
          <span className="emoji">💧</span> Water Intake
        </div>
        <div className="water-amount">{ml} ml / {totalMl} ml</div>
        <div className="water-tracker">
          {Array.from({ length: TOTAL_WATER_CUPS }, (_, i) => (
            <div
              key={i}
              className={'water-cup' + (i < filled ? ' filled' : '')}
              onClick={() => toggleWater(i)}
            >
              {i < filled ? '💧' : ''}
            </div>
          ))}
        </div>
        <div className="progress-section">
          <div className="progress-label">
            <span>Water Progress</span>
            <span>{waterPct}%</span>
          </div>
          <div className="progress-bar-bg">
            <div className="progress-bar-fill" style={{ width: waterPct + '%' }} />
          </div>
        </div>
      </div>

      {/* Weight Tracker */}
      <div className="card">
        <div className="card-title">
          <span className="emoji">⚖️</span> Weight Tracker
        </div>
        <div className="weight-form">
          <span>Log weight:</span>
          <input
            type="number"
            value={weightInput}
            onChange={(e) => setWeightInput(e.target.value)}
            placeholder="kg"
            step="0.1"
          />
          <button onClick={handleLogWeight}>Log</button>
        </div>
        <div className="weight-history">
          {history.map((w, i) => (
            <div key={i} className="weight-badge">
              <span className="w-date">{formatWeightDate(w.date)}</span> {w.weight} kg
            </div>
          ))}
        </div>
      </div>

      {/* Steps */}
      <div className="card">
        <div className="card-title">
          <span className="emoji">🚶</span> Daily Steps
        </div>
        <div className="weight-form">
          <input
            type="number"
            value={stepsInput}
            onChange={(e) => setStepsInput(e.target.value)}
            placeholder="Steps"
          />
          <button onClick={handleLogSteps}>Update</button>
        </div>
        <div className="progress-section">
          <div className="progress-label">
            <span>Steps</span>
            <span>{steps} / {STEPS_GOAL}</span>
          </div>
          <div className="progress-bar-bg">
            <div className="progress-bar-fill" style={{ width: stepsPct + '%' }} />
          </div>
        </div>
      </div>

      {/* Strength Exercises */}
      <div className="card">
        <div className="card-title">
          <span className="emoji">💪</span> Strength Training
        </div>
        <div className="strength-exercise">
          {STRENGTH_EXERCISES.map((ex) => {
            const checked = !!(state.strength[today] && state.strength[today][ex.id]);
            return (
              <label key={ex.id} className="ex-item">
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={(e) => saveStrength(ex.id, e.target.checked)}
                />
                {ex.label}
              </label>
            );
          })}
        </div>
      </div>
    </>
  );
}