import React, { useRef, useEffect } from "react";
import { gsap } from "gsap";

interface ScanBeamProps {
  clipId: string;        // references clipPath id from IndiaMap defs
  bboxY: number;         // top of the feature bounding box in SVG units
  bboxHeight: number;    // height of the feature bounding box
  bboxX: number;
  bboxWidth: number;
  active: boolean;
}

const ScanBeam: React.FC<ScanBeamProps> = ({
  clipId,
  bboxY,
  bboxHeight,
  bboxX,
  bboxWidth,
  active,
}) => {
  const beamRef = useRef<SVGRectElement>(null);
  const glowRef = useRef<SVGRectElement>(null);
  const flareRef = useRef<SVGCircleElement>(null);
  const groupRef = useRef<SVGGElement>(null);

  useEffect(() => {
    if (!active || !beamRef.current || !glowRef.current || !groupRef.current) return;

    const tl = gsap.timeline({ repeat: -1 });

    // Start at top, animate to bottom
    gsap.set([beamRef.current, glowRef.current, flareRef.current], { y: bboxY - 30, opacity: 0 });

    tl.to([beamRef.current, glowRef.current, flareRef.current], {
      opacity: 1,
      duration: 0.3,
    })
    .to([beamRef.current, glowRef.current, flareRef.current], {
      y: bboxY + bboxHeight + 30,
      duration: 2.0,
      ease: "sine.inOut",
    })
    .to([beamRef.current, glowRef.current, flareRef.current], {
      y: bboxY - 30,
      duration: 2.0,
      ease: "sine.inOut",
    });

    return () => {
      tl.kill();
    };
  }, [active, bboxY, bboxHeight]);

  if (!active) return null;

  return (
    <g className="scan-beam" clipPath={clipId !== "none" ? `url(#${clipId})` : undefined} ref={groupRef}>
      {/* Soft secondary glow */}
      <rect
        ref={glowRef}
        x={bboxX - 30}
        y={0}
        width={bboxWidth + 60}
        height={100}
        fill="url(#beamGradient)"
        opacity={0.3}
      />
      {/* Sharp beam line with core glow */}
      <rect
        ref={beamRef}
        x={bboxX - 20}
        y={48}
        width={bboxWidth + 40}
        height={3}
        className="scan-beam-line"
      />
      {/* Bright Flare in the middle of the beam */}
      <ellipse
        ref={flareRef}
        cx={bboxX + bboxWidth / 2}
        cy={50}
        rx={30}
        ry={6}
        fill="#ffffff"
        filter="drop-shadow(0 0 10px #3b82f6)"
      />
    </g>
  );
};

export default ScanBeam;
