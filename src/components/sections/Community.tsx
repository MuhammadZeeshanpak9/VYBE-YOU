'use client';

import { motion } from 'framer-motion';
import CinematicText from '@/components/ui/CinematicText';
import { useDeviceType } from '@/hooks/useMediaQuery';

export default function Community() {
    const { isMobile } = useDeviceType();

    return (
        <section id="community" className="section-padding flex flex-col items-center [perspective:1400px]">
            <div className="text-center mb-16 md:mb-20 [transform-style:preserve-3d]">
                <motion.span
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="text-3xl md:text-4xl font-black tracking-[0.6em] text-accent uppercase mb-8 md:mb-12 block"
                >
                    JOIN THE COMMUNITY
                </motion.span>
                <CinematicText
                    text="Join the Community"
                    className="text-foreground"
                />
            </div>

            <motion.div
                initial={{ y: 50, opacity: 0, scale: 0.95 }}
                whileInView={{ y: 0, opacity: 1, scale: 1 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="glass p-8 md:p-12 lg:p-16 rounded-[3rem] md:rounded-[4rem] max-w-3xl w-full border border-white/20 relative overflow-hidden"
            >
                <div className="absolute inset-0 bg-gradient-to-tr from-accent/5 to-transparent -z-10" />

                <form className="space-y-6 md:space-y-8 relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                        <InputField label="Name" type="text" placeholder="Your Name" />
                        <InputField label="Email" type="email" placeholder="email@example.com" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
                        <InputField label="Country" type="text" placeholder="Your Country" />
                        <div className="flex flex-col gap-2 md:gap-3">
                            <label className="text-xs md:text-sm font-black tracking-[0.3em] text-accent uppercase ml-4 md:ml-6 group-focus-within:-translate-y-1 transition-transform">Interest</label>
                            <select className="bg-white/40 backdrop-blur-md border border-white/20 rounded-full px-6 md:px-8 py-4 md:py-5 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-accent/40 appearance-none cursor-pointer transition-all hover:bg-white/60">
                                <option>Attendee</option>
                                <option>Partner</option>
                                <option>Artist</option>
                                <option>Sponsor</option>
                            </select>
                        </div>
                    </div>

                    <motion.button
                        whileHover={!isMobile ? { scale: 1.02, y: -5, boxShadow: '0 20px 40px rgba(159, 129, 185, 0.4)' } : undefined}
                        whileTap={{ scale: 0.98 }}
                        className="w-full py-8 md:py-10 bg-accent text-white font-black tracking-[0.4em] md:tracking-[0.5em] text-2xl md:text-3xl uppercase rounded-full shadow-[0_15px_30px_rgba(159,129,185,0.2)] hover:bg-accent/90 transition-all mt-6 md:mt-8"
                    >
                        Join The Movement
                    </motion.button>
                </form>
            </motion.div>
        </section>
    );
}

function InputField({ label, type, placeholder }: { label: string; type: string; placeholder: string }) {
    return (
        <div className="flex flex-col gap-2 md:gap-3 group">
            <label className="text-xs md:text-sm font-black tracking-[0.3em] text-accent uppercase ml-4 md:ml-6 transition-transform group-focus-within:-translate-y-1">{label}</label>
            <input
                type={type}
                placeholder={placeholder}
                className="bg-white/40 backdrop-blur-md border border-white/20 rounded-full px-6 md:px-8 py-4 md:py-5 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-accent/40 transition-all hover:bg-white/60 placeholder:text-foreground/20 group-focus-within:bg-white/80"
            />
        </div>
    );
}
