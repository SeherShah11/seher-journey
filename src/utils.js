import { HABITS } from './constants';

export function getToday() {
  return new Date().toDateString();
}

export function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning';
  if (hour < 17) return 'Good Afternoon';
  return 'Good Evening';
}

export function getFullDate() {
  return new Date().toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export function getDayCount(startDate) {
  const start = startDate ? new Date(startDate) : new Date();
  const diff = Math.floor((new Date() - start) / (1000 * 60 * 60 * 24)) + 1;
  return Math.min(diff, 60);
}

export function allHabitsDone(state, dateStr) {
  const habits = state.habits[dateStr];
  return !!(habits && HABITS.every((h) => habits[h.id]));
}

export function computeStreak(state) {
  let streak = 0;
  const d = new Date();
  while (true) {
    if (allHabitsDone(state, d.toDateString())) {
      streak++;
      d.setDate(d.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
}

export function getStreakDots(state) {
  const dots = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    dots.push({
      dateStr: d.toDateString(),
      done: allHabitsDone(state, d.toDateString()),
      weekday: d.toLocaleDateString('en-IN', { weekday: 'short' }),
    });
  }
  return dots;
}

export function computeLost(state) {
  return (state.weight || 70) - (state.goalWeight || 63);
}

export function formatWeightDate(iso) {
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
}

export function formatJournalDate(iso) {
  return new Date(iso).toLocaleDateString('en-IN', {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}