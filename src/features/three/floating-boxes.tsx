"use client";

import { Float, RoundedBox } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useSyncExternalStore } from "react";
import { MathUtils, type Group } from "three";

const boxes: { position: [number, number, number]; size: number; color: string }[] = [
  { position: [-2, 1, 0], size: 1.3, color: "#818cf8" },
  { position: [1.6, 1.4, -1], size: 0.9, color: "#38bdf8" },
  { position: [0.2, -0.3, 0.5], size: 1.7, color: "#a78bfa" },
  { position: [-1.5, -1.6, -0.5], size: 0.8, color: "#f472b6" },
  { position: [2.2, -1.1, 0], size: 1.1, color: "#34d399" },
];

function Boxes({ animate }: { animate: boolean }) {
  const group = useRef<Group>(null);
  useFrame(({ pointer }) => {
    if (!animate || !group.current) return;
    group.current.rotation.y = MathUtils.lerp(
      group.current.rotation.y,
      pointer.x * 0.4,
      0.05,
    );
    group.current.rotation.x = MathUtils.lerp(
      group.current.rotation.x,
      -pointer.y * 0.25,
      0.05,
    );
  });
  return (
    <group ref={group}>
      {boxes.map((box, i) => (
        <Float key={i} enabled={animate} speed={1.5} rotationIntensity={0.8}>
          <RoundedBox
            position={box.position}
            args={[box.size, box.size, box.size]}
            radius={0.12}
            rotation={[0.4, i, 0]}
          >
            <meshStandardMaterial color={box.color} roughness={0.35} />
          </RoundedBox>
        </Float>
      ))}
    </group>
  );
}

const query = "(prefers-reduced-motion: reduce)";
function subscribe(onChange: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

export default function FloatingBoxes() {
  const reduced = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => true,
  );
  return (
    <Canvas
      aria-hidden
      frameloop={reduced ? "demand" : "always"}
      camera={{ position: [0, 0, 7], fov: 45 }}
    >
      <ambientLight intensity={1.3} />
      <directionalLight position={[3, 5, 4]} intensity={2} />
      <Boxes animate={!reduced} />
    </Canvas>
  );
}
