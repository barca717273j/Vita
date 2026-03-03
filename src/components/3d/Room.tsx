import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Box, Plane, useHelper } from '@react-three/drei';
import * as THREE from 'three';

interface RoomProps {
  level: number;
  timeOfDay: number; // 0-24
  items: string[];
}

export function Room({ level, timeOfDay, items }: RoomProps) {
  // Lighting color based on time of day
  const lightIntensity = timeOfDay > 6 && timeOfDay < 18 ? 1 : 0.3;
  const lightColor = timeOfDay > 6 && timeOfDay < 18 ? "#fff" : "#4444ff";

  return (
    <group>
      {/* Floor */}
      <Plane args={[10, 10]} rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#1e293b" />
      </Plane>

      {/* Walls */}
      <Plane args={[10, 5]} position={[0, 2.5, -5]}>
        <meshStandardMaterial color="#0f172a" />
      </Plane>
      <Plane args={[10, 5]} rotation={[0, Math.PI / 2, 0]} position={[-5, 2.5, 0]}>
        <meshStandardMaterial color="#0f172a" />
      </Plane>

      {/* Furniture - Evolves with level */}
      <Box args={[2, 0.5, 1]} position={[-3, 0.25, -4]}>
        <meshStandardMaterial color="#334155" />
      </Box>
      
      {/* Purchased Items */}
      {items.includes('plant_1') && (
        <Box args={[0.4, 0.8, 0.4]} position={[2, 0.4, -3]}>
          <meshStandardMaterial color="#059669" />
        </Box>
      )}

      {items.includes('lamp_1') && (
        <group position={[-4, 1.5, -4.5]}>
          <Box args={[0.1, 3, 0.1]}>
            <meshStandardMaterial color="#1e293b" />
          </Box>
          <Sphere args={[0.2]} position={[0, 1.5, 0]}>
            <meshStandardMaterial color="#4f46e5" emissive="#4f46e5" emissiveIntensity={5} />
          </Sphere>
        </group>
      )}

      {level > 2 && (
        <Box args={[0.5, 1, 0.5]} position={[3, 0.5, -4]}>
          <meshStandardMaterial color="#059669" />
        </Box>
      )}

      {level > 5 && (
        <Box args={[1, 1.5, 0.5]} position={[4, 0.75, -2]}>
          <meshStandardMaterial color="#4f46e5" />
        </Box>
      )}

      {/* Lights */}
      <ambientLight intensity={0.4} />
      <pointLight 
        position={[2, 4, 2]} 
        intensity={lightIntensity * 2} 
        color={lightColor} 
      />
      <spotLight
        position={[0, 5, 0]}
        angle={0.3}
        penumbra={1}
        intensity={1}
        castShadow
      />
    </group>
  );
}
