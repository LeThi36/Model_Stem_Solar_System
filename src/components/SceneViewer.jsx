import React, { Suspense, useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import * as THREE from 'three';
import SolarSystem from './SolarSystem';
import Toolbar from './Toolbar';
import StatusBadge from './StatusBadge';
import PartTooltip from './PartTooltip';

/* ─── Lớp sao lấp lánh lung linh trong 3D Scene ─── */
function TwinklingStars() {
  const pointsRef = useRef();
  const count = 1200;

  const { positions, phases, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const ph = new Float32Array(count);
    const col = new Float32Array(count * 3);

    const palette = [
      new THREE.Color('#ffffff'),
      new THREE.Color('#7dd3fc'),
      new THREE.Color('#fde047'),
      new THREE.Color('#bae6fd'),
      new THREE.Color('#f472b6'),
    ];

    for (let i = 0; i < count; i++) {
      // Sphere distribution for stars surrounding the scene
      const u = Math.random();
      const v = Math.random();
      const theta = u * 2.0 * Math.PI;
      const phi = Math.acos(2.0 * v - 1.0);
      const r = 35 + Math.random() * 65;

      pos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i * 3 + 2] = r * Math.cos(phi);

      ph[i] = Math.random() * Math.PI * 2;

      const c = palette[Math.floor(Math.random() * palette.length)];
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    return { positions: pos, phases: ph, colors: col };
  }, []);

  useFrame((state) => {
    if (pointsRef.current) {
      const t = state.clock.getElapsedTime();
      pointsRef.current.rotation.y = t * 0.005;
      pointsRef.current.material.opacity = 0.65 + Math.sin(t * 2.5) * 0.25;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.12}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

/* ─── Bụi không gian lấp lánh (Floating Dust) ─── */
function SpaceDust() {
  const ref = useRef();
  const count = 250;

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 60;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 35;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 60;
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.getElapsedTime() * 0.006;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        color="#7dd3fc"
        transparent
        opacity={0.45}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function SceneLoader() {
  const ref = useRef();
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta;
  });
  return (
    <mesh ref={ref}>
      <icosahedronGeometry args={[0.8, 1]} />
      <meshBasicMaterial color="#1e2740" wireframe />
    </mesh>
  );
}

export default function SceneViewer() {
  return (
    <div className="scene-viewer">
      <Toolbar />

      <Canvas
        className="scene-viewer__canvas"
        camera={{
          position: [-2, 8, 16],
          fov: 44,
          near: 0.1,
          far: 200,
        }}
        dpr={[1, 2]}
        gl={{
          antialias: true,
          alpha: false,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.35,
        }}
        onCreated={({ gl }) => {
          gl.setClearColor('#040712');
        }}
      >
        {/* Key & Ambient Lighting */}
        <ambientLight intensity={0.75} color="#90a8e0" />
        <directionalLight position={[14, 18, 10]} intensity={1.2} color="#ffffff" castShadow={false} />
        <directionalLight position={[-10, 12, -6]} intensity={0.6} color="#a0b8f0" />
        <directionalLight position={[0, -4, 6]} intensity={0.4} color="#305090" />
        <hemisphereLight skyColor="#5060b0" groundColor="#101828" intensity={0.5} />

        {/* Background Stars (Base Drei) */}
        <Stars
          radius={110}
          depth={60}
          count={7000}
          factor={4}
          saturation={0.4}
          fade
          speed={0.5}
        />

        {/* Lớp sao lấp lánh đa sắc (TwinklingStars) */}
        <TwinklingStars />

        {/* Bụi không gian lấp lánh */}
        <SpaceDust />

        <fog attach="fog" args={['#040712', 55, 130]} />

        <Suspense fallback={<SceneLoader />}>
          <SolarSystem />
        </Suspense>

        <OrbitControls
          enablePan={false}
          enableZoom={true}
          minDistance={6}
          maxDistance={32}
          minPolarAngle={Math.PI / 12}
          maxPolarAngle={Math.PI / 2.15}
          autoRotate={false}
          rotateSpeed={0.6}
          zoomSpeed={0.7}
          enableDamping
          dampingFactor={0.08}
          target={[0, 1.8, 0]}
        />
      </Canvas>

      <PartTooltip />
      <StatusBadge />

      <div className="scene-viewer__hint">Kéo để xoay mô hình</div>
    </div>
  );
}
