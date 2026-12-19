import { useState, useRef } from 'react';

export default function SpotlightCard({ children, className = '', onClick, spotlightColor }) {
  const cardRef = useRef(null);
  const [pos, setPos] = useState({ x: -300, y: -300 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={cardRef}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`group relative overflow-hidden rounded-3xl border border-zinc-200/80 bg-white transition-colors duration-300 dark:border-white/[0.08] dark:bg-[#0E1016]/90 ${className}`}
    >
      {/* Dynamic mouse-tracking spotlight overlay */}
      <div
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(420px circle at ${pos.x}px ${pos.y}px, ${
            spotlightColor || 'rgba(96, 165, 250, 0.14)'
          }, transparent 65%)`,
        }}
      />
      {/* Subtle crisp top specular edge */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-black/10 to-transparent dark:via-white/15" />

      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
