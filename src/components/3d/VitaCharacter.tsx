import { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, Box, MeshDistortMaterial, Float, Text } from '@react-three/drei';
import * as THREE from 'three';
import { useAppStore } from '../../store/useAppStore';

interface VitaProps {
  happiness: number;
  level: number;
  energy: number;
}

export function VitaCharacter({ happiness, level, energy }: VitaProps) {
  const groupRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Mesh>(null);
  const { profile } = useAppStore();

  useFrame((state) => {
    if (groupRef.current) {
      // Idle breathing/floating
      const time = state.clock.elapsedTime;
      groupRef.current.position.y = Math.sin(time * 1.5) * 0.15;
      
      // Slight rotation based on energy
      const rotationSpeed = energy > 50 ? 0.5 : 0.2;
      groupRef.current.rotation.y = Math.sin(time * rotationSpeed) * 0.1;
    }
  });

  // Color based on happiness and energy
  // Happy = Bright Blue/Cyan, Sad = Muted Grey/Blue
  const hue = 0.55 + (happiness / 1000); // Shift hue slightly
  const saturation = 0.4 + (energy / 200);
  const lightness = 0.3 + (happiness / 200);
  const color = new THREE.Color().setHSL(hue, saturation, lightness);

  return (
    <group ref={groupRef}>
      {/* Main Body - Low Poly Stylized */}
      <Float speed={3} rotationIntensity={0.2} floatIntensity={0.5}>
        <Sphere args={[0.65, 16, 16]} position={[0, 0.7, 0]}>
          <MeshDistortMaterial
            color={color}
            speed={energy > 50 ? 3 : 1}
            distort={0.25}
            radius={1}
            emissive={color}
            emissiveIntensity={0.2}
          />
        </Sphere>
      </Float>

      {/* Eyes - Animated based on happiness */}
      <group position={[0, 0.85, 0.55]}>
        {/* Left Eye */}
        <Box args={[0.12, happiness > 40 ? 0.12 : 0.02, 0.05]} position={[-0.2, 0, 0]}>
          <meshStandardMaterial color="#000" />
        </Box>
        {/* Right Eye */}
        <Box args={[0.12, happiness > 40 ? 0.12 : 0.02, 0.05]} position={[0.2, 0, 0]}>
          <meshStandardMaterial color="#000" />
        </Box>
      </group>

      {/* Level Halo */}
      {level >= 5 && (
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 1.6, 0]}>
          <torusGeometry args={[0.45, 0.03, 16, 100]} />
          <meshStandardMaterial 
            color="#4f46e5" 
            emissive="#4f46e5" 
            emissiveIntensity={level > 10 ? 5 : 2} 
          />
        </mesh>
      )}

      {/* Level Text floating above */}
      <Text
        position={[0, 1.9, 0]}
        fontSize={0.2}
        color="white"
        font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiA.woff"
      >
        LVL {level}
      </Text>
    </group>
  );
}
