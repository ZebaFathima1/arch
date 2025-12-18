"use client";

import React from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";

function LowPolyBG() {
  const mesh = useRef<any>(null);
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (mesh.current) {
      mesh.current.rotation.y = t * 0.06;
      mesh.current.rotation.x = Math.sin(t / 6) * 0.03;
      mesh.current.position.y = Math.sin(t / 3) * 0.02;
    }
  });

  return (
    <mesh ref={mesh} rotation={[0.2, 0, 0]} position={[0, -0.15, 0]}>
      <icosahedronGeometry args={[2.6, 2]} />
      <meshStandardMaterial
        color="#071224"
        metalness={0.6}
        roughness={0.55}
        emissive="#001428"
        emissiveIntensity={0.08}
      />
    </mesh>
  );
}

export default function SectionBackground({
  className,
}: {
  className?: string;
}) {
  return (
    <div
      className={`absolute inset-0 -z-10 pointer-events-none ${className || ""}`}
    >
      <Canvas camera={{ position: [0, 0, 6], fov: 50 }}>
        <color attach="background" args={["#05060A"]} />
        <ambientLight intensity={0.35} />
        <directionalLight position={[5, 5, 5]} intensity={0.8} />
        <LowPolyBG />
      </Canvas>
    </div>
  );
}
