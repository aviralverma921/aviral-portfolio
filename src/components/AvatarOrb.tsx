"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function Orb() {
  const mesh = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!mesh.current) return;
    mesh.current.rotation.y = state.clock.elapsedTime * 0.35;
    mesh.current.rotation.x = state.clock.elapsedTime * 0.18;
  });

  return (
    <Float speed={2.4} rotationIntensity={0.6} floatIntensity={1.4}>
      <mesh ref={mesh}>
        <icosahedronGeometry args={[1.35, 1]} />
        <meshStandardMaterial
          color="#ff7a45"
          metalness={0.75}
          roughness={0.2}
          wireframe
        />
      </mesh>
    </Float>
  );
}

export default function AvatarOrb({ size = 96 }: { size?: number }) {
  return (
    <div
      className="relative shrink-0 overflow-hidden rounded-full border-2"
      style={{
        width: size,
        height: size,
        borderColor: "var(--accent)",
        background:
          "radial-gradient(circle at 30% 20%, rgba(255,122,69,0.25), var(--bg-card) 70%)",
        boxShadow: "0 0 30px var(--accent-soft)",
      }}
    >
      <Canvas camera={{ position: [0, 0, 4], fov: 40 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.6} />
        <pointLight position={[2, 2, 3]} intensity={6} color="#ff9a6b" />
        <pointLight position={[-2, -1, 2]} intensity={2.5} color="#ffffff" />
        <Orb />
      </Canvas>
    </div>
  );
}
