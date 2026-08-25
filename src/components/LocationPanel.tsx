import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";
import type { Target } from "../data/targets";

interface LocationPanelProps {
  target: Target | null;
  visible: boolean;
  markerX: number;
  markerY: number;
}

const LocationPanel: React.FC<LocationPanelProps> = ({
  target,
  visible,
  markerX,
  markerY,
}) => {
  const panelRef = useRef<SVGGElement>(null);

  // Panel offset from marker
  const PANEL_OFFSET_X = 15;
  const PANEL_OFFSET_Y = -40;
  const PANEL_WIDTH = 130;
  const PANEL_HEIGHT = 46;

  const px = markerX + PANEL_OFFSET_X;
  const py = markerY + PANEL_OFFSET_Y;

  useEffect(() => {
    if (!panelRef.current) return;

    if (visible) {
      gsap.fromTo(
        panelRef.current,
        { opacity: 0, y: 10, scale: 0.9, transformOrigin: "bottom left" },
        { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: "back.out(1.5)" }
      );
    } else {
      gsap.to(panelRef.current, { opacity: 0, y: 10, scale: 0.9, duration: 0.3, ease: "power2.in" });
    }
  }, [visible, markerX, markerY]);

  if (!target) return null;

  return (
    <g className="location-panel" ref={panelRef} opacity={0}>
      {/* Small line pointing to marker */}
      <line
        x1={markerX}
        y1={markerY}
        x2={px + 10}
        y2={py + PANEL_HEIGHT}
        stroke="var(--gp-green)"
        strokeWidth={1.5}
        opacity={0.8}
      />
      
      {/* Note Bubble */}
      <rect
        x={px}
        y={py}
        width={PANEL_WIDTH}
        height={PANEL_HEIGHT}
        fill="#ffffff"
        stroke="var(--border-light)"
        strokeWidth={1}
        rx={8}
        filter="drop-shadow(0px 4px 6px rgba(0,0,0,0.05))"
      />
      
      {/* Green Accent Line */}
      <rect
        x={px}
        y={py}
        width={6}
        height={PANEL_HEIGHT}
        fill="var(--gp-green)"
        rx={3}
      />

      {/* Text Content */}
      <text
        x={px + 16}
        y={py + 18}
        fill="var(--text-main)"
        fontSize={11}
        fontWeight="bold"
        fontFamily="var(--font-main)"
      >
        Note Found!
      </text>
      <text
        x={px + 16}
        y={py + 32}
        fill="#666"
        fontSize={10}
        fontFamily="var(--font-main)"
      >
        {target.state}
      </text>
    </g>
  );
};

export default LocationPanel;
