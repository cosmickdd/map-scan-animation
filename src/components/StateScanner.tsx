import React, {
  useState,
  useEffect,
  useRef,
  useMemo,
} from "react";
import * as d3 from "d3";
import type { Feature, Geometry, GeoJsonProperties } from "geojson";

import IndiaMap from "./IndiaMap";
import ScanBeam from "./ScanBeam";
import ParticleField from "./ParticleField";

import {
  createProjection,
  getFeatureBBox,
} from "../utils/projection";

interface StateScannerProps {
  onComplete?: () => void;
}

const StateScanner: React.FC<StateScannerProps> = ({ onComplete }) => {
  const [features, setFeatures] = useState<Feature<Geometry, GeoJsonProperties>[]>([]);
  const svgRef = useRef<SVGSVGElement>(null);
  
  const projection = useMemo(() => createProjection(), []);

  // ── GeoJSON loading ────────────────────────────────────────────────────────
  useEffect(() => {
    fetch("/india-states.geojson")
      .then((r) => r.json())
      .then((json) => {
        setFeatures(json.features as Feature<Geometry, GeoJsonProperties>[]);
      })
      .catch(console.error);
  }, []);

  // ── Global India bounding box (for full map QR scan) ──────────────────────
  const globalBBox = useMemo(() => {
    if (features.length === 0) return null;
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    features.forEach(feat => {
      const bbox = getFeatureBBox(feat, projection);
      if (bbox.x < minX) minX = bbox.x;
      if (bbox.y < minY) minY = bbox.y;
      if (bbox.x + bbox.width > maxX) maxX = bbox.x + bbox.width;
      if (bbox.y + bbox.height > maxY) maxY = bbox.y + bbox.height;
    });
    return { x: minX, y: minY, width: maxX - minX, height: maxY - minY };
  }, [features, projection]);

  if (features.length === 0) {
    return (
      <div className="loading-screen" style={{ opacity: 0 }}>Loading...</div>
    );
  }

  // Use a hardcoded viewbox to perfectly frame the map
  const viewBoxStr = `0 0 960 960`;

  return (
    <div className="scanner-root">
      <svg
        ref={svgRef}
        className="scanner-svg"
        viewBox={viewBoxStr}
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Grid & dots */}
        <ParticleField />

        {/* India state paths */}
        <IndiaMap
          features={features}
          projection={projection}
          activeState={null}
          scannedStates={new Set()}
          detectedState={null}
          targetStates={new Set()}
        />

        {/* Full map QR Scan beam — rendered over all India */}
        {globalBBox && (
          <ScanBeam
            clipId="none"
            bboxY={globalBBox.y}
            bboxHeight={globalBBox.height}
            bboxX={globalBBox.x}
            bboxWidth={globalBBox.width}
            active={true}
          />
        )}
      </svg>
      
      {/* Top Left Text */}
      <div style={{ position: 'absolute', top: 24, left: 24 }}>
        <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-main)', letterSpacing: 1, display: 'block' }}>SCANNING INDIA</span>
        <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--gp-blue)', letterSpacing: 1, display: 'block' }}>FOR YOUR NOTE...</span>
      </div>
    </div>
  );
};

export default StateScanner;
