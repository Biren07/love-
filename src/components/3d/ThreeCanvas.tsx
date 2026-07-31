"use client";

import { Canvas } from "@react-three/fiber";
import { StarfieldParticles } from "./StarfieldParticles";
import { GlowingHeart3D } from "./GlowingHeart3D";

interface ThreeCanvasProps {
  showHeart?: boolean;
}

export function ThreeCanvas({ showHeart = true }: ThreeCanvasProps) {
  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#FF4D6D" />
        <StarfieldParticles />
        {showHeart && <GlowingHeart3D />}
      </Canvas>
    </div>
  );
}
