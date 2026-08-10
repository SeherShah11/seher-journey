import { useEffect, useState } from 'react';
import { usePlanner } from '../context/PlannerContext';

const COLORS = ['#F8E8EE', '#E8D5F5', '#D4F0F0', '#FFF2D6', '#FDE2E4', '#D486B8', '#B8A0D4', '#A8D8A8'];

export default function Confetti() {
  const { confettiKey } = usePlanner();
  const [pieces, setPieces] = useState([]);

  useEffect(() => {
    if (!confettiKey) return;

    const newPieces = Array.from({ length: 40 }, (_, i) => ({
      id: confettiKey + '-' + i,
      left: Math.random() * 100,
      size: Math.random() * 6 + 4,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      duration: Math.random() * 2 + 1.5,
      delay: Math.random() * 0.5,
    }));
    setPieces(newPieces);

    const timeout = setTimeout(() => setPieces([]), 3000);
    return () => clearTimeout(timeout);
  }, [confettiKey]);

  return (
    <div className="confetti-container">
      {pieces.map((p) => (
        <div
          key={p.id}
          className="confetti"
          style={{
            left: p.left + '%',
            background: p.color,
            width: p.size + 'px',
            height: p.size + 'px',
            animationDuration: p.duration + 's',
            animationDelay: p.delay + 's',
          }}
        />
      ))}
    </div>
  );
}