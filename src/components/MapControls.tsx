import React from "react";

interface MapControlsProps {
  onRestart: () => void;
  onPause: () => void;
  isPaused: boolean;
}

const MapControls: React.FC<MapControlsProps> = ({ onRestart, onPause, isPaused }) => {
  return (
    <div className="map-controls">
      <button className="ctrl-btn" onClick={onPause} title={isPaused ? "Resume" : "Pause"}>
        {isPaused ? "▶" : "⏸"}
      </button>
      <button className="ctrl-btn" onClick={onRestart} title="Restart scan">
        ↺
      </button>
      <div className="ctrl-divider" />
      <span className="ctrl-label">SCAN CTRL</span>
    </div>
  );
};

export default MapControls;
