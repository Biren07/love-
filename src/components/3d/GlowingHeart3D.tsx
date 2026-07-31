"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function GlowingHeart3D() {
  const meshRef = useRef<THREE.Points>(null!);
  const count = 1200;

  // Parametric Heart 3D formula:
  // x = 16 * sin^3(t)
  // y = 13 * cos(t) - 5 * cos(2t) - 2 * cos(3t) - cos(4t)
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  const primaryColor = new THREE.Color("#FF4D6D");
  const secondaryColor = new THREE.Color("#FF8FA3");

  for (let i = 0; i < count; i++) {
    const t = Math.random() * Math.PI * 2;
    const u = (Math.random() - 0.5) * Math.PI;

    // Heart shape math
    const scale = 0.08;
    const x = 16 * Math.pow(Math.sin(t), 3) * scale;
    const y =
      (13 * Math.cos(t) -
        5 * Math.cos(2 * t) -
        2 * Math.cos(3 * t) -
        Math.cos(4 * t)) *
      scale;
    const z = Math.sin(u) * 0.4;

    positions[i * 3] = x + (Math.random() - 0.5) * 0.05;
    positions[i * 3 + 1] = y + (Math.random() - 0.5) * 0.05;
    positions[i * 3 + 2] = z + (Math.random() - 0.5) * 0.05;

    const mixRatio = Math.random();
    const c = primaryColor.clone().lerp(secondaryColor, mixRatio);
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;
  }

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(t * 0.5) * 0.3;
      meshRef.current.rotation.z = Math.cos(t * 0.3) * 0.1;

      // Heartbeat pulse scale
      const pulse = 1 + Math.sin(t * 3.5) * 0.06;
      meshRef.current.scale.set(pulse, pulse, pulse);
    }
  });

  return (
    <group position={[0, 0, 0]}>
      <points ref={meshRef}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.06}
          vertexColors
          transparent
          opacity={0.9}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}
