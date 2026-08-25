import * as d3 from "d3";
import type { GeoProjection, GeoPermissibleObjects } from "d3";
import type { Feature, Geometry } from "geojson";

// ── SVG viewport constants ───────────────────────────────────────────────────
export const SVG_WIDTH = 960;
export const SVG_HEIGHT = 960;

// ── Create the D3 Mercator projection centred on India ───────────────────────
export function createProjection(): GeoProjection {
  return d3
    .geoMercator()
    .center([82.5, 23.0])
    .scale(1150)
    .translate([SVG_WIDTH / 2, SVG_HEIGHT / 2]);
}

// ── Convert a lat/lng pair → [svgX, svgY] ───────────────────────────────────
export function latLngToSVG(
  lat: number,
  lng: number,
  projection: GeoProjection
): [number, number] {
  const point = projection([lng, lat]);
  return point ? [point[0], point[1]] : [SVG_WIDTH / 2, SVG_HEIGHT / 2];
}

// ── Compute axis-aligned bounding box of a GeoJSON feature in SVG space ─────
export function getFeatureBBox(
  feature: Feature<Geometry>,
  projection: GeoProjection
): { x: number; y: number; width: number; height: number } {
  const pathGen = d3.geoPath().projection(projection);
  const bounds = pathGen.bounds(feature as GeoPermissibleObjects);
  // bounds = [[x0,y0],[x1,y1]]
  const x = bounds[0][0];
  const y = bounds[0][1];
  const width = bounds[1][0] - bounds[0][0];
  const height = bounds[1][1] - bounds[0][1];
  return { x, y, width, height };
}

// ── Compute the centroid of a feature in SVG space ───────────────────────────
export function getFeatureCentroid(
  feature: Feature<Geometry>,
  projection: GeoProjection
): [number, number] {
  const pathGen = d3.geoPath().projection(projection);
  const centroid = pathGen.centroid(feature as GeoPermissibleObjects);
  return centroid as [number, number];
}

// ── Build a zoom viewBox that fits a bounding box with padding ───────────────
export function computeZoomViewBox(
  bbox: { x: number; y: number; width: number; height: number },
  padding = 40
): { vx: number; vy: number; vw: number; vh: number } {
  const vx = bbox.x - padding;
  const vy = bbox.y - padding;
  const vw = bbox.width + padding * 2;
  const vh = bbox.height + padding * 2;
  return { vx, vy, vw, vh };
}
