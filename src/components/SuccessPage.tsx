import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import "./SuccessPage.css";

interface SuccessPageProps {
  onRestart: () => void;
}

const SuccessPage: React.FC<SuccessPageProps> = ({ onRestart }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    
    gsap.fromTo(
      containerRef.current.children,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: "power2.out" }
    );
  }, []);

  return (
    <div className="success-page" ref={containerRef}>
      <div className="success-icon-container">
        <div className="success-icon">✓</div>
      </div>
      
      <h2 className="success-title">Congratulations!</h2>
      <p className="success-subtitle">Your date was found on a <span className="text-green" style={{ fontWeight: 700 }}>real note</span>.</p>
      
      <div className="success-actions">
        <button className="gp-btn-primary">
          Sign Up to Know More
        </button>
        <button className="gp-btn-secondary" onClick={onRestart}>
          Scan Another Date
        </button>
      </div>
    </div>
  );
};

export default SuccessPage;
