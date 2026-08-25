import React from "react";
import { SVG_WIDTH, SVG_HEIGHT } from "../utils/projection";

const ParticleField: React.FC = () => {
  const centerX = SVG_WIDTH / 2;
  const centerY = SVG_HEIGHT / 2;
  const maxRadius = Math.max(SVG_WIDTH, SVG_HEIGHT) / 1.5;

  // Concentric radar rings
  const rings = Array.from({ length: 8 }).map((_, i) => (i + 1) * (maxRadius / 8));

  return (
    <g className="particle-field" pointerEvents="none">
      {rings.map((r, i) => (
        <circle
          key={`ring-${i}`}
          cx={centerX}
          cy={centerY}
          r={r}
          fill="none"
          stroke="var(--border-light)"
          strokeWidth="1"
          strokeDasharray={i % 2 === 0 ? "none" : "4 4"}
          opacity={0.6}
        />
      ))}
      {/* Crosshairs */}
      <line
        x1={centerX}
        y1={0}
        x2={centerX}
        y2={SVG_HEIGHT}
        stroke="var(--border-light)"
        strokeWidth="1"
        strokeDasharray="4 4"
        opacity={0.6}
      />
      <line
        x1={0}
        y1={centerY}
        x2={SVG_WIDTH}
        y2={centerY}
        stroke="var(--border-light)"
        strokeWidth="1"
        strokeDasharray="4 4"
        opacity={0.6}
      />
    </g>
  );
};

export default ParticleField;
