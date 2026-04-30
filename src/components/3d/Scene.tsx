'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Environment, Sphere, MeshDistortMaterial, Points, PointMaterial } from '@react-three/drei';
import { useRef, useMemo, useEffect, useState } from 'react';
import * as THREE from 'three';
import { useDeviceType } from '@/hooks/useMediaQuery';
import CelebratoryParticles from './CelebratoryParticles';

function Particles({ count = 2000, size = 0.02, color = "#9F81B9", speed = 1, range = 20 }) {
  // eslint-disable-next-line react-hooks/purity
  const points = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * range;
      p[i * 3 + 1] = (Math.random() - 0.5) * range;
      p[i * 3 + 2] = (Math.random() - 0.5) * range;
    }
    return p;
  }, [count, range]);

  const pointsRef = useRef<THREE.Points>(null!);

  useFrame(() => {
    const time = performance.now() / 1000;
    pointsRef.current.rotation.y = time * 0.05 * speed;
    pointsRef.current.rotation.x = time * 0.02 * speed;

    const s = 1 + Math.sin(time * 0.5) * 0.05;
    pointsRef.current.scale.set(s, s, s);
  });

  return (
    <Points positions={points} ref={pointsRef}>
      <PointMaterial
        transparent
        color={color}
        size={size}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        opacity={0.6}
      />
    </Points>
  );
}

function GeometricShapes({ isMobile }: { isMobile: boolean }) {
  const group = useRef<THREE.Group>(null!);

  useFrame(() => {
    if (isMobile) return; // Disable heavy movement on mobile
    const scroll = window.scrollY;
    group.current.position.z = THREE.MathUtils.lerp(group.current.position.z, scroll * 0.01, 0.05);
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, scroll * 0.001, 0.05);
    group.current.position.y = THREE.MathUtils.lerp(group.current.position.y, scroll * 0.002, 0.05);
  });

  return (
    <group ref={group}>
      <Float speed={2} rotationIntensity={isMobile ? 0.2 : 1} floatIntensity={isMobile ? 0.5 : 2}>
        <Sphere args={[1, 64, 64]} position={[-4, 3, -6]}>
          <MeshDistortMaterial
            color="#6E5A8C"
            speed={isMobile ? 1 : 3}
            distort={0.4}
            radius={1}
            opacity={0.2}
            transparent
            metalness={0.8}
            roughness={0.2}
          />
        </Sphere>
      </Float>
      <Float speed={1.5} rotationIntensity={isMobile ? 0.1 : 0.5} floatIntensity={isMobile ? 0.2 : 1}>
        <Sphere args={[2, 64, 64]} position={[5, -3, -8]}>
          <MeshDistortMaterial
            color="#2C1E3F"
            speed={isMobile ? 0.5 : 2}
            distort={0.5}
            radius={1}
            opacity={0.25}
            transparent
            metalness={0.9}
            roughness={0.1}
          />
        </Sphere>
      </Float>
    </group>
  );
}

function Rig({ isMobile, isTablet }: { isMobile: boolean, isTablet: boolean }) {
  const { camera, mouse } = useThree();
  const vec = new THREE.Vector3();

  useFrame(() => {
    if (isMobile) {
      // Very minimal movement on mobile
      camera.position.lerp(vec.set(mouse.x * 0.1, - (window.scrollY * 0.0005) + (mouse.y * 0.1), 7), 0.05);
      camera.lookAt(0, 0, 0);
      return;
    }

    const scroll = window.scrollY;
    const zScale = isTablet ? 0.7 : 1;
    const targetZ = (7 - (scroll * 0.002)) * zScale;
    const targetY = -(scroll * 0.003) + (mouse.y * 0.5);
    const targetX = mouse.x * 0.5;

    camera.position.lerp(vec.set(targetX, targetY, Math.max(targetZ, 3)), 0.05);
    camera.lookAt(0, 0, 0);
  });

  return null;
}

export default function Scene() {
  const { isMobile, isTablet } = useDeviceType();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 -z-10 bg-[#fdfcff]">
      <Canvas
        camera={{ position: [0, 0, 7], fov: 45 }}
        gl={{ antialias: !isMobile, alpha: true, stencil: false, depth: true }}
        dpr={isMobile ? [1, 1.5] : [1, 2]}
      >
        <ambientLight intensity={0.4} />
        <spotLight position={[20, 30, 10]} angle={0.3} penumbra={1} intensity={2} color="#9F81B9" />
        <pointLight position={[-20, -30, -10]} intensity={1} color="#C0A8D1" />

        {/* Responsive Particle Count */}
        <Particles
          count={isMobile ? 1500 : 3000}
          size={isMobile ? 0.02 : 0.015}
          color="#6E5A8C"
          speed={isMobile ? 0.8 : 1.5}
          range={isMobile ? 10 : 15}
        />

        {!isMobile && (
          <Particles
            count={isTablet ? 600 : 1000}
            size={0.06}
            color="#2C1E3F"
            speed={0.5}
            range={30}
          />
        )}

        <GeometricShapes isMobile={isMobile} />
        <CelebratoryParticles />
        <Rig isMobile={isMobile} isTablet={isTablet} />

        <fog attach="fog" args={['#fdfcff', 10, isMobile ? 20 : 25]} />
        <Environment preset="studio" />
      </Canvas>
    </div>
  );
}
