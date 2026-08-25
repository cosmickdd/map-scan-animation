import React, { useMemo, useEffect, useRef } from "react";
import * as d3 from "d3";
import type { Feature, Geometry, GeoJsonProperties } from "geojson";
import type { GeoProjection } from "d3";
import gsap from "gsap";
import { getRandomStates } from "../utils/cityCoordinates";
import type { TargetLocation } from "../utils/cityCoordinates";

interface IndiaMapProps {
  features: Feature<Geometry, GeoJsonProperties>[];
  projection: GeoProjection;
  onAnimationComplete?: (target: TargetLocation) => void;
}

const IndiaMap: React.FC<IndiaMapProps> = ({ features, projection, onAnimationComplete }) => {
  const gRef = useRef<SVGGElement>(null);
  
  // Pick 3 random states only once on mount
  const randomStates = useMemo(() => getRandomStates(3), []);
  
  const pathGen = useMemo(
    () => d3.geoPath().projection(projection),
    [projection]
  );

  useEffect(() => {
    if (!gRef.current || features.length === 0) return;

    const state1Id = `#state-${randomStates[0].stateName.replace(/\s+/g, "-")}`;
    const state2Id = `#state-${randomStates[1].stateName.replace(/\s+/g, "-")}`;
    const targetStateId = `#state-${randomStates[2].stateName.replace(/\s+/g, "-")}`;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          if (onAnimationComplete) {
            onAnimationComplete(randomStates[2]); // pass the 3rd state as the target
          }
        }
      });

      // Everything else unfilled (clean soft grey landmass with white borders)
      gsap.set(".map-state", {
        fill: "#e2e8f0", 
        stroke: "#ffffff",
        strokeWidth: 1
      });

      // 1. First State
      tl.set(state1Id, { fill: "#94a3b8", stroke: "#ffffff", strokeWidth: 1.5 })
        .to(state1Id, {
          fill: "#475569", // deeper grey pulse
          duration: 1,
          yoyo: true,
          repeat: 1,
          ease: "power2.inOut"
        })
        
      // 2. Second State
        .set(state2Id, { fill: "#94a3b8", stroke: "#ffffff", strokeWidth: 1.5 })
        .to(state2Id, {
          fill: "#475569",
          duration: 1,
          yoyo: true,
          repeat: 1,
          ease: "power2.inOut"
        })

      // 3. Third State (Target)
        .set(targetStateId, { fill: "#94a3b8", stroke: "#ffffff", strokeWidth: 1.5 })
        .to(targetStateId, {
          fill: "#475569",
          duration: 1,
          yoyo: true,
          repeat: 1,
          ease: "power2.inOut"
        })
        
      // 4. Dramatic pause, then 1st state turns red
        .to(state1Id, {
          fill: "#ef4444", // red
          duration: 0.5,
          ease: "power2.out"
        }, "+=1") // 1 sec delay gap

      // 5. 2nd state turns red
        .to(state2Id, {
          fill: "#ef4444", // red
          duration: 0.5,
          ease: "power2.out"
        }, "+=0.2")

      // 6. 3rd state turns green
        .to(targetStateId, {
          fill: "#65a30d", // var(--gp-green)
          stroke: "#ffffff",
          strokeWidth: 1.5,
          duration: 0.5,
          ease: "power2.out"
        }, "+=0.2")
        
      // 7. Hold this final colorful frame for 1.5 seconds so the user can see it!
        .to({}, { duration: 1.5 });

    }, gRef);

    return () => ctx.revert();
  }, [features]);

  return (
    <g className="india-map" ref={gRef}>
      {/* Base layer */}
      {features.map((feat, i) => {
        const name = (feat.properties?.NAME_1 as string) || `feature-${i}`;
        const pathD = pathGen(feat as d3.GeoPermissibleObjects) || "";

        return (
          <path
            key={name}
            id={`state-${name.replace(/\s+/g, "-")}`}
            d={pathD}
            className="map-state"
          />
        );
      })}
    </g>
  );
};

export default IndiaMap;
