import { coneVolume, cylinderVolume, distance3D, Point3D, sphereSurfaceArea, sphereVolume } from '../../src/index';

describe('sphereVolume', () => {
  it('uses the cube of the radius', () => {
    expect(sphereVolume(2)).toBeCloseTo((32 * Math.PI) / 3);
    expect(sphereVolume(-2)).toBeCloseTo((32 * Math.PI) / 3);
  });

  it('returns zero for a point', () => {
    expect(sphereVolume(0)).toBe(0);
  });
});

describe('sphereSurfaceArea', () => {
  it('uses the square of the radius', () => {
    expect(sphereSurfaceArea(3)).toBeCloseTo(36 * Math.PI);
    expect(sphereSurfaceArea(-0.5)).toBeCloseTo(Math.PI);
  });

  it('returns zero for a point', () => {
    expect(sphereSurfaceArea(0)).toBe(0);
  });
});

describe('cylinderVolume', () => {
  it('multiplies the base area by the height', () => {
    expect(cylinderVolume(2, 3)).toBeCloseTo(12 * Math.PI);
    expect(cylinderVolume(-2, -3)).toBeCloseTo(12 * Math.PI);
  });

  it('returns zero when either dimension is zero', () => {
    expect(cylinderVolume(0, 3)).toBe(0);
    expect(cylinderVolume(2, 0)).toBe(0);
  });
});

describe('coneVolume', () => {
  it('returns one third of the corresponding cylinder volume', () => {
    expect(coneVolume(2, 3)).toBeCloseTo(4 * Math.PI);
    expect(coneVolume(1.5, 2)).toBeCloseTo(1.5 * Math.PI);
    expect(coneVolume(-2, -3)).toBeCloseTo(4 * Math.PI);
  });

  it('returns zero when either dimension is zero', () => {
    expect(coneVolume(0, 3)).toBe(0);
    expect(coneVolume(2, 0)).toBe(0);
  });
});

describe('distance3D', () => {
  const a: Point3D = { x: -1, y: 2, z: 3 };

  it('measures distance along all three axes in either direction', () => {
    const b = { x: 1, y: -1, z: 9 };
    expect(distance3D(a, b)).toBeCloseTo(7);
    expect(distance3D(b, a)).toBeCloseTo(7);
  });

  it('returns zero for coincident points', () => {
    expect(distance3D(a, a)).toBe(0);
  });

  it('measures a change in z alone', () => {
    expect(distance3D(a, { ...a, z: 1.5 })).toBe(1.5);
  });

  it('avoids overflow when squaring large coordinate differences', () => {
    expect(distance3D({ x: 0, y: 0, z: 0 }, { x: 3e200, y: 4e200, z: 0 }) / 1e200).toBeCloseTo(5);
  });
});
