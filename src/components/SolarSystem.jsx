import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import * as THREE from 'three';
import { PLANETS } from '../data/planets';
import useStore from '../store/useStore';
import {
  createEarthTexture,
  createJupiterTexture,
  createSaturnTexture,
} from '../utils/proceduralTextures';

/* ═══════════════════════════════════════════════
   Mặt Trời — Quả cầu màu vàng ấm trên cổ đồng thau
   ═══════════════════════════════════════════════ */
function Sun() {
  const sunRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (sunRef.current) {
      sunRef.current.material.emissiveIntensity = 0.9 + Math.sin(t * 1.5) * 0.15;
    }
  });

  return (
    <group position={[0, 1.9, 0]}>
      {/* Sun Light Sources */}
      <pointLight intensity={6} color="#ffcf6b" distance={35} decay={1.8} />
      <pointLight position={[0, 1, 0]} intensity={2.5} color="#ffa030" distance={20} decay={2} />

      {/* Sun Main Sphere */}
      <mesh ref={sunRef}>
        <sphereGeometry args={[1.25, 64, 64]} />
        <meshStandardMaterial
          color="#ffcf40"
          emissive="#ff8810"
          emissiveIntensity={0.9}
          roughness={0.2}
          metalness={0.05}
        />
      </mesh>

      {/* Subtle Glow Aura */}
      <mesh>
        <sphereGeometry args={[1.5, 32, 32]} />
        <meshBasicMaterial
          color="#ffaa30"
          transparent
          opacity={0.08}
          side={THREE.BackSide}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

/* ═══════════════════════════════════════════════
   Trụ đứng trung tâm & Đế màu đen có cổ vàng
   (Giống chuẩn mô hình STEM trong ảnh)
   ═══════════════════════════════════════════════ */
function CentralStand() {
  return (
    <group position={[0, 0, 0]}>
      {/* Khối trụ màu đen ở trung tâm */}
      <mesh position={[0, 0.6, 0]}>
        <cylinderGeometry args={[0.75, 0.82, 1.2, 32]} />
        <meshStandardMaterial
          color="#10141d"
          metalness={0.8}
          roughness={0.3}
        />
      </mesh>

      {/* Vòng đai cổ màu đồng thau / vàng kim loại ở đỉnh trụ đen */}
      <mesh position={[0, 1.25, 0]}>
        <cylinderGeometry args={[0.78, 0.78, 0.15, 32]} />
        <meshStandardMaterial
          color="#d4af37"
          metalness={0.9}
          roughness={0.2}
        />
      </mesh>

      {/* Thanh cổ nhỏ nối lên Mặt Trời */}
      <mesh position={[0, 1.38, 0]}>
        <cylinderGeometry args={[0.3, 0.3, 0.12, 24]} />
        <meshStandardMaterial
          color="#222834"
          metalness={0.8}
          roughness={0.3}
        />
      </mesh>

      {/* Chân đế dưới cùng của trụ trung tâm */}
      <mesh position={[0, 0.04, 0]}>
        <cylinderGeometry args={[1.1, 1.2, 0.08, 32]} />
        <meshStandardMaterial
          color="#1a202c"
          metalness={0.85}
          roughness={0.25}
        />
      </mesh>
    </group>
  );
}

/* ═══════════════════════════════════════════════
   Bộ phận 02: Công tắc / Wireframe Sphere trên cánh tay bên trái
   (Thành phần đặc trưng ở góc dưới trái mô hình STEM)
   ═══════════════════════════════════════════════ */
function SwitchComponentWireframe() {
  const ref = useRef();

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.getElapsedTime() * 0.2;
    }
  });

  const dist = 8.5;
  const angle = Math.PI * 1.25; // Hướng sang góc dưới-trái
  const x = Math.cos(angle) * dist;
  const z = Math.sin(angle) * dist;

  return (
    <group>
      {/* Horizontal arm from center to switch */}
      <mesh position={[x / 2, 0.35, z / 2]} rotation={[0, -angle, 0]}>
        <cylinderGeometry args={[0.03, 0.03, dist, 12]} />
        <meshStandardMaterial color="#b0b8c8" metalness={0.95} roughness={0.1} />
      </mesh>

      {/* Joint at switch end */}
      <group position={[x, 0.35, z]}>
        {/* Brass Cap Base */}
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[0.14, 16, 16]} />
          <meshStandardMaterial color="#d4af37" metalness={0.95} roughness={0.15} />
        </mesh>

        {/* Small support rod */}
        <mesh position={[0, 0.4, 0]}>
          <cylinderGeometry args={[0.03, 0.03, 0.8, 12]} />
          <meshStandardMaterial color="#808898" metalness={0.9} roughness={0.2} />
        </mesh>

        {/* Glowing Wireframe Sphere (Bộ phận 02 - Công tắc) */}
        <group position={[0, 0.8, 0]}>
          <mesh ref={ref}>
            <icosahedronGeometry args={[0.75, 2]} />
            <meshBasicMaterial color="#38bdf8" wireframe transparent opacity={0.8} />
          </mesh>
          <mesh>
            <sphereGeometry args={[0.7, 16, 16]} />
            <meshBasicMaterial color="#0284c7" transparent opacity={0.15} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

