import { useState, useEffect } from "react";
import type { FeatureCollection, Geometry, GeoJsonProperties } from "geojson";

export type IndiaFeatureCollection = FeatureCollection<Geometry, GeoJsonProperties>;

export function useIndiaGeoJSON() {
  const [data, setData] = useState<IndiaFeatureCollection | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    fetch("/india-states-new.geojson")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json() as Promise<IndiaFeatureCollection>;
      })
      .then((json) => {
        if (!cancelled) {
          setData(json);
          setLoading(false);
        }
      })
      .catch((err: Error) => {
        if (!cancelled) {
          setError(err.message);
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return { data, loading, error };
}
