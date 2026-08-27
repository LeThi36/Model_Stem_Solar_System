import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import * as THREE from 'three';

export default function Planet({
  radius,
  distance,
  color,
  emissive,
  speed,
  name,
  onSelect,
  isSelected,
  tilt = 0,
  hasRings = false,
  rodHeight = 1.5,
}) {
  const groupRef = useRef();
  const meshRef = useRef();
  const glowRef = useRef();
  const angleRef = useRef(Math.random() * Math.PI * 2);

  // Y position = top of the rod
  const planetY = rodHeight * 0.5;

  // Orbit line points (on the base plane)
  const orbitPoints = useMemo(() => {
    const points = [];
    const segments = 128;
    for (let i = 0; i <= segments; i++) {
      const angle = (i / segments) * Math.PI * 2;
      points.push([Math.cos(angle) * distance, 0, Math.sin(angle) * distance]);
    }
    return points;
  }, [distance]);

  useFrame((_, delta) => {
    if (speed > 0) {
      angleRef.current += delta * speed * 0.5;
    }
    if (groupRef.current) {
      groupRef.current.position.set(
        Math.cos(angleRef.current) * distance,
        0,
        Math.sin(angleRef.current) * distance
      );
    }
    // Planet self-rotation
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.4;
    }
    // Glow pulse for selected
    if (glowRef.current) {
      const targetOpacity = isSelected ? 0.12 : 0.04;
      glowRef.current.material.opacity +=
        (targetOpacity - glowRef.current.material.opacity) * 0.05;
    }
  });

  return (
    <>
      {/* Orbit ring on base plane */}
      <Line
        points={orbitPoints}
        color={isSelected ? '#3a4a70' : '#1a2240'}
        lineWidth={isSelected ? 1.5 : 0.8}
        transparent
        opacity={isSelected ? 0.7 : 0.4}
      />

      {/* Planet group (positioned on orbit) */}
      <group ref={groupRef}>
        {/* Metal support rod */}
        <mesh position={[0, planetY * 0.5, 0]}>
          <cylinderGeometry args={[0.025, 0.035, rodHeight, 8]} />
          <meshStandardMaterial
            color="#707888"
            metalness={0.95}
            roughness={0.15}
          />
        </mesh>

        {/* Small base foot at rod bottom */}
        <mesh position={[0, 0.02, 0]}>
          <cylinderGeometry args={[0.08, 0.10, 0.04, 12]} />
          <meshStandardMaterial color="#505868" metalness={0.9} roughness={0.2} />
        </mesh>

        {/* ─── Planet sphere ─── */}
        <mesh
          ref={meshRef}
          position={[0, planetY, 0]}
          onClick={(e) => {
            e.stopPropagation();
            onSelect(name);
          }}
          onPointerOver={(e) => {
            e.stopPropagation();
            document.body.style.cursor = 'pointer';
          }}
          onPointerOut={() => {
            document.body.style.cursor = 'auto';
          }}
        >
          <sphereGeometry args={[radius, 48, 48]} />
          <meshStandardMaterial
            color={color}
            emissive={emissive || color}
            emissiveIntensity={isSelected ? 0.6 : 0.2}
            roughness={0.5}
            metalness={0.05}
          />
        </mesh>

        {/* Atmospheric glow */}
        <mesh ref={glowRef} position={[0, planetY, 0]}>
          <sphereGeometry args={[radius * 1.2, 24, 24]} />
          <meshBasicMaterial
            color={color}
            transparent
            opacity={0.04}
            side={THREE.BackSide}
            depthWrite={false}
          />
        </mesh>

        {/* Selection indicator ring */}
        {isSelected && (
          <group position={[0, planetY, 0]}>
            <mesh rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry args={[radius + 0.12, radius + 0.20, 64]} />
              <meshBasicMaterial
                color="#ff7a3d"
                transparent
                opacity={0.8}
                side={THREE.DoubleSide}
                depthWrite={false}
              />
            </mesh>
            <mesh rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry args={[radius + 0.24, radius + 0.30, 64]} />
              <meshBasicMaterial
                color="#ff7a3d"
                transparent
                opacity={0.25}
                side={THREE.DoubleSide}
                depthWrite={false}
              />
            </mesh>
          </group>
        )}

        {/* Saturn-style rings */}
        {hasRings && (
          <group position={[0, planetY, 0]} rotation={[(25 * Math.PI) / 180, 0, 0]}>
            <mesh rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry args={[radius + 0.12, radius + 0.40, 64]} />
              <meshStandardMaterial
                color="#d8c888"
                transparent
                opacity={0.5}
                side={THREE.DoubleSide}
                roughness={0.6}
                depthWrite={false}
              />
            </mesh>
            <mesh rotation={[-Math.PI / 2, 0, 0]}>
              <ringGeometry args={[radius + 0.44, radius + 0.65, 64]} />
              <meshStandardMaterial
                color="#b0a060"
                transparent
                opacity={0.3}
                side={THREE.DoubleSide}
                roughness={0.8}
                depthWrite={false}
              />
            </mesh>
          </group>
        )}
      </group>
    </>
  );
}
