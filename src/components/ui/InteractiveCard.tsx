'use client';

import React from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useDeviceType } from '@/hooks/useMediaQuery';

interface Props {
    children: React.ReactNode;
    className?: string;
    intensity?: number;
    zDepth?: number;
}

export default function InteractiveCard({ children, className = '', intensity = 20, zDepth = 50 }: Props) {
    const { isMobile, isTablet } = useDeviceType();
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x, { stiffness: 150, damping: 20 });
    const mouseYSpring = useSpring(y, { stiffness: 150, damping: 20 });

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], [intensity, -intensity]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], [-intensity, intensity]);

    // Adjusted depth for tablet/mobile
    const currentZDepth = isMobile ? 0 : (isTablet ? zDepth * 0.7 : zDepth);
    const shadowSpread = useTransform(mouseXSpring, [-0.5, 0.5], [20, 40]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (isMobile) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;

        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            animate={{
                y: isMobile ? 0 : [0, -10, 0], // Disable drift on mobile for performance
            }}
            transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut"
            }}
            style={{
                rotateX: isMobile ? 0 : rotateX,
                rotateY: isMobile ? 0 : rotateY,
                transformStyle: isMobile ? 'flat' : 'preserve-3d',
            }}
            className={`relative group ${className}`}
        >
            <motion.div
                style={{
                    transform: isMobile ? 'none' : `translateZ(${currentZDepth}px)`,
                    transformStyle: isMobile ? 'flat' : 'preserve-3d',
                    boxShadow: isMobile ? 'none' : `0 ${shadowSpread}px 50px -12px rgba(159, 129, 185, 0.1)`
                }}
                whileHover={!isMobile ? {
                    scale: 1.03,
                    translateZ: currentZDepth * 2,
                } : undefined}
                whileTap={isMobile ? { scale: 0.98 } : undefined} // Scale on tap for mobile
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
                className="h-full w-full rounded-[inherit] overflow-hidden"
            >
                {!isMobile && (
                    <>
                        <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/5 transition-colors duration-500 -z-10" />
                        <div className="absolute -inset-[1px] bg-gradient-to-br from-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-[inherit] -z-20" />
                    </>
                )}
                {children}
            </motion.div>
        </motion.div>
    );
}
