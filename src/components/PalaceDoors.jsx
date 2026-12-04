import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { GaneshaIcon } from './Ornaments';

export default function PalaceDoors({ isOpen, onOpen }) {
  const [opening, setOpening] = useState(false);

  if (isOpen) return null;

  const handleTrigger = () => {
    if (opening) return;
    setOpening(true);
    setTimeout(() => {
      onOpen();
    }, 1350);
  };

  return (
    <div
      className={`palace-overlay ${opening ? 'is-opening' : ''}`}
      onClick={handleTrigger}
      role="dialog"
      aria-modal="true"
      aria-label="Royal Wedding Palace Entrance"
    >
      {/* Top Royal Curtain Valance */}
      <div className="curtain-valance" aria-hidden="true" />
      <div className="curtain-side curtain-left" aria-hidden="true" />
      <div className="curtain-side curtain-right" aria-hidden="true" />

      {/* Left Palace Door */}
      <div className="palace-door door-left">
        <div className="door-panel">
          <div className="door-arch-carving" />
          <div className="door-mandala" />
          <div className="door-ring" />
        </div>
      </div>

      {/* Right Palace Door */}
      <div className="palace-door door-right">
        <div className="door-panel">
          <div className="door-arch-carving" />
          <div className="door-mandala" />
          <div className="door-ring" />
        </div>
      </div>

      {/* Center Crest & Enter CTA */}
      <div className="palace-center-seal">
        <div className="seal-ganesha-badge">
          <GaneshaIcon className="seal-ganesha-svg" />
        </div>
        <p className="seal-invocation">॥ Shri Ganeshaya Namah ॥</p>
        <p className="seal-script">Royal Wedding Invitation</p>
        <h2 className="seal-couple">Dr. Keshav &amp; Dr. Manu</h2>
        <p className="seal-date">06 – 07 December 2026 • Meerut</p>
        <button
          type="button"
          className="seal-enter-btn"
          onClick={(e) => {
            e.stopPropagation();
            handleTrigger();
          }}
        >
          <Sparkles size={16} />
          <span>Open Palace Doors</span>
        </button>
      </div>
    </div>
  );
}
