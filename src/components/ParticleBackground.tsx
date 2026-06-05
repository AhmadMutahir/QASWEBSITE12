"use client";

import { useRef, useMemo, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function generateParticles(count: number) {
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 20;

    const isBlue = Math.random() > 0.5;
    colors[i * 3] = isBlue ? 0 : 0;
    colors[i * 3 + 1] = isBlue ? 0.83 : 1;
    colors[i * 3 + 2] = isBlue ? 1 : 0.53;
  }

  return { positions, colors };
}

function Particles({ count = 200 }: { count?: number }) {
  const mesh = useRef<THREE.Points>(null);
  const [particles] = useState(() => generateParticles(count));
  const timeRef = useRef(0);

  useFrame((_state, delta) => {
    if (!mesh.current) return;
    timeRef.current += delta;
    mesh.current.rotation.x = timeRef.current * 0.02;
    mesh.current.rotation.y = timeRef.current * 0.03;
  });

  const positionAttr = useMemo(
    () => new THREE.BufferAttribute(particles.positions, 3),
    [particles.positions]
  );
  const colorAttr = useMemo(
    () => new THREE.BufferAttribute(particles.colors, 3),
    [particles.colors]
  );

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <primitive attach="attributes-position" object={positionAttr} />
        <primitive attach="attributes-color" object={colorAttr} />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        vertexColors
        transparent
        opacity={0.6}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

function DNAHelix() {
  const groupRef = useRef<THREE.Group>(null);
  const points = useMemo(() => {
    const pts: { pos: [number, number, number]; color: string }[] = [];
    for (let i = 0; i < 80; i++) {
      const t = i * 0.15;
      const y = (i - 40) * 0.12;
      pts.push({
        pos: [Math.cos(t) * 1.5, y, Math.sin(t) * 1.5],
        color: "#00d4ff",
      });
      pts.push({
        pos: [Math.cos(t + Math.PI) * 1.5, y, Math.sin(t + Math.PI) * 1.5],
        color: "#00ff88",
      });
    }
    return pts;
  }, []);

  const timeRef = useRef(0);

  useFrame((_state, delta) => {
    if (groupRef.current) {
      timeRef.current += delta;
      groupRef.current.rotation.y = timeRef.current * 0.3;
    }
  });

  return (
    <group ref={groupRef} position={[4, 0, -3]}>
      {points.map((p, i) => (
        <mesh key={i} position={p.pos}>
          <sphereGeometry args={[0.04, 8, 8]} />
          <meshBasicMaterial color={p.color} transparent opacity={0.8} />
        </mesh>
      ))}
    </group>
  );
}

function FloatingBottle({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [speed] = useState(() => 0.5 + Math.random() * 0.5);
  const [offset] = useState(() => Math.random() * Math.PI * 2);
  const timeRef = useRef(0);

  useFrame((_state, delta) => {
    if (!meshRef.current) return;
    timeRef.current += delta;
    meshRef.current.position.y =
      position[1] + Math.sin(timeRef.current * speed + offset) * 0.5;
    meshRef.current.rotation.y = timeRef.current * 0.5;
    meshRef.current.rotation.z =
      Math.sin(timeRef.current * 0.3 + offset) * 0.1;
  });

  return (
    <mesh ref={meshRef} position={position}>
      <cylinderGeometry args={[0.15, 0.12, 0.6, 16]} />
      <meshStandardMaterial
        color="#00d4ff"
        transparent
        opacity={0.3}
        emissive="#00d4ff"
        emissiveIntensity={0.2}
      />
    </mesh>
  );
}

export default function ParticleBackground() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.3} />
        <pointLight position={[5, 5, 5]} intensity={0.5} color="#00d4ff" />
        <pointLight position={[-5, -5, 5]} intensity={0.3} color="#00ff88" />
        <Particles count={150} />
        <DNAHelix />
        <FloatingBottle position={[-3, 1, -2]} />
        <FloatingBottle position={[-4, -1, -1]} />
        <FloatingBottle position={[3, -0.5, -2]} />
      </Canvas>
    </div>
  );
}
