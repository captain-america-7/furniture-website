"use client";

import { useRef, useEffect, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

export default function ThreeLogoInner() {
  const meshRef = useRef<THREE.Group>(null);
  const { viewport } = useThree();
  const [scrollProgress, setScrollProgress] = useState(0);
  const mouse = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollHeight <= 0) return;
      
      // Complete transition over the height of the hero section (approx 100vh)
      const progress = window.scrollY / window.innerHeight;
      setScrollProgress(Math.min(Math.max(progress, 0), 1));
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  useFrame((state, delta) => {
    if (!meshRef.current) return;

    // Slow auto-rotation that slows down when snapped in navbar
    meshRef.current.rotation.y += delta * 0.25 * (1 - scrollProgress * 0.7);
    meshRef.current.rotation.x += delta * 0.1 * (1 - scrollProgress * 0.7);

    // Mouse interactive tilt (subtle)
    meshRef.current.rotation.x += (mouse.current.y * 0.1 - meshRef.current.rotation.x) * 0.05;
    meshRef.current.rotation.y += (mouse.current.x * 0.1 - meshRef.current.rotation.y) * 0.05;

    // Calculate viewport boundaries dynamically
    const isMobile = viewport.width < 7;
    const paddingX = isMobile ? 0.75 : 1.25;
    const paddingY = isMobile ? 0.5 : 0.65;
    
    const targetX = -viewport.width / 2 + paddingX;
    const targetY = viewport.height / 2 - paddingY;
    const targetZ = 0;

    // Position interpolation
    const currentX = THREE.MathUtils.lerp(0, targetX, scrollProgress);
    const currentY = THREE.MathUtils.lerp(0, targetY, scrollProgress);
    const currentZ = THREE.MathUtils.lerp(0, targetZ, scrollProgress);

    meshRef.current.position.set(currentX, currentY, currentZ);

    // Scale interpolation: large in hero center, small in navbar
    const initialScale = isMobile ? 1.0 : 1.5;
    const targetScale = isMobile ? 0.32 : 0.38;
    const currentScale = THREE.MathUtils.lerp(initialScale, targetScale, scrollProgress);
    meshRef.current.scale.set(currentScale, currentScale, currentScale);
  });

  return (
    <group ref={meshRef}>
      {/* Outer Walnut wood ring */}
      <mesh castShadow receiveShadow>
        <torusGeometry args={[1, 0.22, 16, 48]} />
        <meshStandardMaterial 
          color="#423525" 
          roughness={0.65} 
          metalness={0.08}
        />
      </mesh>
      
      {/* Inner Brushed Brass solid disk */}
      <mesh castShadow receiveShadow rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.55, 0.55, 0.12, 24]} />
        <meshStandardMaterial 
          color="#B68D5A" 
          roughness={0.28} 
          metalness={0.85}
        />
      </mesh>

      {/* Axis spindle */}
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[0.06, 0.06, 2.2, 12]} />
        <meshStandardMaterial 
          color="#222222"
          roughness={0.5}
        />
      </mesh>
    </group>
  );
}
