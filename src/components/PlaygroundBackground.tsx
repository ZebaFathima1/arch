"use client"

import React, { useRef, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function WaveLines() {
  const group = useRef<any>(null);
  const lines: THREE.Line[] = [];

  useEffect(() => {
    // nothing
  }, []);

  useFrame((state) => {
    const t = state.clock.elapsedTime * 0.6;
    if (group.current) {
      group.current.children.forEach((child: any, idx: number) => {
        const g = child.geometry;
        const pos = g.attributes.position.array;
        for (let i = 0; i < pos.length; i += 3) {
          const x = pos[i];
          const z = (i / 3) % 200;
          pos[i + 1] = Math.sin((x + t * (0.6 + idx * 0.12)) * 0.8) * 0.6 * (1 + idx * 0.08);
        }
        g.attributes.position.needsUpdate = true;
      });
    }
  });

  return (
    <group ref={group} rotation={[Math.PI * 0.5, 0, 0]} position={[0, -1.5, 0]}>
      {[...Array(6)].map((_, i) => {
        const points = [] as THREE.Vector3[];
        for (let x = -10; x <= 10; x += 0.1) {
          points.push(new THREE.Vector3(x, Math.sin(x * 0.5 + i) * 0.2, (i - 3) * 0.6));
        }
        const geometry = new THREE.BufferGeometry().setFromPoints(points);
        return (
          <line key={i}>
            <primitive object={geometry as any} attach="geometry" />
            <lineBasicMaterial attach="material" color={new THREE.Color(`hsl(${190 + i * 6},100%,60%)`)} linewidth={1} transparent opacity={0.14} />
          </line>
        );
      })}
    </group>
  );
}

export default function PlaygroundBackground() {
  return (
    <div className="playground-bg" aria-hidden>
      <Canvas camera={{ position: [0, 2, 10], fov: 50 }} gl={{ antialias: true }}>
        <color attach="background" args={["#03060a"]} />
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={0.6} color={0x00eaff} />
        <React.Suspense fallback={null}>
          <WaveLines />
        </React.Suspense>
      </Canvas>
      <style jsx>{`
        .playground-bg { position: absolute; inset: 0; z-index: 0; pointer-events: none; }
      `}</style>
    </div>
  );
}
