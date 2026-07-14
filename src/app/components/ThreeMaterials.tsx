"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";

function MaterialSculpture({ materialType }: { materialType: string }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const shellRef = useRef<THREE.Mesh>(null);

  // Auto rotation
  useFrame((state, delta) => {
    if (meshRef.current) meshRef.current.rotation.y += delta * 0.15;
    if (shellRef.current) shellRef.current.rotation.y += delta * 0.15;
  });

  // Create material attributes dynamically
  let mainMat: THREE.Material;

  switch (materialType) {
    case "walnut":
      mainMat = new THREE.MeshStandardMaterial({
        color: "#3a2d1f",
        roughness: 0.7,
        metalness: 0.05,
      });
      break;
    case "oak":
      mainMat = new THREE.MeshStandardMaterial({
        color: "#c4a482",
        roughness: 0.6,
        metalness: 0.05,
      });
      break;
    case "ash":
      mainMat = new THREE.MeshStandardMaterial({
        color: "#dcd2c4",
        roughness: 0.65,
        metalness: 0.05,
      });
      break;
    case "marble":
      mainMat = new THREE.MeshPhysicalMaterial({
        color: "#f5f4f0",
        roughness: 0.08,
        metalness: 0.1,
        clearcoat: 1.0,
        clearcoatRoughness: 0.1,
      });
      break;
    case "leather":
      mainMat = new THREE.MeshStandardMaterial({
        color: "#6e473b",
        roughness: 0.8,
        metalness: 0.15,
      });
      break;
    case "velvet":
      mainMat = new THREE.MeshStandardMaterial({
        color: "#4e1a2f", // Deep luxury burgundy
        roughness: 0.95,
        metalness: 0.0,
      });
      break;
    default:
      mainMat = new THREE.MeshStandardMaterial({
        color: "#eae5dc",
        roughness: 0.8,
      });
  }

  // Under frame material (always brushed brass)
  const brassMat = new THREE.MeshStandardMaterial({
    color: "#B68D5A",
    metalness: 0.85,
    roughness: 0.3,
  });

  return (
    <group position={[0, -0.2, 0]}>
      {/* 3D Curved Designer Shell Chair representing materials */}
      <mesh ref={shellRef} castShadow receiveShadow>
        <torusGeometry args={[0.7, 0.28, 16, 48, Math.PI]} />
        <primitive object={mainMat} attach="material" />
      </mesh>
      
      {/* Seat cushion sphere */}
      <mesh ref={meshRef} position={[0, -0.1, 0]} castShadow receiveShadow>
        <sphereGeometry args={[0.55, 32, 32]} />
        <primitive object={mainMat} attach="material" />
      </mesh>

      {/* Modernist brass wire base */}
      <mesh position={[0, -0.6, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.45, 0.45, 0.03, 24]} />
        <primitive object={brassMat} attach="material" />
      </mesh>
      <mesh position={[-0.2, -0.4, 0.2]} rotation={[0.2, 0, -0.1]} castShadow receiveShadow>
        <cylinderGeometry args={[0.02, 0.02, 0.4, 8]} />
        <primitive object={brassMat} attach="material" />
      </mesh>
      <mesh position={[0.2, -0.4, 0.2]} rotation={[0.2, 0, 0.1]} castShadow receiveShadow>
        <cylinderGeometry args={[0.02, 0.02, 0.4, 8]} />
        <primitive object={brassMat} attach="material" />
      </mesh>
      <mesh position={[-0.2, -0.4, -0.2]} rotation={[-0.2, 0, -0.1]} castShadow receiveShadow>
        <cylinderGeometry args={[0.02, 0.02, 0.4, 8]} />
        <primitive object={brassMat} attach="material" />
      </mesh>
      <mesh position={[0.2, -0.4, -0.2]} rotation={[-0.2, 0, 0.1]} castShadow receiveShadow>
        <cylinderGeometry args={[0.02, 0.02, 0.4, 8]} />
        <primitive object={brassMat} attach="material" />
      </mesh>
    </group>
  );
}

export default function ThreeMaterials({ material = "walnut" }: { material: string }) {
  return (
    <div className="w-full h-[320px] md:h-[420px] relative">
      <Canvas
        shadows
        camera={{ position: [0, 0.8, 2.4], fov: 40 }}
        gl={{ antialias: true }}
      >
        <ambientLight intensity={1.5} />
        <spotLight
          position={[3, 4, 3]}
          angle={0.25}
          penumbra={1}
          intensity={2}
          castShadow
        />
        <directionalLight position={[-3, 1, -1]} intensity={0.5} />
        
        <MaterialSculpture materialType={material} />
        
        <OrbitControls 
          enableZoom={false} 
          enablePan={false}
          maxPolarAngle={Math.PI / 2}
        />
      </Canvas>
    </div>
  );
}
