import React, { useEffect } from "react";
import { Viewer, useCesium } from "resium";
import { 
  Cartesian3, 
  Math as CesiumMath, 
  Ion,
  createGooglePhotorealistic3DTileset
} from "cesium";
import type { TargetLocation } from "../utils/cityCoordinates";

// Set the user's Cesium Ion access token
Ion.defaultAccessToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJub25jZSI6Ik95RC1XcXpLQUh0TVhLbDEiLCJqdGkiOiIxYjVkOTI1Ni0xZTEwLTRjYTYtOTZmMy1kYjQzYjZmYWNhODEiLCJpZCI6NDcxMjUxLCJpc3MiOiJodHRwczovL2FwaS5jZXNpdW0uY29tIiwiYXVkIjoidW5kZWZpbmVkX2RlZmF1bHQiLCJpYXQiOjE3ODc1NzAwMzh9.ppn5pZIAtCGEtd3G-vMox56PR8ekCiXuv9LAteHdpWU";

const viewerOptions = {
  animation: false,
  baseLayerPicker: false,
  fullscreenButton: false,
  geocoder: false,
  homeButton: false,
  infoBox: false,
  sceneModePicker: false,
  selectionIndicator: false,
  timeline: false,
  navigationHelpButton: false,
  navigationInstructionsInitiallyVisible: false,
  // We remove baseLayer: false so the globe actually looks like the Earth from space!
};

// This component runs inside the Viewer context, ensuring Cesium is ready
const GlobeController: React.FC<{ targetLocation: TargetLocation }> = ({ targetLocation }) => {
  const { viewer, camera } = useCesium();

  useEffect(() => {
    if (!viewer || !camera) return;

    // Clean up the UI
    if (viewer.cesiumWidget.creditContainer) {
      (viewer.cesiumWidget.creditContainer as HTMLElement).style.display = 'none';
    }

    // Load Google Earth Photorealistic 3D Tiles
    let tilesetAdded = false;
    const loadGoogleEarth = async () => {
      try {
        const tileset = await createGooglePhotorealistic3DTileset();
        viewer.scene.primitives.add(tileset);
        tilesetAdded = true;
      } catch (error) {
        console.error("Error loading Google Earth 3D Tiles:", error);
      }
    };
    loadGoogleEarth();

    // Set initial view high above India
    camera.setView({
      destination: Cartesian3.fromDegrees(78.9629, 20.5937, 7000000), // India center
    });

    // We use a slight delay so the globe renders the space view for a split second before diving down
    const timer = setTimeout(() => {
      camera.flyTo({
        destination: Cartesian3.fromDegrees(targetLocation.lon, targetLocation.lat, 2500), // Higher altitude (2500m) to avoid being underground and to let 3D tiles look sharp
        orientation: {
          heading: CesiumMath.toRadians(0.0), 
          pitch: CesiumMath.toRadians(-90.0), // -90 is looking straight down (top view)
          roll: 0.0,
        },
        duration: 5.0, // 5 seconds cinematic fly time
      });
    }, 100); 

    return () => clearTimeout(timer);
  }, [viewer, camera, targetLocation]);

  return null;
};

const CesiumGlobe: React.FC<{ targetLocation: TargetLocation }> = ({ targetLocation }) => {
  return (
    <div style={{ width: "100%", height: "100%", position: "absolute", top: 0, left: 0 }}>
      <Viewer
        full
        {...viewerOptions}
        style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
      >
        <GlobeController targetLocation={targetLocation} />
      </Viewer>
    </div>
  );
};

export default CesiumGlobe;
