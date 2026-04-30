'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useDeviceType } from '@/hooks/useMediaQuery';

export default function CelebratoryParticles() {
    const { isMobile } = useDeviceType();
    const burstRef = useRef<THREE.Points>(null!);
    const sparklesRef = useRef<THREE.Points>(null!);

    // Burst Particles (Initial Explosion)
    const burstCount = isMobile ? 600 : 1200;
    // eslint-disable-next-line react-hooks/purity
    const burstPositions = useMemo(() => {
        const pos = new Float32Array(burstCount * 3);
        const rand = () => Math.random() - 0.5;
        for (let i = 0; i < burstCount; i++) {
            pos[i * 3] = rand() * 2;
            pos[i * 3 + 1] = rand() * 2;
            pos[i * 3 + 2] = rand() * 2;
        }
        return pos;
    }, [burstCount]);

    // eslint-disable-next-line react-hooks/purity
    const burstColors = useMemo(() => {
        const colors = new Float32Array(burstCount * 3);
        const color1 = new THREE.Color("#9F81B9"); // Indigo
        const color2 = new THREE.Color("#F5EFE0"); // Champagne
        for (let i = 0; i < burstCount; i++) {
            const mix = Math.random();
            const color = mix > 0.5 ? color1 : color2;
            colors[i * 3] = color.r;
            colors[i * 3 + 1] = color.g;
            colors[i * 3 + 2] = color.b;
        }
        return colors;
    }, [burstCount]);

    // eslint-disable-next-line react-hooks/purity
    const burstVelocities = useMemo(() => {
        const v = new Float32Array(burstCount * 3);
        for (let i = 0; i < burstCount; i++) {
            const angle = Math.random() * Math.PI * 2;
            const phi = Math.acos(2 * Math.random() - 1);
            const speed = 0.08 + Math.random() * 0.25;
            v[i * 3] = Math.sin(phi) * Math.cos(angle) * speed;
            v[i * 3 + 1] = Math.sin(phi) * Math.sin(angle) * speed;
            v[i * 3 + 2] = Math.cos(phi) * speed;
        }
        return v;
    }, [burstCount]);

    const velocityRef = useRef(burstVelocities);

    // Rising Sparkles
    const sparkleCount = isMobile ? 150 : 400;
    // eslint-disable-next-line react-hooks/purity
    const sparklePositions = useMemo(() => {
        const pos = new Float32Array(sparkleCount * 3);
        for (let i = 0; i < sparkleCount; i++) {
            pos[i * 3] = (Math.random() - 0.5) * 20;
            pos[i * 3 + 1] = (Math.random() - 1.5) * 15;
            pos[i * 3 + 2] = (Math.random() - 0.5) * 15;
        }
        return pos;
    }, [sparkleCount]);

    useFrame((state) => {
        const time = state.clock.getElapsedTime();

        // Animate Burst
        if (burstRef.current) {
            const positions = burstRef.current.geometry.attributes.position.array as Float32Array;
            const v = velocityRef.current;
            for (let i = 0; i < burstCount; i++) {
                positions[i * 3] += v[i * 3];
                positions[i * 3 + 1] += v[i * 3 + 1];
                positions[i * 3 + 2] += v[i * 3 + 2];

                // Add subtle gravity/drag (using refs to avoid immutability warning)
                v[i * 3] *= 0.97;
                v[i * 3 + 1] *= 0.97;
                v[i * 3 + 2] *= 0.97;
            }
            burstRef.current.geometry.attributes.position.needsUpdate = true;
            (burstRef.current.material as THREE.PointsMaterial).opacity = THREE.MathUtils.lerp(
                (burstRef.current.material as THREE.PointsMaterial).opacity,
                0,
                0.005
            );
        }

        // Animate Sparkles
        if (sparklesRef.current) {
            const positions = sparklesRef.current.geometry.attributes.position.array as Float32Array;
            for (let i = 0; i < sparkleCount; i++) {
                // Rise up
                positions[i * 3 + 1] += 0.025 + Math.random() * 0.03;
                // Wiggle
                positions[i * 3] += Math.sin(time + i) * 0.02;

                // Reset if too high
                if (positions[i * 3 + 1] > 15) {
                    positions[i * 3 + 1] = -15;
                    positions[i * 3] = (Math.random() - 0.5) * 20;
                }
            }
            sparklesRef.current.geometry.attributes.position.needsUpdate = true;
            sparklesRef.current.rotation.y = time * 0.15;
        }
    });

    return (
        <group>
            {/* Burst Particles */}
            <points ref={burstRef}>
                <bufferGeometry>
                    <bufferAttribute
                        attach="attributes-position"
                        args={[burstPositions, 3]}
                        count={burstPositions.length / 3}
                        array={burstPositions}
                        itemSize={3}
                    />
                    <bufferAttribute
                        attach="attributes-color"
                        args={[burstColors, 3]}
                        count={burstColors.length / 3}
                        array={burstColors}
                        itemSize={3}
                    />
                </bufferGeometry>
                <pointsMaterial
                    size={0.08}
                    vertexColors
                    transparent
                    opacity={1}
                    blending={THREE.AdditiveBlending}
                    depthWrite={false}
                />
            </points>

            {/* Micro Rising Sparkles */}
            <points ref={sparklesRef}>
                <bufferGeometry>
                    <bufferAttribute
                        attach="attributes-position"
                        args={[sparklePositions, 3]}
                        count={sparklePositions.length / 3}
                        array={sparklePositions}
                        itemSize={3}
                    />
                </bufferGeometry>
                <pointsMaterial
                    size={0.04}
                    color="#F5EFE0" // Subtle champagne-gold/white
                    transparent
                    opacity={0.7}
                    blending={THREE.AdditiveBlending}
                    depthWrite={false}
                />
            </points>
        </group>
    );
}
