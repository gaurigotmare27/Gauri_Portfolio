"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface IridescentSculptureProps {
  reducedMotion: boolean;
}

export function IridescentSculpture({ reducedMotion }: IridescentSculptureProps) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const ringOuterRef = useRef<THREE.Mesh>(null);
  const ringInnerRef = useRef<THREE.Mesh>(null);
  const satARef = useRef<THREE.Mesh>(null);
  const satBRef = useRef<THREE.Mesh>(null);
  const entranceScale = useRef(0.55);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (groupRef.current) {
      if (!reducedMotion) {
        entranceScale.current = THREE.MathUtils.lerp(
          entranceScale.current,
          1,
          Math.min(delta * 2.2, 0.08)
        );
        groupRef.current.scale.setScalar(entranceScale.current);

        // Smooth mouse-responsive parallax tilt
        const targetX = state.pointer.y * 0.28;
        const targetY = state.pointer.x * 0.36;
        groupRef.current.rotation.x = THREE.MathUtils.lerp(
          groupRef.current.rotation.x,
          targetX,
          0.05
        );
        groupRef.current.rotation.y = THREE.MathUtils.lerp(
          groupRef.current.rotation.y,
          targetY + t * 0.14,
          0.05
        );
        groupRef.current.position.y = Math.sin(t * 0.7) * 0.08;
      } else {
        groupRef.current.scale.setScalar(1);
      }
    }

    if (coreRef.current && !reducedMotion) {
      coreRef.current.rotation.z = t * 0.09;
    }

    if (ringOuterRef.current && !reducedMotion) {
      ringOuterRef.current.rotation.z = -t * 0.16;
      ringOuterRef.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.4) * 0.12;
    }

    if (ringInnerRef.current && !reducedMotion) {
      ringInnerRef.current.rotation.y = t * 0.22;
      ringInnerRef.current.rotation.x = -Math.PI / 4 + Math.cos(t * 0.35) * 0.1;
    }

    if (satARef.current && !reducedMotion) {
      satARef.current.position.x = Math.cos(t * 0.55) * 2.35;
      satARef.current.position.y = Math.sin(t * 0.75) * 0.95;
      satARef.current.position.z = Math.sin(t * 0.55) * 1.4;
      satARef.current.rotation.x += delta * 0.4;
      satARef.current.rotation.y += delta * 0.5;
    }

    if (satBRef.current && !reducedMotion) {
      satBRef.current.position.x = Math.cos(t * 0.45 + Math.PI) * 2.1;
      satBRef.current.position.y = Math.cos(t * 0.65) * 1.15;
      satBRef.current.position.z = Math.sin(t * 0.45 + Math.PI) * 1.3;
      satBRef.current.rotation.z += delta * 0.35;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central Iridescent Glossy Twisted Sculpture */}
      <mesh ref={coreRef} castShadow receiveShadow>
        <torusKnotGeometry args={[1.18, 0.36, 240, 48, 2, 3]} />
        <meshPhysicalMaterial
          color="#0b1b4a"
          roughness={0.08}
          metalness={0.22}
          clearcoat={1}
          clearcoatRoughness={0.05}
          iridescence={1}
          iridescenceIOR={1.65}
          iridescenceThicknessRange={[180, 720]}
          reflectivity={1}
          envMapIntensity={1.85}
        />
      </mesh>

      {/* Inner Luminous Core Shell */}
      <mesh>
        <icosahedronGeometry args={[0.52, 2]} />
        <meshPhysicalMaterial
          color="#172b6c"
          roughness={0.14}
          metalness={0.3}
          clearcoat={1}
          iridescence={1}
          iridescenceIOR={1.45}
          iridescenceThicknessRange={[220, 620]}
          envMapIntensity={1.6}
        />
      </mesh>

      {/* Outer Gold Architectural Orbital Ring */}
      <mesh ref={ringOuterRef} rotation={[Math.PI / 3, 0.25, 0]}>
        <torusGeometry args={[2.18, 0.012, 24, 160]} />
        <meshStandardMaterial
          color="#d4af37"
          metalness={0.85}
          roughness={0.22}
        />
      </mesh>

      {/* Inner Cyan Iridescent Ring */}
      <mesh ref={ringInnerRef} rotation={[-Math.PI / 4, -0.35, 0]}>
        <torusGeometry args={[1.82, 0.014, 24, 140]} />
        <meshPhysicalMaterial
          color="#22d3ee"
          metalness={0.65}
          roughness={0.15}
          clearcoat={1}
          iridescence={0.8}
        />
      </mesh>

      {/* Floating Geometric Satellites */}
      <mesh ref={satARef} position={[2.2, 0.6, 0.4]}>
        <octahedronGeometry args={[0.16, 0]} />
        <meshPhysicalMaterial
          color="#e84393"
          roughness={0.1}
          metalness={0.2}
          clearcoat={1}
          iridescence={1}
          iridescenceIOR={1.55}
        />
      </mesh>

      <mesh ref={satBRef} position={[-2.0, -0.7, 0.5]}>
        <octahedronGeometry args={[0.12, 0]} />
        <meshPhysicalMaterial
          color="#ff8c42"
          roughness={0.12}
          metalness={0.35}
          clearcoat={1}
          iridescence={0.9}
        />
      </mesh>
    </group>
  );
}
