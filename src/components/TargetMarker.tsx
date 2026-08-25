import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";

interface TargetMarkerProps {
  cx: number;
  cy: number;
  active: boolean;
  detected?: boolean;
}

const TargetMarker: React.FC<TargetMarkerProps> = ({
  cx,
  cy,
  active,
  detected = false,
}) => {
  const dotRef = useRef<SVGCircleElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);

  useEffect(() => {
    if (!active) return;

    const ctx = gsap.context(() => {
      // Core dot pulse
      gsap.to(dotRef.current, {
        r: detected ? 4 : 3,
        opacity: 0.8,
        duration: 0.8,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Single expanding ring
      gsap.to(ringRef.current, {
        r: detected ? 16 : 8,
        opacity: 0,
        duration: 1.5,
        repeat: -1,
        ease: "power1.out",
      });
    });

    return () => ctx.revert();
  }, [active, detected]);

  if (!active) return null;

  const color = detected ? "var(--gp-green)" : "var(--gp-blue)";
  const size = detected ? 4 : 2;

  return (
    <g className="target-marker">
      {/* Expanding ring */}
      <circle ref={ringRef} cx={cx} cy={cy} r={size} fill="none" stroke={color} strokeWidth={1.5} opacity={0.6} />

      {/* Core dot */}
      <circle
        ref={dotRef}
        cx={cx}
        cy={cy}
        r={size}
        fill={color}
        opacity={1}
        filter={`drop-shadow(0 0 2px ${color})`}
      />
    </g>
  );
};

export default TargetMarker;
