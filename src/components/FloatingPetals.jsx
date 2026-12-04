import React from 'react';

const ROSE_PETALS = [
  { left: '5%', delay: '0s', duration: '13s', size: 13, drift: '32px' },
  { left: '14%', delay: '2.5s', duration: '16s', size: 11, drift: '-26px' },
  { left: '25%', delay: '1s', duration: '14s', size: 15, drift: '22px' },
  { left: '38%', delay: '4.5s', duration: '17s', size: 12, drift: '-30px' },
  { left: '52%', delay: '2s', duration: '15s', size: 14, drift: '26px' },
  { left: '65%', delay: '5.5s', duration: '14s', size: 11, drift: '-20px' },
  { left: '78%', delay: '0.8s', duration: '18s', size: 15, drift: '24px' },
  { left: '90%', delay: '3.5s', duration: '13s', size: 12, drift: '-28px' },
];

const GOLD_PARTICLES = [
  { left: '10%', delay: '0.5s', duration: '11s', size: 5 },
  { left: '22%', delay: '3.2s', duration: '13s', size: 4 },
  { left: '34%', delay: '1.8s', duration: '10s', size: 6 },
  { left: '47%', delay: '4.8s', duration: '12s', size: 4 },
  { left: '60%', delay: '0.9s', duration: '11s', size: 5 },
  { left: '72%', delay: '2.7s', duration: '14s', size: 6 },
  { left: '84%', delay: '4.1s', duration: '10s', size: 4 },
  { left: '94%', delay: '1.4s', duration: '12s', size: 5 },
];

export default function FloatingPetals() {
  return (
    <div className="petals-layer" aria-hidden="true">
      {ROSE_PETALS.map((p, idx) => (
        <span
          key={`petal-${idx}`}
          className="petal rose-petal"
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size * 1.35}px`,
            animationDelay: p.delay,
            animationDuration: p.duration,
            '--drift': p.drift,
          }}
        />
      ))}
      {GOLD_PARTICLES.map((g, idx) => (
        <span
          key={`gold-${idx}`}
          className="gold-particle"
          style={{
            left: g.left,
            width: `${g.size}px`,
            height: `${g.size}px`,
            animationDelay: g.delay,
            animationDuration: g.duration,
          }}
        />
      ))}
    </div>
  );
}