/* ═══════════════════════════════════════════════
   Đế nền phẳng (Floor Board) có đường quỹ đạo & sao rực rỡ
   ═══════════════════════════════════════════════ */
function BaseFloor() {
  const starsRef = useRef();
  const count = 350;

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const r = 0.8 + Math.random() * 9.5;
      pos[i * 3] = Math.cos(angle) * r;
      pos[i * 3 + 1] = 0.02;
      pos[i * 3 + 2] = Math.sin(angle) * r;
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (starsRef.current) {
      const t = state.clock.getElapsedTime();
      starsRef.current.material.opacity = 0.4 + Math.sin(t * 2) * 0.15;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Outer Rim Ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0]}>
        <ringGeometry args={[10.2, 10.5, 64]} />
        <meshStandardMaterial color="#1e2d4a" side={THREE.DoubleSide} metalness={0.7} />
      </mesh>

      {/* Main Floor Surface */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <circleGeometry args={[10.3, 64]} />
        <meshStandardMaterial
          color="#080d1a"
          emissive="#040812"
          roughness={0.8}
          metalness={0.2}
        />
      </mesh>

      {/* Floor Starfield */}
      <points ref={starsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={count}
            array={positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.05}
          color="#a0c0ff"
          transparent
          opacity={0.5}
          sizeAttenuation
          depthWrite={false}
        />
      </points>

      {/* Orbit Rings (Đường nét đứt xanh lam nhẹ) */}
      {PLANETS.map((p, i) => {
        const pts = [];
        for (let j = 0; j <= 128; j++) {
          const a = (j / 128) * Math.PI * 2;
          pts.push([Math.cos(a) * p.distance, 0.015, Math.sin(a) * p.distance]);
        }
        return (
          <Line
            key={i}
            points={pts}
            color="#253860"
            lineWidth={0.7}
            transparent
            opacity={0.4}
          />
        );
      })}
    </group>
  );
}

/* ═══════════════════════════════════════════════
   Quả cầu Hành tinh (Planet Sphere) với Material & Texture đẹp
   ═══════════════════════════════════════════════ */
function PlanetSphereMesh({ planet, isSelected, onSelect }) {
  const meshRef = useRef();

  // Create or retrieve procedural textures
  const texture = useMemo(() => {
    if (planet.isEarth) return createEarthTexture();
    if (planet.isJupiter) return createJupiterTexture();
    if (planet.isSaturn) return createSaturnTexture();
    return null;
  }, [planet]);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.4;
    }
  });

  return (
    <group>
      <mesh
        ref={meshRef}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(planet.id);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          document.body.style.cursor = 'auto';
        }}
        rotation={[0, 0, (planet.tilt * Math.PI) / 180]}
      >
        <sphereGeometry args={[planet.radius, 48, 48]} />
        <meshStandardMaterial
          map={texture}
          color={texture ? '#ffffff' : planet.color}
          emissive={planet.emissive || planet.color}
          emissiveIntensity={isSelected ? 0.45 : 0.15}
          roughness={0.4}
          metalness={0.1}
        />
      </mesh>

      {/* Selection Glow Indicator Ring */}
      {isSelected && (
        <group>
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[planet.radius + 0.1, planet.radius + 0.18, 64]} />
            <meshBasicMaterial
              color="#ff7a3d"
              transparent
              opacity={0.8}
              side={THREE.DoubleSide}
              depthWrite={false}
            />
          </mesh>
        </group>
      )}

      {/* Saturn Dual Rings */}
      {planet.hasRings && (
        <group rotation={[(25 * Math.PI) / 180, 0, 0]}>
          {/* Inner Ring */}
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[planet.radius + 0.12, planet.radius + 0.42, 64]} />
            <meshStandardMaterial
              color="#e6d498"
              transparent
              opacity={0.7}
              side={THREE.DoubleSide}
              roughness={0.5}
              depthWrite={false}
            />
          </mesh>
          {/* Outer Ring */}
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[planet.radius + 0.46, planet.radius + 0.72, 64]} />
            <meshStandardMaterial
              color="#c8b070"
              transparent
              opacity={0.4}
              side={THREE.DoubleSide}
              roughness={0.7}
              depthWrite={false}
            />
          </mesh>
        </group>
      )}
    </group>
  );
}

