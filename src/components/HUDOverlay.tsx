import React from "react";

type AnimPhase = "idle" | "scanning" | "detected" | "zooming" | "locked" | "returning";

interface HUDOverlayProps {
  phase: AnimPhase;
  activeState: string | null;
  targetCity?: string;
  targetState?: string;
  scanIndex: number;
  totalStates: number;
}

const HUDOverlay: React.FC<HUDOverlayProps> = ({
  phase,
  activeState,
  scanIndex,
  totalStates,
}) => {
  const progress = totalStates > 0 ? Math.round((scanIndex / totalStates) * 100) : 0;
  
  // 5 segments for status bar animation (fake loading effect)
  const segments = Array.from({ length: 8 }, (_, i) => i);
  const activeSegments = Math.floor((Date.now() / 200) % 8) + 1;

  return (
    <div className="hud-overlay">
      {/* 4 Corner brackets for the card */}
      <div className="card-corner tl" />
      <div className="card-corner tr" />
      <div className="card-corner bl" />
      <div className="card-corner br" />

      {/* Top-left: Title */}
      <div className="hud-corner top-left">
        <span className="hud-title-main">SCANNING INDIA</span>
        <span className="hud-title-sub">STATE BY STATE</span>
      </div>

    </div>
  );
};

export default HUDOverlay;
