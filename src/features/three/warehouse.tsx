"use client";

import { Html, OrbitControls } from "@react-three/drei";
import { Canvas } from "@react-three/fiber";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { formatNumber } from "@/lib/format";

export type Box = { id: string; name: string; stock: number; lowAt: number };

const COLUMNS = 8;
export const boxColor = ({ stock, lowAt }: Box) =>
  stock === 0 ? "#ef4444" : stock < lowAt ? "#f59e0b" : "#22c55e";

export default function Warehouse({
  boxes,
  canOpen,
}: {
  boxes: Box[];
  canOpen: boolean;
}) {
  const [hovered, setHovered] = useState<string | null>(null);
  const router = useRouter();
  const rows = Math.ceil(boxes.length / COLUMNS);

  return (
    <Canvas frameloop="demand" camera={{ position: [0, 7, 11], fov: 45 }}>
      <ambientLight intensity={1.2} />
      <directionalLight position={[5, 10, 5]} intensity={1.8} />
      {Array.from({ length: rows }, (_, row) => (
        <mesh key={row} position={[0, -0.08, (row - (rows - 1) / 2) * 2]}>
          <boxGeometry args={[COLUMNS * 1.4, 0.12, 1.2]} />
          <meshStandardMaterial color="#64748b" />
        </mesh>
      ))}
      {boxes.map((box, i) => {
        const height = 0.2 + Math.min(box.stock, 64) / 32;
        const active = hovered === box.id;
        return (
          <mesh
            key={box.id}
            position={[
              ((i % COLUMNS) - (COLUMNS - 1) / 2) * 1.4,
              height / 2 + (active ? 0.2 : 0),
              (Math.floor(i / COLUMNS) - (rows - 1) / 2) * 2,
            ]}
            onPointerOver={(event) => {
              event.stopPropagation();
              setHovered(box.id);
              document.body.style.cursor = canOpen ? "pointer" : "default";
            }}
            onPointerOut={() => {
              setHovered(null);
              document.body.style.cursor = "";
            }}
            onClick={(event) => {
              event.stopPropagation();
              // A drag that ends on a box is a camera move, not a click
              if (!canOpen || event.delta > 4) return;
              document.body.style.cursor = "";
              router.push(`/products/${box.id}/edit`);
            }}
          >
            <boxGeometry args={[0.9, height, 0.9]} />
            <meshStandardMaterial
              color={boxColor(box)}
              emissive={active ? "#ffffff" : "#000000"}
              emissiveIntensity={0.2}
            />
            {active && (
              <Html
                center
                position={[0, height / 2 + 0.5, 0]}
                style={{ pointerEvents: "none" }}
              >
                <span
                  dir="rtl"
                  className="block rounded-md border bg-card px-2 py-1 text-xs whitespace-nowrap shadow"
                >
                  {box.name}: {formatNumber(box.stock)}
                </span>
              </Html>
            )}
          </mesh>
        );
      })}
      <OrbitControls
        enablePan={false}
        minDistance={6}
        maxDistance={20}
        maxPolarAngle={Math.PI / 2.2}
      />
    </Canvas>
  );
}
