import { useMemo } from 'react';

const BUTTERFLIES = ['🦋', '🦋', '🦋', '🦋', '🦋'];

export default function Butterflies() {
  const items = useMemo(
    () =>
      Array.from({ length: 8 }, (_, i) => ({
        id: i,
        char: BUTTERFLIES[Math.floor(Math.random() * BUTTERFLIES.length)],
        left: Math.random() * 100,
        top: Math.random() * 100,
        fontSize: Math.random() * 20 + 16,
        duration: Math.random() * 15 + 15,
        delay: Math.random() * 10,
      })),
    []
  );

  return (
    <div className="butterflies-bg">
      {items.map((b) => (
        <div
          key={b.id}
          className="butterfly-bg"
          style={{
            left: b.left + '%',
            top: b.top + '%',
            fontSize: b.fontSize + 'px',
            animationDuration: b.duration + 's',
            animationDelay: b.delay + 's',
          }}
        >
          {b.char}
        </div>
      ))}
    </div>
  );
}