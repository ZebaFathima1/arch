"use client";

import React, { useRef, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import DiffOverlay from "./DiffOverlay";

function Shield({
  mouse,
}: {
  mouse: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const ref = useRef<any>(null);
  const lightRef = useRef<any>(null);

  useFrame((state, delta) => {
    if (ref.current) {
      // slow, calm rotation and breathing
      ref.current.rotation.y += delta * 0.03;
      ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.05) * 0.02;
      ref.current.rotation.z = Math.cos(state.clock.elapsedTime * 0.03) * 0.01;
      const t = state.clock.elapsedTime;
      // subtle scale breathing
      const s = 1 + Math.sin(t * 0.2) * 0.01;
      ref.current.scale.set(s, s, s);
    }
    if (lightRef.current) {
      // soft pulsing lights
      lightRef.current.intensity =
        0.6 + Math.sin(state.clock.elapsedTime * 0.8) * 0.1;
    }
  });

  // create a simple low-poly shield lathe
  const geometry = React.useMemo(() => {
    const points: any[] = [];
    for (let i = 0; i < 8; i++) {
      const theta = (i / 7) * Math.PI;
      const r = 0.6 + Math.sin(theta) * 0.2;
      const y = Math.cos(theta) * 1.4 - 0.2;
      points.push([r, y]);
    }
    const vecs = points.map((p: any) => new THREE.Vector2(p[0], p[1]));
    return new THREE.LatheGeometry(vecs, 32);
  }, []);

  const material = React.useMemo(() => {
    const mat = new THREE.MeshPhysicalMaterial({
      color: "#062a36",
      roughness: 0.15,
      metalness: 0.2,
      transmission: 0.72,
      clearcoat: 0.22,
      reflectivity: 0.5,
    });
    return mat;
  }, []);

  return (
    <group ref={ref} rotation={[0.2, 0, 0]} position={[0, -0.2, 0]}>
      <mesh geometry={geometry} material={material} castShadow receiveShadow />
      <pointLight
        ref={lightRef}
        position={[2, 2, 4]}
        color={"#7fefff"}
        intensity={0.6}
      />
    </group>
  );
}

function Scene() {
  const mouse = useRef({ x: 0, y: 0 });
  const groupRef = useRef<any>(null);
  const { camera } = useThree();

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      mouse.current.x = nx;
      mouse.current.y = ny;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useFrame((state, delta) => {
    if (groupRef.current) {
      // parallax: very small camera/group rotation based on mouse
      const rx = mouse.current.y * 0.05;
      const ry = mouse.current.x * 0.05;
      groupRef.current.rotation.x += (rx - groupRef.current.rotation.x) * 0.05;
      groupRef.current.rotation.y += (ry - groupRef.current.rotation.y) * 0.05;
    }
    // subtle camera dolly for depth
    camera.position.z += (6.5 - camera.position.z) * 0.01;
  });

  return (
    <group ref={groupRef}>
      <ambientLight intensity={0.35} />
      <directionalLight position={[-10, 10, 5]} intensity={0.4} />
      <Shield mouse={mouse} />
    </group>
  );
}

export default function GlobalBackground() {
  return (
    <div className="background-canvas" aria-hidden>
      <Canvas
        camera={{ position: [0, 0, 8], fov: 35 }}
        gl={{ antialias: true }}
      >
        <color attach="background" args={["#05060A"]} />
        <React.Suspense fallback={null}>
          <Scene />
        </React.Suspense>
      </Canvas>
      <DiffOverlay />
      <div className="bg-vignette" aria-hidden />
      <style jsx>{`
        .background-canvas {
          position: fixed;
          inset: 0;
          width: 100vw;
          height: 100vh;
          z-index: 0;
          pointer-events: none;
        }
        .bg-vignette {
          position: fixed;
          inset: 0;
          z-index: 0;
          pointer-events: none;
          background: radial-gradient(
            60% 60% at 50% 40%,
            rgba(8, 12, 15, 0) 0%,
            rgba(8, 12, 15, 0.12) 60%,
            rgba(2, 6, 8, 0.6) 100%
          );
          mix-blend-mode: multiply;
        }
      `}</style>
    </div>
  );
}
