"use client";

import React, { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function NetworkMesh() {
  const groupRef = useRef<THREE.Group>(null);
  const pulse1Ref = useRef<THREE.Mesh>(null);
  const pulse2Ref = useRef<THREE.Mesh>(null);
  const pulse3Ref = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  // Three key nodes: College Mess, Transit Relay, Community NGO Hub
  const canteenPos = useMemo(() => new THREE.Vector3(-1.95, 0.45, 0.3), []);
  const relayPos = useMemo(() => new THREE.Vector3(0.05, 1.05, -0.55), []);
  const hubPos = useMemo(() => new THREE.Vector3(1.95, -0.35, 0.35), []);

  const routeA = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        canteenPos,
        new THREE.Vector3(-0.95, 1.15, 0.1),
        relayPos,
        new THREE.Vector3(1.05, 0.55, -0.1),
        hubPos,
      ]),
    [canteenPos, relayPos, hubPos]
  );

  const routeB = useMemo(
    () =>
      new THREE.CatmullRomCurve3([
        hubPos,
        new THREE.Vector3(0.6, -1.05, 0.75),
        new THREE.Vector3(-0.85, -0.85, 0.65),
        canteenPos,
      ]),
    [canteenPos, hubPos]
  );

  const tubeGeomA = useMemo(
    () => new THREE.TubeGeometry(routeA, 64, 0.025, 8, false),
    [routeA]
  );
  const tubeGeomB = useMemo(
    () => new THREE.TubeGeometry(routeB, 56, 0.018, 8, false),
    [routeB]
  );

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.25) * 0.14;
      groupRef.current.rotation.x = Math.cos(t * 0.2) * 0.05;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.22;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.16;
    }
    if (pulse1Ref.current) {
      const p = routeA.getPointAt((t * 0.18) % 1);
      pulse1Ref.current.position.copy(p);
    }
    if (pulse2Ref.current) {
      const p = routeA.getPointAt(((t * 0.18) + 0.5) % 1);
      pulse2Ref.current.position.copy(p);
    }
    if (pulse3Ref.current) {
      const p = routeB.getPointAt((t * 0.13) % 1);
      pulse3Ref.current.position.copy(p);
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.05, 0]}>
      {/* Subtle tilted orbital halo rings */}
      <mesh ref={ring1Ref} rotation={[1.18, 0.25, 0]}>
        <torusGeometry args={[2.35, 0.014, 12, 96]} />
        <meshStandardMaterial
          color="#EA580C"
          transparent
          opacity={0.28}
          roughness={0.4}
        />
      </mesh>
      <mesh ref={ring2Ref} rotation={[0.92, -0.35, 0.4]}>
        <torusGeometry args={[1.75, 0.011, 12, 84]} />
        <meshStandardMaterial
          color="#C2410C"
          transparent
          opacity={0.22}
          roughness={0.5}
        />
      </mesh>

      {/* Curved delivery route tubes */}
      <mesh geometry={tubeGeomA}>
        <meshStandardMaterial
          color="#F97316"
          transparent
          opacity={0.55}
          roughness={0.35}
        />
      </mesh>
      <mesh geometry={tubeGeomB}>
        <meshStandardMaterial
          color="#D97706"
          transparent
          opacity={0.32}
          roughness={0.45}
        />
      </mesh>

      {/* Node 1: College Mess / Canteen (Warm Terracotta) */}
      <group position={canteenPos}>
        <mesh>
          <icosahedronGeometry args={[0.38, 1]} />
          <meshStandardMaterial
            color="#C2410C"
            roughness={0.35}
            metalness={0.1}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2.4, 0.2, 0]}>
          <torusGeometry args={[0.56, 0.02, 10, 48]} />
          <meshStandardMaterial color="#FB923C" transparent opacity={0.7} />
        </mesh>
      </group>

      {/* Node 2: Delivery Transit Relay (Warm Amber-Orange) */}
      <group position={relayPos}>
        <mesh>
          <dodecahedronGeometry args={[0.26, 0]} />
          <meshStandardMaterial
            color="#F97316"
            roughness={0.3}
            metalness={0.12}
          />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.42, 0.016, 10, 42]} />
          <meshStandardMaterial color="#FDBA74" transparent opacity={0.65} />
        </mesh>
      </group>

      {/* Node 3: Community NGO Hub (Terracotta + Emerald ring) */}
      <group position={hubPos}>
        <mesh>
          <icosahedronGeometry args={[0.36, 1]} />
          <meshStandardMaterial
            color="#EA580C"
            roughness={0.32}
            metalness={0.1}
          />
        </mesh>
        <mesh rotation={[1.1, -0.3, 0]}>
          <torusGeometry args={[0.55, 0.022, 10, 48]} />
          <meshStandardMaterial color="#10B981" transparent opacity={0.65} />
        </mesh>
      </group>

      {/* Gliding meal-dispatch orbs along the orbital routes */}
      <mesh ref={pulse1Ref}>
        <sphereGeometry args={[0.09, 16, 16]} />
        <meshStandardMaterial
          color="#EA580C"
          emissive="#F97316"
          emissiveIntensity={0.65}
        />
      </mesh>
      <mesh ref={pulse2Ref}>
        <sphereGeometry args={[0.075, 16, 16]} />
        <meshStandardMaterial
          color="#10B981"
          emissive="#10B981"
          emissiveIntensity={0.45}
        />
      </mesh>
      <mesh ref={pulse3Ref}>
        <sphereGeometry args={[0.065, 14, 14]} />
        <meshStandardMaterial
          color="#F59E0B"
          emissive="#F59E0B"
          emissiveIntensity={0.4}
        />
      </mesh>
    </group>
  );
}

export default function OrbitalNetworkScene() {
  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.6, 5.5], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
      style={{ width: "100%", height: "100%" }}
    >
      <ambientLight intensity={0.95} color="#FFF8F1" />
      <directionalLight position={[4, 6, 4]} intensity={1.35} color="#FFFDF9" />
      <pointLight position={[-3, -2, 3]} intensity={0.75} color="#FDBA74" />
      <NetworkMesh />
    </Canvas>
  );
}
