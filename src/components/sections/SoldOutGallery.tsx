'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CinematicText from '@/components/ui/CinematicText';
import { motion } from 'framer-motion';
import { useDeviceType } from '@/hooks/useMediaQuery';

gsap.registerPlugin(ScrollTrigger);

const GALLERY_ITEMS = [
    { id: 1, location: 'LONDON', image: '/images/London.jpeg', zDesktop: 100, zMobile: 0 },
    { id: 2, location: 'DUBAI', image: '/images/Dubai.jpeg', zDesktop: -50, zMobile: 0 },
    { id: 3, location: 'BALI', image: '/images/BALI.jpeg', zDesktop: 150, zMobile: 0 },
    { id: 4, location: 'IBIZA', image: '/images/IBIZA.jpeg', zDesktop: -100, zMobile: 0 },
    { id: 5, location: 'TULUM', image: '/images/TULUM.jpeg', zDesktop: 50, zMobile: 0 },
    { id: 6, location: 'USA', image: '/images/USA.jpg', zDesktop: -150, zMobile: 0 },
    { id: 7, location: 'MIAMI', image: '/images/Miami.jpg', zDesktop: 75, zMobile: 0 },
    { id: 8, location: 'AFRICA', image: '/images/Africa.jpg', zDesktop: -25, zMobile: 0 },
    { id: 9, location: 'AUSTRALIA', image: '/images/Australia.jpg', zDesktop: 125, zMobile: 0 },
];

export default function SoldOutGallery() {
    const containerRef = useRef<HTMLDivElement>(null);
    const itemsRef = useRef<(HTMLDivElement | null)[]>([]);
    const { isMobile, isTablet } = useDeviceType();

    useEffect(() => {
        const ctx = gsap.context(() => {
            itemsRef.current.forEach((item, i) => {
                if (!item) return;
                const zValue = isMobile ? GALLERY_ITEMS[i].zMobile : (isTablet ? GALLERY_ITEMS[i].zDesktop * 0.5 : GALLERY_ITEMS[i].zDesktop);

                gsap.from(item, {
                    scrollTrigger: {
                        trigger: item,
                        start: 'top 100%',
                        toggleActions: 'play none none reverse',
                    },
                    z: isMobile ? 0 : zValue - 200,
                    y: isMobile ? 50 : 150,
                    opacity: 0,
                    scale: isMobile ? 0.9 : 0.7,
                    duration: isMobile ? 1 : 2,
                    delay: (i % 3) * 0.15,
                    ease: 'expo.out',
                });
            });
        }, containerRef);

        return () => ctx.revert();
    }, [isMobile, isTablet]);

    return (
        <section id="past-events" ref={containerRef} className="section-padding relative flex flex-col items-center [perspective:1400px]">
            <div className="text-center mb-16 md:mb-24 [transform-style:preserve-3d]">
                <motion.span
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="text-3xl md:text-4xl font-black tracking-[0.6em] text-accent uppercase mb-10 block"
                >
                    SOLD OUT EXPERIENCES
                </motion.span>
                <CinematicText
                    text='"Thousands United. One Frequency."'
                    className="text-balance text-center italic block"
                />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10 max-w-7xl w-full [transform-style:preserve-3d]">
                {GALLERY_ITEMS.map((item, i) => (
                    <div
                        key={i}
                        ref={(el) => { itemsRef.current[i] = el }}
                        style={{ transform: !isMobile ? `translateZ(${isTablet ? item.zDesktop * 0.5 : item.zDesktop}px)` : 'none' }}
                        className="group relative aspect-[4/5] rounded-[2rem] md:rounded-[2.5rem] overflow-hidden glass border border-white/10 [transform-style:preserve-3d]"
                    >
                        <Image
                            src={item.image}
                            alt={item.location}
                            fill
                            className="object-cover transition-all duration-1000 group-hover:scale-110 opacity-70 group-hover:opacity-100"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700 flex flex-col justify-end p-6 md:p-8">
                            <p className="text-white font-black tracking-[0.3em] text-[8px] md:text-[10px] uppercase mb-2 opacity-60">PAST EVENT</p>
                            <p className="text-white text-lg md:text-xl font-bold tracking-widest uppercase">{item.location}</p>
                        </div>

                        <motion.div
                            animate={{ y: isMobile ? 0 : [0, -5, 0] }}
                            transition={{ duration: 4, repeat: Infinity, delay: i * 0.5 }}
                            className="absolute top-4 left-4 md:top-6 md:left-6 px-3 py-1.5 md:px-4 md:py-2 bg-accent/90 backdrop-blur-xl text-white text-[8px] md:text-[10px] font-black rounded-full tracking-widest shadow-2xl"
                        >
                            {item.location.split(' ')[0]}
                        </motion.div>
                    </div>
                ))}
            </div>
        </section>
    );
}
