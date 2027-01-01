import { Point } from '../core/point';
import { areaFromRadius } from './circle/areaFromRadius';

/** A Cartesian point with a third coordinate. */
export type Point3D = Point & { z: number };

/**
 * Returns the volume of a sphere.
 * @param radius Radius of the sphere, treated as a length.
 */
export const sphereVolume = (radius: number): number => {
  return (4 / 3) * areaFromRadius(radius) * Math.abs(radius);
};

/**
 * Returns the surface area of a sphere.
 * @param radius Radius of the sphere, treated as a length.
 */
export const sphereSurfaceArea = (radius: number): number => {
  return 4 * areaFromRadius(radius);
};

/**
 * Returns the volume of a circular cylinder.
 * @param radius Radius of the base, treated as a length.
 * @param height Perpendicular distance between the bases, taken as an absolute value.
 */
export const cylinderVolume = (radius: number, height: number): number => {
  return areaFromRadius(radius) * Math.abs(height);
};

/**
 * Returns the volume of a circular cone.
 * @param radius Radius of the base, treated as a length.
 * @param height Perpendicular distance from base to apex, taken as an absolute value.
 */
export const coneVolume = (radius: number, height: number): number => {
  return (areaFromRadius(radius) / 3) * Math.abs(height);
};

/**
 * Returns the Euclidean distance between two points in three dimensions.
 * @param a First point.
 * @param b Second point.
 */
export const distance3D = (a: Point3D, b: Point3D): number => {
  return Math.hypot(b.x - a.x, b.y - a.y, b.z - a.z);
};
