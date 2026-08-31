"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function FloatingObject() {
  const object = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!object.current) return;

    const mouseX = state.pointer.x;
    const mouseY = state.pointer.y;

    object.current.rotation.x +=
      (mouseY * 0.5 - object.current.rotation.x) * 0.04;

    object.current.rotation.y +=
      (mouseX * 0.8 - object.current.rotation.y) * 0.04;

    object.current.rotation.z =
      state.clock.elapsedTime * 0.15;
  });

  return (
    <Float
      speed={2}
      rotationIntensity={0.4}
      floatIntensity={1.2}
    >
      <mesh ref={object}>
        <icosahedronGeometry args={[1.7, 1]} />

        <meshStandardMaterial
          color="#ffffff"
          metalness={0.9}
          roughness={0.15}
          wireframe
        />
      </mesh>
    </Float>
  );
}

export default function Scene3D() {
  return (
    <div className="h-[500px] w-full">
      <Canvas
        camera={{
          position: [0, 0, 6],
          fov: 45,
        }}
      >
        {/* Lighting */}
        <ambientLight intensity={0.5} />

        <pointLight
          position={[3, 3, 4]}
          intensity={5}
        />

        <pointLight
          position={[-3, -2, 2]}
          intensity={3}
        />

        {/* Main object */}
        <FloatingObject />

        {/* Particles */}
        <Sparkles
          count={80}
          scale={6}
          size={2}
          speed={0.4}
        />
      </Canvas>
    </div>
  );
}