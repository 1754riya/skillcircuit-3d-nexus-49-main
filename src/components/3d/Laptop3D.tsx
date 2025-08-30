import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, Text3D, Box, RoundedBox } from '@react-three/drei'
import { useRef, useState, useEffect } from 'react'
import * as THREE from 'three'

// Code snippets that will rotate on the laptop screen
const codeSnippets = [
  "const ai = new Intelligence();",
  "function learnSkill() { return success; }",
  "class Developer { constructor() { this.potential = 'unlimited'; } }",
  "import { future } from 'skillcircuit';",
  "const career = await buildSkills();",
  "export default Excellence;"
];

function RotatingLaptop() {
  const laptopRef = useRef<THREE.Group>(null);
  const screenRef = useRef<THREE.Mesh>(null);
  const [codeIndex, setCodeIndex] = useState(0);

  // Rotate the laptop slowly
  useFrame((state, delta) => {
    if (laptopRef.current) {
      laptopRef.current.rotation.y += delta * 0.3;
    }
  });

  // Change code snippets every 2 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCodeIndex((prev) => (prev + 1) % codeSnippets.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <group ref={laptopRef} position={[0, 0, 0]}>
      {/* Laptop Base */}
      <RoundedBox
        args={[4, 0.2, 3]}
        position={[0, -1, 0]}
        radius={0.1}
        smoothness={4}
      >
        <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.2} />
      </RoundedBox>

      {/* Laptop Screen Back */}
      <RoundedBox
        args={[4, 2.5, 0.1]}
        position={[0, 0.25, -1.45]}
        rotation={[-0.1, 0, 0]}
        radius={0.05}
        smoothness={4}
      >
        <meshStandardMaterial color="#2a2a2a" metalness={0.9} roughness={0.1} />
      </RoundedBox>

      {/* Laptop Screen */}
      <RoundedBox
        ref={screenRef}
        args={[3.6, 2.2, 0.05]}
        position={[0, 0.25, -1.4]}
        rotation={[-0.1, 0, 0]}
        radius={0.02}
        smoothness={4}
      >
        <meshStandardMaterial 
          color="#000014" 
          emissive="#001133" 
          emissiveIntensity={0.5}
        />
      </RoundedBox>

      {/* Code Text on Screen */}
      <Text3D
        font="/fonts/helvetiker_regular.typeface.json"
        size={0.12}
        height={0.01}
        position={[-1.5, 0.4, -1.35]}
        rotation={[-0.1, 0, 0]}
      >
        {codeSnippets[codeIndex]}
        <meshStandardMaterial 
          color="#4facfe" 
          emissive="#4facfe" 
          emissiveIntensity={0.3}
        />
      </Text3D>

      {/* Keyboard */}
      <RoundedBox
        args={[3.4, 0.05, 2.2]}
        position={[0, -0.9, 0.3]}
        radius={0.02}
        smoothness={4}
      >
        <meshStandardMaterial color="#333" />
      </RoundedBox>

      {/* Trackpad */}
      <RoundedBox
        args={[1, 0.02, 0.8]}
        position={[0, -0.88, 0.8]}
        radius={0.02}
        smoothness={4}
      >
        <meshStandardMaterial color="#444" />
      </RoundedBox>

      {/* Ambient glow around laptop */}
      <pointLight 
        position={[0, 0, -1]} 
        intensity={0.5} 
        color="#4facfe" 
        distance={8}
      />
    </group>
  );
}

function Scene() {
  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 5, 5]} intensity={1} />
      <pointLight position={[-5, -5, -5]} intensity={0.5} color="#9d4edd" />
      
      {/* 3D Laptop */}
      <RotatingLaptop />
      
      {/* Background particles effect could be added here */}
    </>
  );
}

interface Laptop3DProps {
  className?: string;
}

export default function Laptop3D({ className }: Laptop3DProps) {
  return (
    <div className={`w-full h-full ${className}`}>
      <Canvas
        camera={{ position: [0, 2, 6], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
      >
        <Scene />
        <OrbitControls 
          enableZoom={false} 
          enablePan={false}
          autoRotate={false}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 4}
        />
      </Canvas>
    </div>
  );
}