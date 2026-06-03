import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, ContactShadows, PresentationControls } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';

// A stylistic low-poly/abstract car representation since we don't have GLTF models locally.
// We'll create a sleek, futuristic abstract shape that represents a supercar.
function AbstractCarModel({ colorHex }: { colorHex: string }) {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (group.current) {
      // Gentle floating/breathing animation based on time
      const t = state.clock.getElapsedTime();
      group.current.position.y = Math.sin(t * 1.5) * 0.05 - 0.2;
    }
  });

  return (
    <group ref={group} dispose={null}>
      {/* Main Body */}
      <mesh position={[0, 0.4, 0]} castShadow>
        <boxGeometry args={[1.8, 0.4, 4]} />
        <meshStandardMaterial color={colorHex} metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Cabin / Roof */}
      <mesh position={[0, 0.75, -0.3]} castShadow>
        <boxGeometry args={[1.4, 0.35, 1.8]} />
        <meshStandardMaterial color="#111111" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* Front Nose */}
      <mesh position={[0, 0.3, 2.2]} rotation={[0.2, 0, 0]} castShadow>
        <boxGeometry args={[1.6, 0.2, 0.8]} />
        <meshStandardMaterial color={colorHex} metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Wheels */}
      {[
        [-1, 0.2, 1.4],
        [1, 0.2, 1.4],
        [-1, 0.2, -1.4],
        [1, 0.2, -1.4],
      ].map((pos, i) => (
        <mesh key={i} position={pos as [number, number, number]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.3, 0.3, 0.2, 32]} />
          <meshStandardMaterial color="#222222" metalness={0.5} roughness={0.8} />
          {/* Rims */}
          <mesh position={[0, 0.11, 0]}>
            <cylinderGeometry args={[0.2, 0.2, 0.05, 16]} />
            <meshStandardMaterial color="#eeeeee" metalness={1} roughness={0.2} />
          </mesh>
        </mesh>
      ))}

      {/* Headlights */}
      <mesh position={[-0.6, 0.4, 2.6]}>
        <boxGeometry args={[0.3, 0.05, 0.1]} />
        <meshBasicMaterial color="#ffffff" />
        <pointLight color="#ffffff" intensity={2} distance={5} />
      </mesh>
      <mesh position={[0.6, 0.4, 2.6]}>
        <boxGeometry args={[0.3, 0.05, 0.1]} />
        <meshBasicMaterial color="#ffffff" />
        <pointLight color="#ffffff" intensity={2} distance={5} />
      </mesh>

      {/* Taillights */}
      <mesh position={[-0.7, 0.45, -2.01]}>
        <boxGeometry args={[0.5, 0.08, 0.05]} />
        <meshBasicMaterial color="#ff0000" />
        <pointLight color="#ff0000" intensity={1.5} distance={3} />
      </mesh>
      <mesh position={[0.7, 0.45, -2.01]}>
        <boxGeometry args={[0.5, 0.08, 0.05]} />
        <meshBasicMaterial color="#ff0000" />
        <pointLight color="#ff0000" intensity={1.5} distance={3} />
      </mesh>
    </group>
  );
}

export function HeroScene() {
  return (
    <div className="w-full h-full absolute inset-0 -z-10">
      <Canvas shadows camera={{ position: [5, 2, 6], fov: 45 }}>
        <color attach="background" args={['#050505']} />

        {/* Cinematic Lighting */}
        <ambientLight intensity={0.2} />
        <spotLight
          position={[0, 10, 0]}
          intensity={80}
          angle={0.6}
          penumbra={1}
          castShadow
          color="#ffffff"
        />
        <spotLight
          position={[-10, 2, 5]}
          intensity={50}
          angle={0.3}
          penumbra={1}
          color="#3b82f6"
        />
        <spotLight
          position={[10, 2, -5]}
          intensity={50}
          angle={0.3}
          penumbra={1}
          color="#ef4444"
        />

        <PresentationControls
          global
          snap={true}
          rotation={[0, -Math.PI / 4, 0]}
          polar={[-Math.PI / 3, Math.PI / 3]}
          azimuth={[-Math.PI / 1.4, Math.PI / 2]}
        >
          <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
            <AbstractCarModel colorHex="#C52B2B" />
          </Float>
        </PresentationControls>

        <ContactShadows
          position={[0, -0.8, 0]}
          opacity={0.7}
          scale={10}
          blur={2.5}
          far={4}
        />

        {/* Environment mapping for reflections */}
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
