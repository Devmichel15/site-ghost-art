import React, { useRef, useState, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  PerspectiveCamera,
  Float,
  Stars,
  Cylinder,
  Sphere,
} from "@react-three/drei";
import * as THREE from "three";
import gsap from "gsap";

// --- 3D SPRAY CAN COMPONENT ---
function SprayCan() {
  const group = useRef();
  const nozzleRef = useRef();

  // Animate the can
  useFrame((state) => {
    if (group.current) {
      // Gentle floating/rotation handled by <Float> wrapper,
      // but we can add specific "shake" here if needed
      const t = state.clock.getElapsedTime();
      group.current.rotation.z = Math.sin(t * 2) * 0.1; // Slight wobble
    }
  });

  return (
    <group ref={group} dispose={null}>
      {/* CAN BODY */}
      <mesh position={[0, -0.5, 0]}>
        <cylinderGeometry args={[0.6, 0.6, 2.5, 32]} />
        <meshStandardMaterial color="#111111" roughness={0.3} metalness={0.8} />
      </mesh>

      {/* LABEL (Strip) */}
      <mesh position={[0, -0.5, 0]}>
        <cylinderGeometry args={[0.61, 0.61, 1.5, 32]} />
        <meshStandardMaterial color="#FFD400" roughness={0.8} />
      </mesh>

      {/* CAN TOP (Dome) */}
      <mesh position={[0, 0.75, 0]}>
        <sphereGeometry args={[0.58, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#222222" metalness={0.6} roughness={0.4} />
      </mesh>

      {/* NOZZLE MECHANISM */}
      <mesh position={[0, 1.35, 0]}>
        <cylinderGeometry args={[0.15, 0.2, 0.3, 16]} />
        <meshStandardMaterial color="#EEEEEE" />
      </mesh>

      {/* CAP/TIP */}
      <group position={[0, 1.5, 0]}>
        <mesh ref={nozzleRef} rotation={[0, 0, -0.2]}>
          <boxGeometry args={[0.2, 0.2, 0.2]} />
          <meshStandardMaterial color="white" />
        </mesh>
      </group>
    </group>
  );
}

// --- PARTICLE SPRAY EFFECT ---
function SprayParticles() {
  const points = useRef();
  // Create random particles
  const particleCount = 200;
  const [positions] = useState(() => {
    const pos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 0.5; // x
      pos[i * 3 + 1] = (Math.random() - 0.5) * 0.5 + 1.5; // y (near nozzle)
      pos[i * 3 + 2] = (Math.random() - 0.5) * 0.5; // z
    }
    return pos;
  });

  useFrame((state) => {
    if (points.current) {
      const positions = points.current.geometry.attributes.position.array;
      for (let i = 0; i < particleCount; i++) {
        // Move particles up and spread them
        positions[i * 3 + 1] += 0.05 + Math.random() * 0.05; // Upward speed
        positions[i * 3] += (Math.random() - 0.5) * 0.05; // Spread X
        positions[i * 3 + 2] += (Math.random() - 0.5) * 0.05; // Spread Z

        // Reset if too high
        if (positions[i * 3 + 1] > 5) {
          positions[i * 3 + 1] = 1.5;
          positions[i * 3] = 0;
          positions[i * 3 + 2] = 0;
        }
      }
      points.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.05}
        color="#FFFF00"
        transparent
        opacity={0.6}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

// --- MAIN PRELOADER COMPONENT ---
export default function Preloader({ onComplete }) {
  const containerRef = useRef(null);

  useEffect(() => {
    // Reveal animation sequence
    const tl = gsap.timeline({
      onComplete: onComplete, // Notify parent when done
    });

    // 1. Initial fade in (handled by CSS/Mount mainly)

    // 2. Wait a bit (simulate load)
    tl.to({}, { duration: 2.5 });

    // 3. Exit animation
    tl.to(containerRef.current, {
      yPercent: -100,
      duration: 0.8,
      ease: "power3.inOut",
    });
  }, [onComplete]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[100] w-full h-full bg-[#FFFF00] flex items-center justify-center overflow-hidden"
    >
      <div className="w-full h-full absolute inset-0">
        <Canvas>
          <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={50} />
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} />
          <directionalLight
            position={[-10, -10, -5]}
            intensity={0.5}
            color="blue"
          />

          <Float
            speed={4}
            rotationIntensity={0.5}
            floatIntensity={0.5}
            floatingRange={[-0.1, 0.1]}
          >
            <SprayCan />
            <SprayParticles />
          </Float>
        </Canvas>
      </div>

      {/* Loading Text / Brand */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-center pointer-events-none">
        <h2 className="font-display text-4xl text-black animate-pulse tracking-widest">
          LOADING...
        </h2>
      </div>
    </div>
  );
}
