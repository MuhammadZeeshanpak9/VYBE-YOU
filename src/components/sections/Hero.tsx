'use client';

import { motion } from 'framer-motion';
import InteractiveCard from '@/components/ui/InteractiveCard';
import CinematicText from '@/components/ui/CinematicText';
import Image from 'next/image';
import { useRef } from 'react';
import { useDeviceType } from '@/hooks/useMediaQuery';

export default function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { isMobile } = useDeviceType();

    return (
        <section ref={containerRef} className="relative min-h-[100svh] flex flex-col items-center justify-center pt-20 px-4 overflow-hidden [perspective:1400px] md:[perspective:1200px] sm:[perspective:800px] [transform-style:preserve-3d]">
            {/* Celebratory Light Burst / Glow Pulse */}
            <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{
                    opacity: [0, 0.4, 0.2],
                    scale: [0.5, 1.2, 1],
                }}
                transition={{ duration: 3, ease: "easeOut" }}
                className="absolute top-[30%] left-1/2 -translate-x-1/2 w-full max-w-3xl aspect-square bg-accent/20 rounded-full blur-[120px] -z-10 pointer-events-none"
            />

            <div className="text-center z-10 [transform-style:preserve-3d] max-w-[90vw] md:max-w-6xl w-full">
                <CinematicText
                    text="VYBE + YOU"
                    isHero
                    className="text-[clamp(4rem,15vw,10rem)] font-black tracking-[-0.06em] text-foreground mb-4 uppercase leading-[0.85]"
                />

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 1 }}
                    className="flex items-center justify-center gap-4 mb-8"
                >
                    <div className="h-[1px] w-8 md:w-16 bg-foreground/20"></div>
                    <p className="text-[clamp(0.7rem,2vw,1.1rem)] font-black tracking-[0.5em] text-accent uppercase">
                        CELEBRATING MYSELF
                    </p>
                    <div className="h-[1px] w-8 md:w-16 bg-foreground/20"></div>
                </motion.div>

                <CinematicText
                    text='"The World&apos;s #1 Self Development & Mental Wellness Festival"'
                    delay={0.5}
                    className="text-[clamp(1.25rem,4vw,2.2rem)] font-bold text-foreground/90 max-w-4xl mx-auto mb-10 text-pretty leading-tight block px-4"
                />

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.5, duration: 0.8 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mb-16"
                >
                    <motion.button
                        whileHover={!isMobile ? { scale: 1.05, z: 20 } : undefined}
                        whileTap={{ scale: 0.95 }}
                        className="w-full sm:w-auto px-10 py-4 bg-accent text-white font-bold tracking-widest rounded-full shadow-2xl shadow-accent/40 hover:bg-accent/90 transition-all text-xs"
                    >
                        Get Tickets
                    </motion.button>
                    <motion.button
                        whileHover={!isMobile ? { scale: 1.05, z: 10 } : undefined}
                        whileTap={{ scale: 0.95 }}
                        className="w-full sm:w-auto px-10 py-4 bg-transparent border border-foreground/10 text-foreground font-bold tracking-widest rounded-full hover:bg-foreground/5 transition-all underline underline-offset-8 text-xs"
                    >
                        Join The Movement
                    </motion.button>
                </motion.div>
            </div>

            <motion.div
                initial={{ opacity: 0, z: isMobile ? -50 : -100 }}
                animate={{ opacity: 1, z: 0 }}
                transition={{ delay: 2, duration: 1.5, ease: "easeOut" }}
                className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10 w-full max-w-6xl px-4 mt-6 [perspective:1400px] [transform-style:preserve-3d]"
            >
                <InteractiveCard className="hidden md:block w-[28%] aspect-[4/5] rounded-3xl overflow-hidden glass" intensity={15} zDepth={40}>
                    <Image src="/images/Hero_1.2.jpeg" alt="Festival" fill className="object-cover object-top opacity-70 group-hover:opacity-100 transition-opacity duration-700" />
                </InteractiveCard>

                <InteractiveCard className="w-full md:w-[40%] aspect-[4/5] md:-mt-16 rounded-3xl overflow-hidden glass border-2 border-accent/20 shadow-2xl" intensity={20} zDepth={isMobile ? 0 : 80}>
                    <Image src="/images/Hero_1.1.jpeg" alt="Unity Frequency" fill className="object-cover object-top" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end justify-center pb-6 md:pb-10">
                        <p className="text-white font-bold tracking-[0.6em] text-[10px] uppercase">Unity Frequency</p>
                    </div>
                </InteractiveCard>

                <InteractiveCard className="hidden md:block w-[28%] aspect-[4/5] rounded-3xl overflow-hidden glass" intensity={15} zDepth={40}>
                    <Image src="/images/right.jpeg" alt="Meditation" fill className="object-cover object-top opacity-70 group-hover:opacity-100 transition-opacity duration-700" />
                </InteractiveCard>
            </motion.div>

            {!isMobile && (
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-40"
                >
                    <p className="text-[8px] font-black tracking-[0.5em] uppercase">Deep Scroll</p>
                    <div className="w-[1px] h-12 bg-gradient-to-b from-foreground to-transparent"></div>
                </motion.div>
            )}
        </section>
    );
}
