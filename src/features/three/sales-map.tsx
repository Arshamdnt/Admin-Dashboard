"use client";

import { Html, OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useMemo } from "react";
import { Shape } from "three";
import { formatNumber } from "@/lib/format";

export type CitySales = { city: string; total: number };

// Approximate [longitude, latitude]; a schematic map, not a survey
const cities: Record<string, [number, number]> = {
  تهران: [51.4, 35.7],
  اصفهان: [51.7, 32.7],
  شیراز: [52.5, 29.6],
  تبریز: [46.3, 38.1],
  مشهد: [59.6, 36.3],
  رشت: [49.6, 37.3],
};
const border: [number, number][] = [
  [44.8, 39.7],
  [48, 39.3],
  [49, 37.6],
  [52, 36.7],
  [54, 37.3],
  [57.2, 38.2],
  [61.2, 36.6],
  [60.6, 34],
  [61.7, 31.4],
  [61.8, 29.8],
  [63.3, 27.2],
  [61.6, 25.2],
  [57.3, 25.8],
  [56.3, 27.2],
  [52.5, 27.6],
  [50, 30.2],
  [48.4, 30],
  [47.7, 32.2],
  [45.4, 34],
  [46, 35.8],
  [44.3, 37.3],
];
const toPlane = ([lon, lat]: [number, number]): [number, number] => [
  (lon - 53.5) / 2,
  (lat - 32.5) / 2,
];

export default function SalesMap({ data }: { data: CitySales[] }) {
  const country = useMemo(() => {
    const shape = new Shape();
    border
      .map(toPlane)
      .forEach(([x, y], i) => (i ? shape.lineTo(x, y) : shape.moveTo(x, y)));
    return shape;
  }, []);
  const max = Math.max(1, ...data.map((d) => d.total));

  return (
    <Canvas frameloop="demand" camera={{ position: [0, 8, 9], fov: 45 }}>
      <ambientLight intensity={1.2} />
      <directionalLight position={[4, 10, 6]} intensity={1.6} />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.3, 0]}>
        <extrudeGeometry args={[country, { depth: 0.3, bevelEnabled: false }]} />
        <meshStandardMaterial color="#475569" />
      </mesh>
      {data.map(({ city, total }) => {
        const point = cities[city];
        if (!point) return null;
        const [x, y] = toPlane(point);
        const height = 0.15 + (total / max) * 3;
        return (
          <mesh key={city} position={[x, height / 2, -y]}>
            <cylinderGeometry args={[0.22, 0.22, height, 24]} />
            <meshStandardMaterial color="#818cf8" />
            <Html
              center
              position={[0, height / 2 + 0.35, 0]}
              style={{ pointerEvents: "none" }}
            >
              <span
                dir="rtl"
                className="block rounded-md border bg-card px-2 py-0.5 text-xs whitespace-nowrap shadow"
              >
                {city}: {formatNumber(Math.round(total / 1_000_000))} م
              </span>
            </Html>
          </mesh>
        );
      })}
      <OrbitControls
        enablePan={false}
        minDistance={6}
        maxDistance={18}
        maxPolarAngle={Math.PI / 2.3}
      />
    </Canvas>
  );
}
