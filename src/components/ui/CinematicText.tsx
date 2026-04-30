'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { useDeviceType } from '@/hooks/useMediaQuery';

interface Props {
    text: string;
    className?: string;
    isHero?: boolean;
    delay?: number;
}

export default function CinematicText({ text, className = '', isHero = false, delay = 0 }: Props) {
    const containerRef = useRef<HTMLDivElement>(null);
    const { isMobile } = useDeviceType();
    const chars = text.split('');

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end start"]
    });

    // Desktop/Tablet motion: Move backward in Z on scroll
    const yTranslate = useTransform(scrollYProgress, [0, 1], [0, isMobile ? -50 : -200]);
    const zTranslate = useTransform(scrollYProgress, [0, 1], [0, isMobile ? 0 : -300]); // Push back into depth
    const blurValue = useTransform(scrollYProgress, [0, 0.5], [0, isMobile ? 8 : 12]);
    const opacityValue = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
    const rotateXValue = useTransform(scrollYProgress, [0, 1], [0, isMobile ? 0 : -20]);

    return (
        <motion.div
            ref={containerRef}
            initial={{ z: isMobile ? 0 : -200, opacity: 0 }}
            animate={{ z: 0, opacity: 1 }}
            transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
            style={{
                y: yTranslate,
                z: zTranslate,
                filter: `blur(${blurValue}px)`,
                opacity: opacityValue,
                rotateX: rotateXValue,
                transformStyle: isMobile ? 'flat' : 'preserve-3d',
            }}
            className={`relative inline-block ${className}`}
        >
            {chars.map((char, i) => (
                <motion.span
                    key={i}
                    initial={{
                        y: isMobile ? 40 : 100,
                        z: isMobile ? 0 : 50,
                        rotateX: isMobile ? 0 : 60,
                        opacity: 0,
                        filter: isMobile ? 'blur(4px)' : 'blur(15px)'
                    }}
                    whileInView={{
                        y: 0,
                        z: 0,
                        rotateX: 0,
                        opacity: 1,
                        filter: 'blur(0px)'
                    }}
                    viewport={{ once: true }}
                    transition={{
                        duration: isMobile ? 0.8 : 1.5,
                        delay: delay + (i * (isMobile ? 0.02 : 0.04)),
                        ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-block"
                    style={{ whiteSpace: char === ' ' ? 'pre' : 'normal' }}
                >
                    {char}
                </motion.span>
            ))}

            {/* Celebratory Glow Pulse for Hero */}
            {isHero && !isMobile && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: [0, 0.5, 0.3], scale: [0.8, 1.2, 1] }}
                    transition={{ duration: 4, delay: 0.5, ease: "easeOut" }}
                    className="absolute inset-0 bg-accent/30 blur-[100px] -z-10"
                />
            )}

            {!isHero && !isMobile && (
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: [0, 0.8, 0] }}
                    transition={{ duration: 0.3, delay: delay + 0.8 }}
                    className="absolute inset-0 bg-accent/20 blur-xl -z-10"
                />
            )}
        </motion.div>
    );
}
