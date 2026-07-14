"use client";

import { Canvas } from "@react-three/fiber";
import ThreeLogoInner from "./ThreeLogoInner";

export default function ThreeLogo() {
  return (
    <div className="fixed inset-0 w-screen h-screen pointer-events-none z-[100]">
      <Canvas
        shadows
        camera={{ position: [0, 0, 4.5], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={1.5} />
        <directionalLight 
          position={[5, 5, 5]} 
          intensity={2.2} 
          castShadow 
          shadow-mapSize-width={1024} 
          shadow-mapSize-height={1024}
        />
        <pointLight position={[-5, -5, -5]} intensity={0.6} />
        <ThreeLogoInner />
      </Canvas>
    </div>
  );
}
