"use client";

import React, { useRef, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function VisualizerScene({ state }: { state: "idle" | "processing" | "done" }) {
  const group = useRef<THREE.Group | null>(null);
  const planes = useRef<any[]>([]);

  useFrame((s, dt) => {
    const t = s.clock.elapsedTime;
    if (group.current) group.current.rotation.y = Math.sin(t / 4) * 0.04;
    planes.current.forEach((p: any, i: number) => {
      if (!p) return;
      p.rotation.x = Math.sin(t + i) * 0.06;
      p.position.y += Math.sin(t * (0.6 + i * 0.04)) * 0.0004;
      // processing effect
      if (state === "processing") {
        p.material.emissiveIntensity = 0.8 + Math.sin(t * 6 + i) * 0.2;
      } else if (state === "done") {
        p.material.emissiveIntensity = 0.25;
      } else {
        p.material.emissiveIntensity = 0.12;
      }
    });
  });

  return (
    <group ref={group}>
      {Array.from({ length: 3 }).map((_, i) => (
        <mesh
          key={i}
          ref={(el) => (planes.current[i] = el)}
          position={[0, (i - 1) * 0.18, -0.2 + i * 0.02]}
        >
          <planeGeometry args={[2.2, 0.9, 16, 1]} />
          <meshStandardMaterial
            color="#071019"
            emissive="#00dfff"
            emissiveIntensity={0.12}
            metalness={0.6}
            roughness={0.4}
          />
        </mesh>
      ))}
    </group>
  );
}

export default function AutoFixVisualizer({
  state = "idle",
}: {
  state?: "idle" | "processing" | "done";
}) {
  const [internal, setInternal] = useState<"idle" | "processing" | "done">(
    state,
  );

  useEffect(() => setInternal(state), [state]);

  useEffect(() => {
    // If parent doesn't provide a prop, listen to window events
    let listening = false;
    if (!state) {
      listening = true;
      const onProc = () => setInternal("processing");
      const onDone = () => setInternal("done");
      const onIdle = () => setInternal("idle");
      window.addEventListener("afx-processing", onProc as EventListener);
      window.addEventListener("afx-done", onDone as EventListener);
      // reset to idle if no events for some time
      let t: any = null;
      const watch = () => {
        window.addEventListener("afx-processing", () => {
          clearTimeout(t);
          t = setTimeout(() => setInternal("idle"), 12000);
        });
      };
      watch();
      return () => {
        window.removeEventListener("afx-processing", onProc as EventListener);
        window.removeEventListener("afx-done", onDone as EventListener);
        clearTimeout(t);
        listening = false;
      };
    }
    return;
  }, [state]);

  return (
    <div className="w-full h-64 rounded-md overflow-hidden">
      <Canvas camera={{ position: [0, 0, 3.2], fov: 50 }}>
        <ambientLight intensity={0.45} />
        <directionalLight position={[5, 5, 5]} intensity={0.8} />
        <VisualizerScene state={internal} />
      </Canvas>
    </div>
  );
}
