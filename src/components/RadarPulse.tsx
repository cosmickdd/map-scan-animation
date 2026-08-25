import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";

interface RadarPulseProps {
  cx: number;
  cy: number;
  active: boolean;
  color?: string;
  maxRadius?: number;
  pulseCount?: number;
}

const RadarPulse: React.FC<RadarPulseProps> = ({
  cx,
  cy,
  active,
  color = "#00e5ff",
  maxRadius = 80,
  pulseCount = 4,
}) => {
  const ringsRef = useRef<(SVGCircleElement | null)[]>([]);

  useEffect(() => {
    if (!active) return;

    const animations: gsap.core.Tween[] = [];

    ringsRef.current.forEach((ring, i) => {
      if (!ring) return;
      const delay = i * 0.5;
      gsap.set(ring, { r: 0, opacity: 0.9 });

      const anim = gsap.to(ring, {
        r: maxRadius,
        opacity: 0,
        duration: 2.5,
        delay,
        repeat: -1,
        ease: "power1.out",
      });
      animations.push(anim);
    });

    return () => animations.forEach((a) => a.kill());
  }, [active, maxRadius]);

  if (!active) return null;

  return (
    <g className="radar-pulse">
      {Array.from({ length: pulseCount }).map((_, i) => (
        <circle
          key={i}
          ref={(el) => { ringsRef.current[i] = el; }}
          cx={cx}
          cy={cy}
          r={0}
          fill="none"
          stroke={color}
          strokeWidth={1.5}
          opacity={0}
        />
      ))}
    </g>
  );
};

export default RadarPulse;
