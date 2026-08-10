import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { defaultState, HABITS, TOTAL_WATER_CUPS } from '../constants';
import { allHabitsDone, computeStreak, getToday } from '../utils';
import { supabase, isSupabaseConfigured, DATA_TABLE } from '../lib/supabase';

const PlannerContext = createContext(null);

export function usePlanner() {
  return useContext(PlannerContext);
}

export function PlannerProvider({ children }) {
  const [state, setState] = useState({ ...defaultState });
  const [confettiKey, setConfettiKey] = useState(0);
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [authError, setAuthError] = useState(null);
  const saveTimer = useRef(null);
  const userIdRef = useRef(null);

  const upsertUserData = async (uid, data) => {
    if (!supabase || !uid) return;
    try {
      await supabase
        .from(DATA_TABLE)
        .upsert({ user_id: uid, data }, { onConflict: 'user_id' });
    } catch (e) {
      console.error('Supabase save error:', e.message);
    }
  };

  const loadUserData = async (uid) => {
    if (!supabase) return;
    try {
      const { data, error } = await supabase
        .from(DATA_TABLE)
        .select('data')
        .eq('user_id', uid)
        .maybeSingle();

      if (error) {
        console.error('Supabase load error:', error.message);
      }

      if (data && data.data && Object.keys(data.data).length > 0) {
        setState({ ...defaultState, ...data.data });
        return;
      }

      let imported = null;
      try {
        const res = await fetch('/api/data');
        if (res.ok) imported = await res.json();
      } catch (e) {}

      if (imported && imported.weight) {
        const merged = { ...defaultState, ...imported };
        setState(merged);
        await upsertUserData(uid, merged);
      } else {
        setState({ ...defaultState });
      }
    } catch (e) {
      console.error('loadUserData error:', e.message);
      setState({ ...defaultState });
    }
  };

  useEffect(() => {
    let cancelled = false;

    if (!isSupabaseConfigured) {
      setAuthLoading(false);
      return () => {
        cancelled = true;
      };
    }

    const setup = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.user && !cancelled) {
          setUser(session.user);
          userIdRef.current = session.user.id;
          await loadUserData(session.user.id);
        }
      } catch (e) {
        console.error('getSession error:', e.message);
      }
      if (!cancelled) setAuthLoading(false);
    };

    setup();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_IN' && session?.user) {
        setUser(session.user);
        userIdRef.current = session.user.id;
        loadUserData(session.user.id);
      } else if (event === 'SIGNED_OUT') {
        setUser(null);
        userIdRef.current = null;
        setState({ ...defaultState });
      }
    });

    return () => {
      cancelled = true;
      subscription.unsubscribe();
    };
  }, []);

  const saveState = (next) => {
    setState(next);
    if (saveTimer.current) clearTimeout(saveTimer.current);
    const uid = userIdRef.current;
    saveTimer.current = setTimeout(() => {
      if (supabase && uid) {
        upsertUserData(uid, next).catch(() => {});
      } else {
        fetch('/api/data', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(next),
        }).catch(() => {});
      }
    }, 400);
  };

  const signIn = async (email, password) => {
    setAuthError(null);
    if (!supabase) {
      setAuthError('Login is not ready yet — a quick setup step is still pending.');
      return false;
    }
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      setAuthError(error.message);
      return false;
    }
    return true;
  };

  const signUp = async (email, password) => {
    setAuthError(null);
    if (!supabase) {
      setAuthError('Sign up is not ready yet — a quick setup step is still pending.');
      return false;
    }
    const { data, error } = await supabase.auth.signUp({ email, password });
    if (error) {
      setAuthError(error.message);
      return false;
    }
    if (data?.session) {
      setUser(data.session.user);
      userIdRef.current = data.session.user.id;
      loadUserData(data.session.user.id);
      return true;
    }
    setAuthError('Account created! Check your email to confirm, then log in.');
    return false;
  };

  const signOut = async () => {
    if (!supabase) return;
    if (saveTimer.current) clearTimeout(saveTimer.current);
    await supabase.auth.signOut();
    setUser(null);
    userIdRef.current = null;
    setState({ ...defaultState });
  };

  const mutate = (fn) => saveState(fn(state));

  const triggerConfetti = () => setConfettiKey((k) => k + 1);

  const toggleHabit = (id) => {
    const today = getToday();
    mutate((s) => {
      const habits = { ...s.habits };
      const todayHabits = { ...(habits[today] || {}) };
      todayHabits[id] = !todayHabits[id];
      habits[today] = todayHabits;

      const next = { ...s, habits };
      if (allHabitsDone(next, today)) {
        next.streak = computeStreak(next);
      }
      return next;
    });
  };

  const toggleWater = (index) => {
    mutate((s) => {
      const current = s.waterCups || 0;
      let waterCups = current;
      if (index < current) {
        waterCups = index;
      } else if (index === current && current < TOTAL_WATER_CUPS) {
        waterCups = current + 1;
      }
      return { ...s, waterCups };
    });
  };

  const logWeight = (val) => {
    const numeric = parseFloat(val);
    if (!numeric || numeric < 30 || numeric > 200) return false;
    mutate((s) => ({
      ...s,
      weight: numeric,
      weightHistory: [
        ...(s.weightHistory || []),
        { weight: numeric, date: new Date().toISOString() },
      ],
    }));
    triggerConfetti();
    return true;
  };

  const logSteps = (val) => {
    const numeric = parseInt(val, 10);
    if (!numeric || numeric < 0 || numeric > 100000) return false;
    mutate((s) => ({ ...s, steps: numeric }));
    return true;
  };

  const saveStrength = (ex, checked) => {
    const today = getToday();
    mutate((s) => {
      const strength = { ...s.strength };
      strength[today] = { ...(strength[today] || {}), [ex]: checked };
      return { ...s, strength };
    });
  };

  const saveJournalEntry = (text) => {
    if (!text.trim()) return false;
    mutate((s) => ({
      ...s,
      journalEntries: [
        ...(s.journalEntries || []),
        { text, date: new Date().toISOString() },
      ],
    }));
    triggerConfetti();
    return true;
  };

  const deleteJournalEntry = (index) => {
    mutate((s) => {
      const journalEntries = [...(s.journalEntries || [])];
      journalEntries.splice(index, 1);
      return { ...s, journalEntries };
    });
  };

  const value = {
    state,
    confettiKey,
    user,
    authLoading,
    authError,
    signIn,
    signUp,
    signOut,
    triggerConfetti,
    toggleHabit,
    toggleWater,
    logWeight,
    logSteps,
    saveStrength,
    saveJournalEntry,
    deleteJournalEntry,
  };

  return <PlannerContext.Provider value={value}>{children}</PlannerContext.Provider>;
}