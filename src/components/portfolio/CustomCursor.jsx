import { useState, useEffect } from 'react';

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const move = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
    };
    const leave = () => setVisible(false);
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseleave', leave);
    return () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseleave', leave);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className="fixed pointer-events-none z-[9999] hidden md:block"
      style={{ left: pos.x, top: pos.y, transform: 'translate(-50%, -50%)' }}
    >
      {/* Crosshair */}
      <div className="relative w-6 h-6">
        <div className="absolute top-1/2 left-0 w-full h-px bg-primary/60" />
        <div className="absolute left-1/2 top-0 h-full w-px bg-primary/60" />
        <div className="absolute top-1/2 left-1/2 w-1.5 h-1.5 -translate-x-1/2 -translate-y-1/2 border border-primary/80 rounded-full" />
      </div>
      {/* Coordinates */}
      <div className="absolute top-6 left-4 text-[9px] font-mono text-primary/50 whitespace-nowrap">
        {String(pos.x).padStart(4, '0')}, {String(pos.y).padStart(4, '0')}
      </div>
    </div>
  );
}