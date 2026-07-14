"use client";

import { useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";

function ShowcaseChair({ exploded, materialColor }: { exploded: boolean; materialColor: string }) {
  const groupRef = useRef<THREE.Group>(null);
  
  // Ref tracking coordinates for lerp animations
  const seatPos = useRef(new THREE.Vector3(0, 0, 0));
  const backPos = useRef(new THREE.Vector3(0, 0.4, -0.2));
  const framePos = useRef(new THREE.Vector3(0, -0.25, 0));
  const bracketLPos = useRef(new THREE.Vector3(-0.6, 0.1, -0.1));
  const bracketRPos = useRef(new THREE.Vector3(0.6, 0.1, -0.1));

  useFrame((state, delta) => {
    const t = 0.08; // lerp speed

    // Cushions target positions
    const targetSeatY = exploded ? 0.5 : 0;
    const targetSeatZ = exploded ? 0.4 : 0;
    seatPos.current.y = THREE.MathUtils.lerp(seatPos.current.y, targetSeatY, t);
    seatPos.current.z = THREE.MathUtils.lerp(seatPos.current.z, targetSeatZ, t);

    const targetBackY = exploded ? 1.0 : 0.4;
    const targetBackZ = exploded ? -0.7 : -0.2;
    backPos.current.y = THREE.MathUtils.lerp(backPos.current.y, targetBackY, t);
    backPos.current.z = THREE.MathUtils.lerp(backPos.current.z, targetBackZ, t);

    // Frame target positions
    const targetFrameY = exploded ? -0.65 : -0.25;
    framePos.current.y = THREE.MathUtils.lerp(framePos.current.y, targetFrameY, t);

    // Brackets target positions
    const targetBracketLX = exploded ? -1.0 : -0.6;
    const targetBracketRX = exploded ? 1.0 : 0.6;
    bracketLPos.current.x = THREE.MathUtils.lerp(bracketLPos.current.x, targetBracketLX, t);
    bracketRPos.current.x = THREE.MathUtils.lerp(bracketRPos.current.x, targetBracketRX, t);

    // Apply auto-rotation only if not interacting (subtle rotating effect)
    if (groupRef.current && !exploded) {
      groupRef.current.rotation.y += delta * 0.1;
    }
  });

  // Material setup
  const woodMaterial = new THREE.MeshStandardMaterial({
    color: "#423525",
    roughness: 0.65,
    metalness: 0.05
  });

  const cushionMaterial = new THREE.MeshStandardMaterial({
    color: materialColor || "#EAE5DC",
    roughness: 0.85,
    bumpScale: 0.05
  });

  const metalMaterial = new THREE.MeshStandardMaterial({
    color: "#B68D5A",
    metalness: 0.85,
    roughness: 0.28
  });

  return (
    <group ref={groupRef} position={[0, -0.1, 0]}>
      {/* 1. SEAT CUSHION */}
      <group position={[seatPos.current.x, seatPos.current.y, seatPos.current.z]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.2, 0.18, 1.1]} />
          <primitive object={cushionMaterial} attach="material" />
        </mesh>
      </group>

      {/* 2. BACKREST CUSHION */}
      <group position={[backPos.current.x, backPos.current.y, backPos.current.z]} rotation={[-0.2, 0, 0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.1, 0.9, 0.15]} />
          <primitive object={cushionMaterial} attach="material" />
        </mesh>
      </group>

      {/* 3. WOOD CHASSIS / FRAME */}
      <group position={[framePos.current.x, framePos.current.y, framePos.current.z]}>
        {/* Left Side Loop */}
        <mesh castShadow receiveShadow position={[-0.6, 0.3, 0]}>
          <boxGeometry args={[0.08, 0.8, 1.2]} />
          <primitive object={woodMaterial} attach="material" />
        </mesh>
        {/* Right Side Loop */}
        <mesh castShadow receiveShadow position={[0.6, 0.3, 0]}>
          <boxGeometry args={[0.08, 0.8, 1.2]} />
          <primitive object={woodMaterial} attach="material" />
        </mesh>
        {/* Under Support */}
        <mesh castShadow receiveShadow position={[0, 0.05, 0]}>
          <boxGeometry args={[1.12, 0.06, 0.9]} />
          <primitive object={woodMaterial} attach="material" />
        </mesh>
        {/* Legs - Front Left */}
        <mesh castShadow receiveShadow position={[-0.55, -0.3, 0.4]}>
          <cylinderGeometry args={[0.04, 0.03, 0.6, 8]} />
          <primitive object={woodMaterial} attach="material" />
        </mesh>
        {/* Legs - Front Right */}
        <mesh castShadow receiveShadow position={[0.55, -0.3, 0.4]}>
          <cylinderGeometry args={[0.04, 0.03, 0.6, 8]} />
          <primitive object={woodMaterial} attach="material" />
        </mesh>
        {/* Legs - Back Left */}
        <mesh castShadow receiveShadow position={[-0.55, -0.3, -0.4]} rotation={[0.1, 0, 0]}>
          <cylinderGeometry args={[0.04, 0.025, 0.6, 8]} />
          <primitive object={woodMaterial} attach="material" />
        </mesh>
        {/* Legs - Back Right */}
        <mesh castShadow receiveShadow position={[0.55, -0.3, -0.4]} rotation={[0.1, 0, 0]}>
          <cylinderGeometry args={[0.04, 0.025, 0.6, 8]} />
          <primitive object={woodMaterial} attach="material" />
        </mesh>
      </group>

      {/* 4. METALLIC BRACKETS */}
      {/* Left Bracket */}
      <group position={[bracketLPos.current.x, bracketLPos.current.y, bracketLPos.current.z]}>
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[0.025, 0.025, 0.35, 12]} rotation={[0, 0, Math.PI / 2]} />
          <primitive object={metalMaterial} attach="material" />
        </mesh>
      </group>
      {/* Right Bracket */}
      <group position={[bracketRPos.current.x, bracketRPos.current.y, bracketRPos.current.z]}>
        <mesh castShadow receiveShadow>
          <cylinderGeometry args={[0.025, 0.025, 0.35, 12]} rotation={[0, 0, Math.PI / 2]} />
          <primitive object={metalMaterial} attach="material" />
        </mesh>
      </group>
    </group>
  );
}

