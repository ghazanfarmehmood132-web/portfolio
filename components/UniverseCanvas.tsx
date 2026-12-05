"use client";

import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import type { ThreeEvent } from "@react-three/fiber";
import { PLANETS } from "@/lib/data";
import type * as THREE from "three";

function Planet({
  radius,
  color,
  label,
  speed,
  onHover,
  onSelect,
  active,
}: {
  radius: number;
  color: string;
  label: string;
  speed: number;
  onHover: (label: string | null) => void;
  onSelect: () => void;
  active: boolean;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state, delta) => {
    if (groupRef.current) groupRef.current.rotation.y += delta * speed;
    if (meshRef.current) {
      const target = hovered || active ? 1.35 : 1;
      const s = meshRef.current.scale.x + (target - meshRef.current.scale.x) * 0.12;
      meshRef.current.scale.setScalar(s);
      meshRef.current.rotation.y += delta * 0.4;
    }
    void state;
  });

  function click(e: ThreeEvent<MouseEvent>) {
    e.stopPropagation();
    onSelect();
  }

  return (
    <group ref={groupRef}>
      {/* orbit ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[radius - 0.015, radius + 0.015, 96]} />
        <meshBasicMaterial color={color} transparent opacity={0.28} side={2} />
      </mesh>
      <mesh
        ref={meshRef}
        position={[radius, 0, 0]}
        onClick={click}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          onHover(label);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setHovered(false);
          onHover(null);
          document.body.style.cursor = "auto";
        }}
      >
        <sphereGeometry args={[0.32, 32, 32]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={hovered || active ? 1.4 : 0.55}
          roughness={0.25}
          metalness={0.6}
        />
      </mesh>
    </group>
  );
}

function Scene({
  onHover,
  onSelect,
  activeId,
}: {
  onHover: (label: string | null) => void;
  onSelect: (id: string) => void;
  activeId: string | null;
}) {
  const rigRef = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (rigRef.current) {
      rigRef.current.rotation.x = 0.42 + Math.sin(state.clock.elapsedTime * 0.12) * 0.05;
      rigRef.current.rotation.y = state.clock.elapsedTime * 0.03;
    }
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[0, 0, 0]} intensity={60} color="#d4af37" distance={30} />
      <pointLight position={[6, 4, 4]} intensity={20} color="#3478f6" distance={30} />
      <Stars radius={60} depth={35} count={2200} factor={3} saturation={0} fade speed={0.6} />
      <group ref={rigRef}>
        {/* the sun — Ghazanfar Dev core */}
        <mesh>
          <sphereGeometry args={[0.85, 48, 48]} />
          <meshBasicMaterial color="#e8c96a" />
        </mesh>
        <mesh scale={1.25}>
          <sphereGeometry args={[0.85, 32, 32]} />
          <meshBasicMaterial color="#d4af37" transparent opacity={0.18} />
        </mesh>
        {PLANETS.map((p, i) => (
          <Planet
            key={p.id}
            radius={2.1 + i * 0.95}
            color={p.color}
            label={p.label}
            speed={0.14 + i * 0.03}
            onHover={onHover}
            onSelect={() => onSelect(p.id)}
            active={activeId === p.id}
          />
        ))}
      </group>
    </>
  );
}

export default function UniverseCanvas({
  onHover,
  onSelect,
  activeId,
}: {
  onHover: (label: string | null) => void;
  onSelect: (id: string) => void;
  activeId: string | null;
}) {
  return (
    <Canvas
      dpr={[1, 1.75]}
      camera={{ position: [0, 3.2, 9.5], fov: 48 }}
      gl={{ antialias: true, alpha: true }}
      aria-hidden
    >
      <Scene onHover={onHover} onSelect={onSelect} activeId={activeId} />
    </Canvas>
  );
}
