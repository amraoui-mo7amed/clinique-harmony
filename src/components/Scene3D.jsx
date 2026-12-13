import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, MeshDistortMaterial, Sparkles, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

function CeramicSculpture({ scrollProgress }) {
  const groupRef = useRef();
  const goldRingRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const mx = state.pointer.x * 0.35;
    const my = state.pointer.y * 0.35;

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        t * 0.22 + mx + scrollProgress.current * Math.PI * 1.4,
        0.05
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        my * 0.5,
        0.05
      );
    }

    if (goldRingRef.current) {
      goldRingRef.current.rotation.z = -t * 0.2;
      goldRingRef.current.rotation.x = Math.PI / 2.6;
    }
  });

  return (
    <group ref={groupRef}>
      <Float speed={1.9} rotationIntensity={0.35} floatIntensity={0.6}>
        {/* Pearlescent Ceramic Torus Knot */}
        <mesh castShadow>
          <torusKnotGeometry args={[1.05, 0.32, 180, 32]} />
          <MeshDistortMaterial
            color="#FFFFFF"
            roughness={0.08}
            metalness={0.12}
            clearcoat={1}
            clearcoatRoughness={0.06}
            distort={0.16}
            speed={1.8}
          />
        </mesh>

        {/* Brushed Gold Harmonic Ring */}
        <mesh ref={goldRingRef}>
          <torusGeometry args={[2.05, 0.028, 32, 128]} />
          <meshStandardMaterial color="#C6A46C" metalness={0.92} roughness={0.18} />
        </mesh>
      </Float>

      <Sparkles count={40} scale={5.5} size={2} speed={0.25} color="#C6A46C" opacity={0.55} />
    </group>
  );
}

export default function Scene3D({ scrollProgress }) {
  return (
    <Canvas shadows dpr={[1, 2]} camera={{ position: [0, 0, 5.9], fov: 40 }} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.85} />
      <directionalLight position={[6, 8, 5]} intensity={1.7} color="#FFFDF9" />
      <pointLight position={[-4, -3, 3]} intensity={1.1} color="#C6A46C" />
      <Environment preset="studio" />
      <CeramicSculpture scrollProgress={scrollProgress} />
      <ContactShadows position={[0, -2.35, 0]} opacity={0.22} scale={8} blur={2.6} far={4} color="#181512" />
    </Canvas>
  );
}
