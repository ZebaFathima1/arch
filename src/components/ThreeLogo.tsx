"use client";

import React, { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, MeshWobbleMaterial } from "@react-three/drei";
import * as THREE from "three";

function ShieldMesh({ mouseInfluence = 0.12 }: { mouseInfluence?: number }) {
  const group = useRef<THREE.Group | null>(null);
  const shield = useRef<THREE.Mesh | null>(null);
  const gearRef = useRef<THREE.Mesh | null>(null);

  // particle field
  const pointsRef = useRef<any>(null);
  const { mouse, clock, camera } = useThree();

  const particles = useMemo(() => {
    // reduce particle count to improve visual calmness and performance
    const count = 280;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 3 + Math.random() * 6;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI;
      positions[i * 3 + 0] = Math.cos(theta) * Math.cos(phi) * r;
      positions[i * 3 + 1] = Math.sin(phi) * (Math.random() * 2.2);
      positions[i * 3 + 2] = Math.sin(theta) * Math.cos(phi) * r - 2;
    }
    return positions;
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (group.current) {
      group.current.rotation.y = t * 0.13;
      group.current.rotation.x = Math.sin(t / 6) * 0.08;
    }

    // simple camera parallax using mouse
    const mx = (mouse.x * state.viewport.width) / 10;
    const my = (mouse.y * state.viewport.height) / 10;
    camera.position.x += (mx - camera.position.x) * 0.04;
    camera.position.y += (-my - camera.position.y) * 0.04;
    camera.position.z += (4 - camera.position.z) * 0.02;
    camera.lookAt(0, 0, 0);

    // particle subtle movement
    if (pointsRef.current) {
      const positions = pointsRef.current.geometry.attributes.position.array;
      for (let i = 0; i < positions.length; i += 3) {
        positions[i + 1] = positions[i + 1] + Math.sin(t + i) * 0.0008;
      }
      pointsRef.current.geometry.attributes.position.needsUpdate = true;
      // no custom shader uniforms — particle motion handled via positions
    }
  });

  // listen for cursor events and update a ref used by shader uniforms
  const mouseRef = useRef<THREE.Vector2 | null>(null);
  useMemo(() => (mouseRef.current = new THREE.Vector2(0, 0)), []);
  React.useEffect(() => {
    const onMouse = (e: any) => {
      if (!mouseRef.current) return;
      // receive normalized device coords
      const nx = e.detail?.ndcX ?? 0;
      const ny = e.detail?.ndcY ?? 0;
      mouseRef.current.set(nx, ny);
    };
    window.addEventListener("afx-mouse", onMouse as EventListener);
    return () =>
      window.removeEventListener("afx-mouse", onMouse as EventListener);
  }, []);

  // create shield profile via lathe
  const shieldGeom = useMemo(() => {
    const pts: THREE.Vector2[] = [];
    pts.push(new THREE.Vector2(0, -1.4));
    pts.push(new THREE.Vector2(0.55, -1.3));
    pts.push(new THREE.Vector2(0.9, -0.6));
    pts.push(new THREE.Vector2(1.05, 0));
    pts.push(new THREE.Vector2(0.9, 0.9));
    pts.push(new THREE.Vector2(0.35, 1.35));
    pts.push(new THREE.Vector2(0, 1.55));
    const geom = new THREE.LatheGeometry(pts, 40);
    geom.computeVertexNormals();
    return geom;
  }, []);

  // create shader material for particles imperatively to avoid JSX parsing issues
  React.useEffect(() => {
    // Use a simple PointsMaterial with low opacity and normal blending
    const mat = new THREE.PointsMaterial({
      color: new THREE.Color(0x0aa8b3),
      size: 1.2,
      sizeAttenuation: true,
      transparent: true,
      opacity: 0.36,
      depthTest: true,
      blending: THREE.NormalBlending,
    });

    if (pointsRef.current) {
      // @ts-ignore
      pointsRef.current.material = mat;
    }

    // no special click waves for now — keep background calm and performant
    return () => {
      try {
        if (pointsRef.current) {
          // @ts-ignore
          pointsRef.current.material &&
            pointsRef.current.material.dispose &&
            pointsRef.current.material.dispose();
        }
        mat.dispose();
      } catch (e) {}
    };
  }, []);

  return (
    <group ref={group}>
      {/* shield base */}
      <mesh ref={shield} geometry={shieldGeom} position={[0, -0.05, 0]}>
        <meshStandardMaterial
          color="#07202a"
          metalness={0.7}
          roughness={0.18}
          emissive="#00121a"
          emissiveIntensity={0.06}
        />
      </mesh>

      {/* emissive overlay for simulated bloom */}
      <mesh
        geometry={shieldGeom}
        position={[0, -0.05, 0]}
        scale={[1.02, 1.02, 1.02]}
      >
        <meshBasicMaterial
          color="#0aa9b8"
          blending={THREE.AdditiveBlending}
          transparent
          opacity={0.06}
          depthWrite={false}
        />
      </mesh>

      {/* rotating gear */}
      <mesh
        ref={gearRef}
        position={[0, -0.45, 0]}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <torusGeometry args={[0.65, 0.18, 24, 120]} />
        <meshStandardMaterial
          color="#8fb2c6"
          metalness={0.85}
          roughness={0.28}
          emissive="#06c7d6"
          emissiveIntensity={0.08}
        />
      </mesh>

      {/* circuit-style thin boxes */}
      {Array.from({ length: 8 }).map((_, i) => {
        const a = (i / 8) * Math.PI * 2;
        const r = 1.35;
        const x = Math.cos(a) * r;
        const z = Math.sin(a) * r - 0.2;
        return (
          <mesh
            key={i}
            position={[x * 0.7, (Math.random() - 0.5) * 0.18, z]}
            rotation={[0, a, 0]}
          >
            <boxGeometry args={[0.06, 0.36, 0.02]} />
            <meshStandardMaterial
              color="#0ff7ff"
              emissive="#00eaff"
              emissiveIntensity={0.9}
              metalness={0.4}
              roughness={0.4}
            />
          </mesh>
        );
      })}

      {/* particle field */}
      <points ref={pointsRef} position={[0, -0.1, 0]}>
        <bufferGeometry>
          {/* @ts-ignore - using raw array for bufferAttribute */}
          <bufferAttribute
            attach="attributes-position"
            count={particles.length / 3}
            array={particles}
            itemSize={3}
          />
        </bufferGeometry>
      </points>
    </group>
  );
}

export default function ThreeLogo({ className }: { className?: string }) {
  return (
    <div className={`w-full h-96 sm:h-[520px] ${className || ""}`}>
      <Canvas camera={{ position: [0, 0, 4], fov: 40 }}>
        <color attach="background" args={["#05060A"]} />
        <fog attach="fog" args={["#05060A", 0.02]} />
        <ambientLight intensity={0.22} />
        <directionalLight position={[5, 5, 5]} intensity={0.6} />
        <pointLight position={[-5, -5, -3]} intensity={0.18} />

        <ShieldMesh />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate={false}
        />
      </Canvas>
    </div>
  );
}
