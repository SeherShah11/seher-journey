import { useEffect, useState } from 'react';
import { TOPICS } from '../constants';
import { fetchAffirmation, getRandomMotivation } from '../api';

export default function English() {
  const [affirmation, setAffirmation] = useState({
    text: 'You are stronger than you think.',
    author: '— Unknown',
  });
  const [affLoading, setAffLoading] = useState(false);
  const [activeTopic, setActiveTopic] = useState(TOPICS[0].id);
  const [motivation, setMotivation] = useState(null);

  useEffect(() => {
    fetchAffirmation().then((a) => setAffirmation(a));
    setMotivation(getRandomMotivation());
  }, []);

  const handleNewAffirmation = async () => {
    setAffLoading(true);
    const a = await fetchAffirmation();
    setAffirmation(a);
    setAffLoading(false);
  };

  const topic = TOPICS.find((t) => t.id === activeTopic);

  return (
    <>
      {/* Daily Affirmation */}
      <div className="card">
        <div className="card-title">
          <span className="emoji">✨</span> Daily Affirmation
        </div>
        <div className="affirmation-display">
          <div className="quote-mark">"</div>
          <div className="quote-text">{affLoading ? 'Loading...' : affirmation.text}</div>
          <div className="quote-author">{affirmation.author}</div>
          <button className="refresh-btn" onClick={handleNewAffirmation}>
            🔄 New Affirmation
          </button>
        </div>
      </div>

      {/* Topics */}
      <div className="card">
        <div className="card-title">
          <span className="emoji">💬</span> English Speaking &amp; Confidence
        </div>
        <div className="topic-list">
          {TOPICS.map((t) => (
            <button
              key={t.id}
              className={'topic-chip' + (t.id === activeTopic ? ' active' : '')}
              onClick={() => setActiveTopic(t.id)}
            >
              {t.title}
            </button>
          ))}
        </div>
        <div className="content-area">
          <div className="content-title">{topic.title}</div>
          <div dangerouslySetInnerHTML={{ __html: topic.content }} />
        </div>
      </div>

      {/* Motivation from web */}
      <div className="card">
        <div className="card-title">
          <span className="emoji">🌐</span> Motivation from the Web
        </div>
        <div>
          <button className="journal-btn" onClick={() => setMotivation(getRandomMotivation())}>
            🔄 Fetch Fresh Motivation
          </button>
          {motivation && (
            <div style={{ marginTop: 12 }}>
              <div className="content-title">{motivation.title}</div>
              <p style={{ fontSize: 14, lineHeight: 1.7 }}>{motivation.content}</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}