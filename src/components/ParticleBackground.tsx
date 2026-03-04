'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function Particles() {
  const meshRef = useRef<THREE.Points>(null);
  const count = 3000;

  const [positions, colors] = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 30;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 30;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 30;

      const intensity = 0.3 + Math.random() * 0.7;
      colors[i * 3] = 1 * intensity;
      colors[i * 3 + 1] = 1 * intensity;
      colors[i * 3 + 2] = 1 * intensity;
    }

    return [positions, colors];
  }, []);

  const posAttr = useMemo(() => new THREE.BufferAttribute(positions, 3), [positions]);
  const colAttr = useMemo(() => new THREE.BufferAttribute(colors, 3), [colors]);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.02;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.03;

      const mouseX = state.pointer.x * 0.3;
      const mouseY = state.pointer.y * 0.3;
      meshRef.current.position.x = THREE.MathUtils.lerp(meshRef.current.position.x, mouseX, 0.02);
      meshRef.current.position.y = THREE.MathUtils.lerp(meshRef.current.position.y, mouseY, 0.02);
    }
  });

  return (
    <points ref={meshRef}>
      <bufferGeometry>
        <primitive attach="attributes-position" object={posAttr} />
        <primitive attach="attributes-color" object={colAttr} />
      </bufferGeometry>
      <pointsMaterial
        size={0.04}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

function Comets() {
  const count = 3;
  const comets = useMemo(() => {
    return Array.from({ length: count }, () => ({
      pos: new THREE.Vector3(
        (Math.random() - 0.5) * 40,
        (Math.random() - 0.5) * 40,
        (Math.random() - 0.5) * 20 - 10
      ),
      vel: new THREE.Vector3(
        (Math.random() * 0.02 + 0.01) * (Math.random() > 0.5 ? 1 : -1),
        (Math.random() * 0.01 + 0.005) * (Math.random() > 0.5 ? 1 : -1),
        0
      ),
      size: Math.random() * 0.1 + 0.05
    }));
  }, []);

  return (
    <>
      {comets.map((comet, i) => (
        <Comet key={i} initialPos={comet.pos} vel={comet.vel} size={comet.size} />
      ))}
    </>
  );
}

function Comet({ initialPos, vel, size }: { initialPos: THREE.Vector3, vel: THREE.Vector3, size: number }) {
  const ref = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (ref.current) {
      ref.current.position.add(vel);

      // Wrap around
      if (Math.abs(ref.current.position.x) > 25) ref.current.position.x *= -0.95;
      if (Math.abs(ref.current.position.y) > 25) ref.current.position.y *= -0.95;
    }
  });

  const tailPoints = useMemo(() => {
    const p = new Float32Array(20 * 3);
    for (let i = 0; i < 20; i++) {
      p[i * 3] = -vel.x * i * 0.5;
      p[i * 3 + 1] = -vel.y * i * 0.5;
      p[i * 3 + 2] = 0;
    }
    return p;
  }, [vel]);

  return (
    <group ref={ref} position={initialPos}>
      {/* Comet Head */}
      <mesh>
        <sphereGeometry args={[size, 16, 16]} />
        <meshBasicMaterial color="#ffffff" transparent opacity={0.9} />
      </mesh>

      {/* Comet Tail */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[tailPoints, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.08}
          color="#ffffff"
          transparent
          opacity={0.3}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>

      {/* Glow effect */}
      <mesh scale={[3, 3, 3]}>
        <sphereGeometry args={[size, 16, 16]} />
        <meshBasicMaterial color="#60a5fa" transparent opacity={0.1} />
      </mesh>
    </group>
  );
}

export default function ParticleBackground() {
  return (
    <div className="canvas-wrapper">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ antialias: false, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.3} />
        <Particles />
        <Comets />
      </Canvas>
    </div>
  );
}
