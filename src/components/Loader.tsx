"use client";

import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function LoaderScene({ progress = 0 }: { progress?: number }) {
  const group = useRef<THREE.Group | null>(null);
  const gear = useRef<THREE.Mesh | null>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (group.current) group.current.rotation.y = t * 0.9;
    if (gear.current) gear.current.rotation.z = t * 1.8;
  });

  return (
    <group ref={group} position={[0, 0, 0]}>
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 0.4, 32]} />
        <meshStandardMaterial
          color="#00eaff"
          emissive="#00eaff"
          emissiveIntensity={0.6}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>

      <mesh ref={gear} position={[0, -0.15, 0]} rotation={[0, 0, 0]}>
        <torusGeometry args={[0.5, 0.12, 16, 100]} />
        <meshStandardMaterial
          color="#9fbadf"
          metalness={0.95}
          roughness={0.2}
          emissive="#00eaff"
          emissiveIntensity={0.1}
        />
      </mesh>
    </group>
  );
}

export default function Loader({
  text = "AutoFix is repairing your code...",
  status = "loading",
}: {
  text?: string;
  status?: "loading" | "success";
}) {
  return (
    <div className="w-full flex flex-col items-center justify-center gap-4 py-8">
      <div className="w-28 h-28">
        <Canvas camera={{ position: [0, 0, 3], fov: 50 }}>
          <color attach="background" args={["#05060A"]} />
          <ambientLight intensity={0.45} />
          <directionalLight position={[5, 5, 5]} intensity={0.8} />
          <LoaderScene />
        </Canvas>
      </div>

      <p className="text-autofix-silver">
        {status === "loading" ? text : "Fix complete — review and copy."}
      </p>
    </div>
  );
}
