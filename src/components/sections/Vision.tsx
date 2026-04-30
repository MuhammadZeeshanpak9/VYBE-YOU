'use client';

import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CinematicText from '@/components/ui/CinematicText';
import { motion } from 'framer-motion';
import { useDeviceType } from '@/hooks/useMediaQuery';

gsap.registerPlugin(ScrollTrigger);

export default function Vision() {
    const containerRef = useRef<HTMLDivElement>(null);
    const descRef = useRef<HTMLParagraphElement>(null);
    const { isMobile } = useDeviceType();

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(descRef.current, {
                scrollTrigger: {
                    trigger: descRef.current,
                    start: 'top 90%',
                    toggleActions: 'play none none reverse',
                },
                y: isMobile ? 20 : 30,
                opacity: 0,
                filter: isMobile ? 'none' : 'blur(10px)',
                duration: isMobile ? 1 : 1.5,
                ease: 'power3.out',
            });
        }, containerRef);

        return () => ctx.revert();
    }, [isMobile]);

    return (
        <section ref={containerRef} id="vision" className="section-padding relative min-h-[70vh] flex flex-col items-center justify-center overflow-hidden [perspective:1400px]">
            <div className="max-w-4xl w-full text-center [transform-style:preserve-3d]">
                <motion.span
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="text-3xl md:text-4xl font-black tracking-[0.6em] text-accent uppercase mb-8 md:mb-12 block"
                >
                    THE VISION
                </motion.span>

                <div className="mb-8 md:mb-12">
                    <CinematicText
                        text="More Than a Festival."
                        className="text-foreground block mb-2"
                    />
                    <CinematicText
                        text="A Global Awakening."
                        className="text-accent block"
                        delay={0.3}
                    />
                </div>

                <p ref={descRef} className="text-[clamp(1rem,4vw,1.5rem)] text-foreground/60 leading-relaxed font-medium max-w-3xl mx-auto px-4">
                    We empower and inspire you to discover your inner truth and shift from entertainment to transformation.
                    Experience a world where every connection leads to meaningful conversation and personal growth.
                </p>
            </div>

            {!isMobile && (
                <motion.div
                    animate={{ opacity: [0.1, 0.2, 0.1], scale: [1, 1.2, 1] }}
                    transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 bg-accent/5 blur-[120px] -z-10"
                />
            )}
        </section>
    );
}
