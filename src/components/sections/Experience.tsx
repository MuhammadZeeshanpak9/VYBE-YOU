'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Music4, Brain, Flower, Rocket, Handshake } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import InteractiveCard from '@/components/ui/InteractiveCard';
import CinematicText from '@/components/ui/CinematicText';
import { useDeviceType } from '@/hooks/useMediaQuery';

gsap.registerPlugin(ScrollTrigger);

const EXPERIENCES = [
    { title: 'Music & Frequencies', desc: 'Immersive beats, vibrant healing, high-energy performances.', icon: Music4 },
    { title: 'Mental Wellness & Growth', desc: 'Workshops, transformational talks, wisdom sessions.', icon: Brain },
    { title: 'Healing & Mindfulness', desc: 'Breathwork, meditation zones, holistic sessions.', icon: Flower },
    { title: 'Innovation & Conscious Creations', desc: 'Purpose-driven, entrepreneurship & global impact panels.', icon: Rocket },
    { title: 'Community & Global Impact', desc: 'Networking, collaborations, global movement building.', icon: Handshake },
];

export default function Experience() {
    const containerRef = useRef<HTMLDivElement>(null);
    const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
    const { isMobile, isTablet } = useDeviceType();

    useEffect(() => {
        const ctx = gsap.context(() => {
            cardsRef.current.forEach((card, i) => {
                if (!card) return;
                gsap.from(card, {
                    scrollTrigger: {
                        trigger: card,
                        start: 'top 95%',
                        toggleActions: 'play none none reverse',
                    },
                    z: isMobile ? 0 : (isTablet ? -80 : (i % 2 === 0 ? -150 : -80)),
                    opacity: 0,
                    scale: 0.8,
                    duration: isMobile ? 1 : 1.5,
                    delay: isMobile ? 0.05 : i * 0.1,
                    ease: 'power3.out',
                });
            });
        }, containerRef);

        return () => ctx.revert();
    }, [isMobile, isTablet]);

    return (
        <section id="experience" ref={containerRef} className="section-padding relative flex flex-col items-center [perspective:1400px]">
            <div className="text-center mb-16 md:mb-24 [transform-style:preserve-3d]">
                <motion.span
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="text-3xl md:text-4xl font-black tracking-[0.6em] text-accent uppercase mb-10 block"
                >
                    THE EXPERIENCE
                </motion.span>
                <CinematicText
                    text="The Experience"
                    className="text-foreground"
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-6xl w-full [transform-style:preserve-3d]">
                {EXPERIENCES.map((exp, i) => (
                    <div
                        key={exp.title}
                        ref={(el) => { cardsRef.current[i] = el }}
                        className={`${i >= 3 ? 'lg:col-span-1' : ''} h-full [transform-style:preserve-3d]`}
                    >
                        <InteractiveCard intensity={15} zDepth={isMobile ? 0 : 50} className="h-full rounded-[2rem] md:rounded-[2.5rem]">
                            <div className="glass p-8 md:p-10 rounded-[2rem] md:rounded-[2.5rem] h-full border border-accent/10 hover:border-accent/30 transition-all duration-500 group relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 blur-3xl group-hover:bg-accent/10 transition-colors" />
                                <div className="w-14 h-14 md:w-16 md:h-16 bg-accent/10 rounded-2xl flex items-center justify-center mb-6 md:mb-8 text-accent group-hover:bg-accent group-hover:text-white transition-all duration-700 shadow-xl group-hover:shadow-accent/40">
                                    <exp.icon size={28} />
                                </div>
                                <h3 className="text-xl md:text-2xl font-black mb-4 tracking-tight group-hover:text-accent transition-colors">{exp.title}</h3>
                                <p className="text-sm md:text-base text-foreground/60 leading-relaxed font-medium group-hover:text-foreground/80 transition-colors">{exp.desc}</p>
                                <div className="mt-8 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-x-2 group-hover:translate-x-0">
                                    <span className="text-[10px] font-black tracking-widest text-accent uppercase">Explore Deeply</span>
                                    <div className="w-8 h-[1px] bg-accent" />
                                </div>
                            </div>
                        </InteractiveCard>
                    </div>
                ))}
            </div>
        </section>
    );
}
