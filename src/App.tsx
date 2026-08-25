import React, { useMemo, useState } from "react";
import "./App.css";
import IndiaMap from "./components/IndiaMap";
import CesiumGlobe from "./components/CesiumGlobe";
import { useIndiaGeoJSON } from "./hooks/useIndiaGeoJSON";
import { createProjection } from "./utils/projection";
import type { TargetLocation } from "./utils/cityCoordinates";

const App: React.FC = () => {
  const { data } = useIndiaGeoJSON();
  const features = data?.features || [];
  const projection = useMemo(() => createProjection(), []);
  
  const [animationPhase, setAnimationPhase] = useState<'2d' | '3d'>('2d');
  const [targetLocation, setTargetLocation] = useState<TargetLocation | null>(null);

  const handleAnimationComplete = (target: TargetLocation) => {
    setTargetLocation(target);
    setAnimationPhase('3d');
  };

  return (
    <div className="app-root">
      {/* Header Area */}
      <header className="gp-header">
        <div className="gp-logo">
          <div className="gp-logo-circle">p</div>
        </div>
        <h1 className="gp-title">
          <span className="text-green">Your birthday on a real</span><br />
          <span className="text-green">note. <strong className="text-dark">Possible ?</strong></span>
        </h1>
        <div className="gp-title-underline"></div>
      </header>

      {/* Date Input */}
      <div className="gp-input-container">
        <span className="gp-input-label">Your Date</span>
        <span className="gp-input-value">0 3 0 3 0 3</span>
      </div>

      {/* Scanner Card */}
      <div className="gp-scanner-card" style={{ position: 'relative', overflow: 'hidden' }}>
        {features.length > 0 ? (
          <svg 
            viewBox="0 0 960 960" 
            preserveAspectRatio="xMidYMid meet" 
            style={{ 
              width: '100%', 
              height: '100%', 
              opacity: animationPhase === '2d' ? 1 : 0, 
              transition: 'opacity 1s ease-in-out',
              pointerEvents: animationPhase === '2d' ? 'auto' : 'none'
            }}
          >
            <IndiaMap 
              features={features} 
              projection={projection} 
              onAnimationComplete={handleAnimationComplete} 
            />
          </svg>
        ) : (
          <div style={{ color: 'white', textAlign: 'center', marginTop: '2rem' }}>Loading map...</div>
        )}

        {animationPhase === '3d' && targetLocation && (
          <div style={{ 
            position: 'absolute', 
            top: 0, 
            left: 0, 
            width: '100%', 
            height: '100%',
            animation: 'fadeIn 1s ease-in-out forwards'
          }}>
            <CesiumGlobe targetLocation={targetLocation} />
          </div>
        )}
      </div>

      {/* Footer Area */}
      <footer className="gp-footer">
        <p className="gp-footer-text">Discovering Your Note Across India...</p>
        <p className="gp-footer-subtext">Discovering Your Across Million Notes</p>
        
        <div className="gp-progress-container">
          <div className="gp-progress-bar">
            <div className="gp-progress-fill" style={{ width: '15%' }}></div>
          </div>
          <div className="gp-progress-labels">
            <span>5M</span>
            <span>10M</span>
            <span>15M</span>
            <span>20M</span>
            <span>25M</span>
            <span>30M</span>
            <span>35M</span>
            <span>40M</span>
            <span>45M</span>
          </div>
        </div>

        <div className="gp-seen-on">
          <p>As seen on <strong className="text-blue">SHARK TANK</strong> <strong className="text-orange">India Season 5</strong></p>
          <p className="gp-incredible">
            Incredible <span className="badge badge-india">INDIA</span> | Incredible <span className="badge badge-inr">INR</span>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
