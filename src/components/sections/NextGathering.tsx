'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import CinematicText from '@/components/ui/CinematicText';
import { useDeviceType } from '@/hooks/useMediaQuery';

export default function NextGathering() {
    const [timeLeft, setTimeLeft] = useState({
        days: '03',
        hours: '22',
        minutes: '47',
        seconds: '00',
    });
    const { isMobile } = useDeviceType();

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(prev => {
                const secs = (parseInt(prev.seconds) - 1 + 60) % 60;
                return { ...prev, seconds: secs.toString().padStart(2, '0') };
            });
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <section id="location" className="section-padding flex flex-col items-center [perspective:1400px]">
            <div className="text-center mb-16 md:mb-24 [transform-style:preserve-3d]">
                <motion.span
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="text-3xl md:text-4xl font-black tracking-[0.6em] text-accent uppercase mb-8 md:mb-12 block"
                >
                    LOCATION & DATES
                </motion.span>
                <CinematicText
                    text="The Next Gathering"
                    className="text-foreground"
                />
            </div>

            <motion.div
                initial={{ z: isMobile ? 0 : -100, opacity: 0, rotateX: isMobile ? 0 : 10 }}
                whileInView={{ z: 0, opacity: 1, rotateX: 0 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                animate={{
                    scale: [1, 1.01, 1],
                    boxShadow: [
                        '0 0 0px rgba(159, 129, 185, 0)',
                        '0 0 80px rgba(159, 129, 185, 0.15)',
                        '0 0 0px rgba(159, 129, 185, 0)'
                    ]
                }}
                className="glass p-8 md:p-16 lg:p-24 rounded-[3rem] md:rounded-[4rem] max-w-6xl w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-12 border border-white/20 relative overflow-hidden"
            >
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 via-transparent to-accent/5 -z-10" />

                <div className="flex flex-col gap-3 md:gap-4">
                    <span className="text-[9px] md:text-[10px] font-black tracking-[0.4em] text-accent uppercase">City</span>
                    <p className="text-3xl md:text-4xl font-black tracking-tight text-foreground/80">Dubai</p>
                    <div className="w-10 md:w-12 h-[2px] bg-accent/20" />
                </div>

                <div className="flex flex-col gap-3 md:gap-4">
                    <span className="text-[9px] md:text-[10px] font-black tracking-[0.4em] text-accent uppercase">Venue</span>
                    <p className="text-3xl md:text-4xl font-black tracking-tight text-foreground/80">Jumeirah Beach</p>
                    <div className="w-10 md:w-12 h-[2px] bg-accent/20" />
                </div>

                <div className="flex flex-col gap-3 md:gap-4">
                    <span className="text-[9px] md:text-[10px] font-black tracking-[0.4em] text-accent uppercase">Dates</span>
                    <p className="text-3xl md:text-4xl font-black tracking-tight text-foreground/80">October 2028</p>
                    <div className="w-10 md:w-12 h-[2px] bg-accent/20" />
                </div>

                <div className="flex flex-col gap-6">
                    <div className="flex gap-6 justify-start sm:justify-start">
                        <TimeUnit value={timeLeft.days} label="DAYS" />
                        <TimeUnit value={timeLeft.hours} label="HRS" />
                        <TimeUnit value={timeLeft.minutes} label="MINS" />
                    </div>
                </div>
            </motion.div>
        </section>
    );
}

function TimeUnit({ value, label }: { value: string; label: string }) {
    return (
        <div className="flex flex-col items-center">
            <motion.div
                key={value}
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="text-3xl md:text-5xl font-black text-accent tabular-nums tracking-tighter"
            >
                {value}
            </motion.div>
            <div className="text-[8px] md:text-[10px] font-black tracking-[0.2em] text-foreground/30 mt-1 md:mt-2">{label}</div>
        </div>
    );
}
