export interface TargetLocation {
  stateName: string;
  cityName: string;
  lat: number;
  lon: number;
}

// A dictionary mapping state names (matching GeoJSON NAME_1) to a famous city's street view coordinates
export const SUPPORTED_STATES: Record<string, TargetLocation> = {
  "Maharashtra": { stateName: "Maharashtra", cityName: "Mumbai", lat: 18.9220, lon: 72.8347 }, // Gateway of India
  "Karnataka": { stateName: "Karnataka", cityName: "Bengaluru", lat: 12.9779, lon: 77.5937 }, // Vidhana Soudha
  "Gujarat": { stateName: "Gujarat", cityName: "Ahmedabad", lat: 23.0225, lon: 72.5714 },
  "Tamil Nadu": { stateName: "Tamil Nadu", cityName: "Chennai", lat: 13.0827, lon: 80.2707 },
  "West Bengal": { stateName: "West Bengal", cityName: "Kolkata", lat: 22.5726, lon: 88.3639 },
  "Rajasthan": { stateName: "Rajasthan", cityName: "Jaipur", lat: 26.9124, lon: 75.7873 },
  "Kerala": { stateName: "Kerala", cityName: "Kochi", lat: 9.9312, lon: 76.2673 },
  "Telangana": { stateName: "Telangana", cityName: "Hyderabad", lat: 17.3850, lon: 78.4867 }, // Charminar area
  "Madhya Pradesh": { stateName: "Madhya Pradesh", cityName: "Indore", lat: 22.7196, lon: 75.8577 },
  "Uttar Pradesh": { stateName: "Uttar Pradesh", cityName: "Agra", lat: 27.1751, lon: 78.0421 }, // Taj Mahal
};

// Helper function to pick N random distinct states
export const getRandomStates = (count: number): TargetLocation[] => {
  const keys = Object.keys(SUPPORTED_STATES);
  const shuffled = keys.sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count).map(key => SUPPORTED_STATES[key]);
};
