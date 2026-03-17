"use client";
import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';

function Particles() {
  const count = 500;
  const positions = new Float32Array(count * 3);
  const colors = new Float32Array(count * 3);

  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 100;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 100;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 100;

    const isAccent = Math.random() > 0.5;
    colors[i * 3] = isAccent ? 0 : 1;     // R
    colors[i * 3 + 1] = isAccent ? 0.83 : 0.42; // G
    colors[i * 3 + 2] = isAccent ? 0.67 : 0.29; // B
  }

  return (
    <points rotation={[0, 0, 0]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.8} vertexColors transparent opacity={0.6} />
    </points>
  );
}

export default function Background3D() {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 50], fov: 75 }}>
        <Suspense fallback={null}>
          <Particles />
          <ambientLight intensity={0.5} />
        </Suspense>
      </Canvas>
    </div>
  );
}