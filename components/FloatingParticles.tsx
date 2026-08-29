import React from "react";

interface Particle {
  id: number;
  left: number;
  size: number;
  delay: number;
  duration: number;
}

const staticParticles: Particle[] = [
  { id: 0, left: 12, size: 2.2, delay: 0.5, duration: 18 },
  { id: 1, left: 24, size: 1.8, delay: 2.2, duration: 22 },
  { id: 2, left: 38, size: 2.8, delay: 4.1, duration: 15 },
  { id: 3, left: 52, size: 1.5, delay: 1.0, duration: 25 },
  { id: 4, left: 67, size: 2.4, delay: 3.5, duration: 19 },
  { id: 5, left: 79, size: 1.9, delay: 5.2, duration: 21 },
  { id: 6, left: 88, size: 3.0, delay: 0.8, duration: 16 },
  { id: 7, left: 95, size: 1.6, delay: 2.9, duration: 24 },
  { id: 8, left: 5, size: 2.5, delay: 4.8, duration: 17 },
  { id: 9, left: 45, size: 2.0, delay: 1.7, duration: 20 },
  { id: 10, left: 60, size: 1.7, delay: 3.1, duration: 23 },
  { id: 11, left: 82, size: 2.6, delay: 5.8, duration: 14 },
];

export default function FloatingParticles() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {staticParticles.map((p) => (
        <span
          key={p.id}
          className="absolute bottom-0 rounded-full bg-ctp-mauve/20 animate-float pointer-events-none"
          style={{
            left: `${p.left}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        />
      ))}
    </div>
  );
}