/* ═══════════════════════════════════════════════
   Cánh tay Cơ khí STEM (STEM Mechanical Arm)
   - Thanh kim loại nằm ngang nối từ trụ đen
   - Khớp nối bằng đồng thau màu vàng kim ở đầu thanh
   - Thanh kim loại thẳng đứng đỡ quả cầu hành tinh
   ═══════════════════════════════════════════════ */
function MechanicalOrbitingPlanet({ planet, isSelected, onSelect, speed }) {
  const armGroupRef = useRef();
  const angleRef = useRef(Math.random() * Math.PI * 2);

  const armY = planet.armY || 0.5; // Chiều cao vị trí cắm thanh ngang vào trụ
  const rodH = planet.rodHeight || 1.8; // Chiều cao thanh đứng đỡ hành tinh
  const planetY = armY + rodH; // Vị trí Y của hành tinh

  useFrame((_, delta) => {
    if (speed > 0) {
      angleRef.current += delta * speed * 0.5;
    }
    if (armGroupRef.current) {
      armGroupRef.current.rotation.y = angleRef.current;
    }
  });

  return (
    <group ref={armGroupRef}>
      {/* 1. Thanh kim loại nằm ngang (nối từ trụ trung tâm ra khoảng cách quỹ đạo) */}
      <mesh
        position={[planet.distance / 2, armY, 0]}
        rotation={[0, 0, Math.PI / 2]}
      >
        <cylinderGeometry args={[0.025, 0.025, planet.distance, 12]} />
        <meshStandardMaterial
          color="#b0b8c8"
          metalness={0.95}
          roughness={0.1}
        />
      </mesh>

      {/* 2. Khớp nối bằng đồng thau màu vàng tại vị trí chuyển hướng */}
      <mesh position={[planet.distance, armY, 0]}>
        <sphereGeometry args={[0.09, 16, 16]} />
        <meshStandardMaterial
          color="#d4af37"
          metalness={0.95}
          roughness={0.15}
        />
      </mesh>

      {/* 3. Thanh kim loại thẳng đứng vươn lên từ khớp nối đến hành tinh */}
      <mesh position={[planet.distance, armY + rodH / 2, 0]}>
        <cylinderGeometry args={[0.02, 0.02, rodH, 12]} />
        <meshStandardMaterial
          color="#808898"
          metalness={0.9}
          roughness={0.15}
        />
      </mesh>

      {/* 4. Quả cầu hành tinh ở đỉnh thanh đứng */}
      <group position={[planet.distance, planetY, 0]}>
        <PlanetSphereMesh
          planet={planet}
          isSelected={isSelected}
          onSelect={onSelect}
        />
      </group>
    </group>
  );
}

/* ═══════════════════════════════════════════════
   Solar System Component - Tổng hợp toàn bộ Scene 3D
   ═══════════════════════════════════════════════ */
export default function SolarSystem() {
  const { selectedPlanet, selectPlanet, isRunning, speedMultiplier } = useStore();

  return (
    <group>
      {/* Mặt Trời & Ánh sáng */}
      <Sun />

      {/* Trụ đứng màu đen & Cổ vàng đồng thau */}
      <CentralStand />

      {/* Bộ phận 02 - Wireframe Switch Component ở cánh tay bên trái */}
      <SwitchComponentWireframe />

      {/* Sàn nền đĩa tròn có quỹ đạo & sao */}
      <BaseFloor />

      {/* 8 Hành tinh truyền chuyển động bằng cánh tay cơ khí STEM */}
      {PLANETS.map((planet) => (
        <MechanicalOrbitingPlanet
          key={planet.id}
          planet={planet}
          isSelected={selectedPlanet === planet.id}
          onSelect={selectPlanet}
          speed={isRunning ? planet.baseSpeed * speedMultiplier : 0}
        />
      ))}
    </group>
  );
}
