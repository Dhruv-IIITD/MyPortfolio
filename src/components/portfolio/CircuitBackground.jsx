import { useMemo } from 'react';

export default function CircuitBackground() {
  const lines = useMemo(() => {
    const result = [];
    // Horizontal lines
    for (let i = 0; i < 20; i++) {
      result.push({
        id: `h-${i}`,
        x1: `${Math.random() * 100}%`,
        y1: `${5 + i * 5}%`,
        x2: `${Math.random() * 100}%`,
        y2: `${5 + i * 5}%`,
        opacity: 0.03 + Math.random() * 0.04,
      });
    }
    // Vertical lines
    for (let i = 0; i < 15; i++) {
      result.push({
        id: `v-${i}`,
        x1: `${7 + i * 7}%`,
        y1: `${Math.random() * 100}%`,
        x2: `${7 + i * 7}%`,
        y2: `${Math.random() * 100}%`,
        opacity: 0.03 + Math.random() * 0.04,
      });
    }
    return result;
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        {lines.map((l) => (
          <line
            key={l.id}
            x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2}
            stroke="hsl(72 100% 56%)"
            strokeWidth="0.5"
            opacity={l.opacity}
          />
        ))}
      </svg>
      {/* Scan line effect */}
      <div className="absolute inset-0 overflow-hidden">
        <div
          className="w-full h-px bg-gradient-to-r from-transparent via-primary/10 to-transparent animate-scan-line"
        />
      </div>
    </div>
  );
}