export default function ThreeShowcase({ 
  exploded = false, 
  materialColor = "#EAE5DC", 
  lightIntensity = 2.0 
}: { 
  exploded?: boolean; 
  materialColor?: string; 
  lightIntensity?: number; 
}) {
  return (
    <div className="w-full h-[400px] md:h-[550px] relative">
      <Canvas
        shadows
        camera={{ position: [0, 1.2, 3.2], fov: 40 }}
        gl={{ antialias: true }}
      >
        <ambientLight intensity={lightIntensity * 0.4} />
        
        {/* Studio Spotlight */}
        <spotLight
          position={[4, 5, 3]}
          angle={0.3}
          penumbra={1}
          intensity={lightIntensity * 1.5}
          castShadow
          shadow-mapSize={1024}
        />
        
        {/* Soft fill light */}
        <directionalLight 
          position={[-3, 2, -2]} 
          intensity={lightIntensity * 0.5} 
        />
        
        <ShowcaseChair exploded={exploded} materialColor={materialColor} />
        
        {/* Grid helper for architectural rendering style */}
        <gridHelper 
          args={[10, 10, "#B68D5A", "rgba(0,0,0,0.05)"]} 
          position={[0, -0.7, 0]} 
        />
        
        {/* OrbitControls with boundary settings to prevent flipping */}
        <OrbitControls 
          enableZoom={true} 
          enablePan={false}
          maxPolarAngle={Math.PI / 2 - 0.05} // don't go below floor
          minDistance={1.8}
          maxDistance={6.0}
        />
      </Canvas>
      
      {/* 3D Indicator */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.2em] text-[#B68D5A] bg-[#F2EEE8]/80 backdrop-blur px-4 py-1.5 rounded-full pointer-events-none select-none">
        Drag to Orbit | Scroll to Zoom
      </div>
    </div>
  );
}
