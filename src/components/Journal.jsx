import { useState } from 'react';
import { usePlanner } from '../context/PlannerContext';
import { formatJournalDate } from '../utils';

export default function Journal() {
  const { state, saveJournalEntry, deleteJournalEntry } = usePlanner();
  const [text, setText] = useState('');

  const entries = state.journalEntries || [];

  const handleSave = () => {
    if (!saveJournalEntry(text)) {
      alert('Please write something before saving.');
    } else {
      setText('');
    }
  };

  return (
    <>
      <div className="card">
        <div className="card-title">
          <span className="emoji">📝</span> Write Your Thoughts
        </div>
        <textarea
          className="journal-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="How are you feeling today? What did you accomplish? What's on your mind..."
        />
        <button className="journal-btn" onClick={handleSave}>🌸 Save Entry</button>
      </div>

      <div className="card">
        <div className="card-title">
          <span className="emoji">📖</span> My Journal{' '}
          <span style={{ fontSize: 14, color: 'var(--text-light)' }}>({entries.length} entries)</span>
        </div>
        <div className="journal-entries">
          {entries.length === 0 ? (
            <div className="empty-state">
              <div className="big-emoji">🦋</div>
              No journal entries yet. Start writing!
            </div>
          ) : (
            [...entries].reverse().map((entry, idx) => {
              const realIndex = entries.length - 1 - idx;
              return (
                <div key={entry.date + idx} className="journal-entry">
                  <button
                    className="delete-entry"
                    onClick={() => deleteJournalEntry(realIndex)}
                  >
                    ✕
                  </button>
                  <div className="date">{formatJournalDate(entry.date)}</div>
                  <div className="text">{entry.text}</div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </>
  );
}