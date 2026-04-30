'use client';

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import CinematicText from '@/components/ui/CinematicText';
import InteractiveCard from '@/components/ui/InteractiveCard';
import { useDeviceType } from '@/hooks/useMediaQuery';

export default function Collaborators() {
    const { isMobile } = useDeviceType();
    const formRef = useRef<HTMLDivElement>(null);
    const [applicantType, setApplicantType] = useState('Creator');
    const [isSubmitted, setIsSubmitted] = useState(false);

    const scrollToForm = (type: string) => {
        setApplicantType(type);
        formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitted(true);
        setTimeout(() => setIsSubmitted(false), 5000);
    };

    return (
        <section id="collaborators" className="section-padding relative flex flex-col items-center [perspective:1400px]">
            {/* 1. SECTION INTRO */}
            <div className="text-center mb-16 md:mb-24 [transform-style:preserve-3d]">
                <motion.span
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="text-3xl md:text-4xl font-black tracking-[0.2em] text-accent uppercase mb-10 block"
                >
                    INNOVATION & CONSCIOUS CREATIONS
                </motion.span>
                <CinematicText
                    text="Collaborate. Showcase. Elevate."
                    className="text-foreground"
                />
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 1 }}
                    className="text-[clamp(1rem,3vw,1.4rem)] text-foreground/60 max-w-2xl mx-auto mt-6 px-4 font-medium"
                >
                    Invite speakers, brands, creators, collaborators, and partners to join the global movement.
                </motion.p>
            </div>

            {/* 2. TWO FLOATING 3D CARDS */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 max-w-5xl w-full mb-32 [transform-style:preserve-3d]">
                <InteractiveCard intensity={20} zDepth={isMobile ? 0 : 60} className="h-full rounded-[2.5rem]">
                    <div className="glass p-10 md:p-12 rounded-[2.5rem] border border-white/10 flex flex-col h-full group">
                        <h3 className="text-3xl font-black mb-6 group-hover:text-accent transition-colors">CREATORS</h3>
                        <p className="text-foreground/60 leading-relaxed mb-10 font-medium">
                            Speakers, healers, artists, sponsors, and community leaders shaping the experience.
                        </p>
                        <button
                            onClick={() => scrollToForm('Creator')}
                            className="mt-auto py-5 bg-foreground text-background font-black tracking-[0.2em] text-[10px] uppercase rounded-2xl hover:bg-accent hover:text-white transition-all shadow-xl"
                        >
                            Apply as Creator
                        </button>
                    </div>
                </InteractiveCard>

                <InteractiveCard intensity={20} zDepth={isMobile ? 0 : 60} className="h-full rounded-[2.5rem]">
                    <div className="glass p-10 md:p-12 rounded-[2.5rem] border border-white/10 flex flex-col h-full group">
                        <h3 className="text-3xl font-black mb-6 group-hover:text-accent transition-colors">COLLABORATORS</h3>
                        <p className="text-foreground/60 leading-relaxed mb-10 font-medium">
                            Brands and creators showcasing products, creations, and services at the event.
                        </p>
                        <button
                            onClick={() => scrollToForm('Collaborator')}
                            className="mt-auto py-5 bg-foreground text-background font-black tracking-[0.2em] text-[10px] uppercase rounded-2xl hover:bg-accent hover:text-white transition-all shadow-xl"
                        >
                            Apply as Collaborator
                        </button>
                    </div>
                </InteractiveCard>
            </div>

            {/* 3. APPLICATION FORM */}
            <div ref={formRef} className="max-w-4xl w-full [perspective:1400px]">
                <motion.div
                    initial={{ y: 50, opacity: 0, scale: 0.95 }}
                    whileInView={{ y: 0, opacity: 1, scale: 1 }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    className="glass p-8 md:p-16 rounded-[4rem] border border-white/20 relative overflow-hidden"
                >
                    <div className="absolute inset-0 bg-gradient-to-tr from-accent/5 to-transparent -z-10" />

                    {isSubmitted ? (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="text-center py-20"
                        >
                            <div className="w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-8 text-accent">
                                <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <h3 className="text-3xl font-black mb-4">Application Received!</h3>
                            <p className="text-foreground/60 font-medium">Our team will review your details and get back to you within 48 hours.</p>
                        </motion.div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-8 relative z-10 font-sans">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <InputField label="Full Name" type="text" placeholder="Your Name" required />
                                <InputField label="Email" type="email" placeholder="email@example.com" required />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <InputField label="Phone Number" type="tel" placeholder="+1 (555) 000-0000" />
                                <InputField label="Creations / Brand Name" type="text" placeholder="Your Brand" />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <InputField label="Website or Social Media" type="text" placeholder="https://" />
                                <InputField label="Country" type="text" placeholder="Your Country" />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="flex flex-col gap-3 group">
                                    <label className="text-xs md:text-sm font-black tracking-[0.3em] text-accent uppercase ml-6">Applicant Type</label>
                                    <select
                                        value={applicantType}
                                        onChange={(e) => setApplicantType(e.target.value)}
                                        className="bg-white/40 backdrop-blur-md border border-white/20 rounded-full px-8 py-5 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-accent/40 appearance-none cursor-pointer transition-all hover:bg-white/60 w-full"
                                    >
                                        <option value="Creator">Creator</option>
                                        <option value="Collaborator">Collaborator</option>
                                    </select>
                                </div>

                                <div className="flex flex-col gap-3 group">
                                    <label className="text-xs md:text-sm font-black tracking-[0.3em] text-accent uppercase ml-6">Category</label>
                                    <select className="bg-white/40 backdrop-blur-md border border-white/20 rounded-full px-8 py-5 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-accent/40 appearance-none cursor-pointer transition-all hover:bg-white/60 w-full">
                                        <option>Speaker</option>
                                        <option>Artist</option>
                                        <option>Sponsor</option>
                                        <option>Wellness Practitioner</option>
                                        <option>Food Creator</option>
                                        <option>Product Creator</option>
                                        <option>Community Partner</option>
                                    </select>
                                </div>
                            </div>

                            <div className="flex flex-col gap-3 group">
                                <label className="text-xs md:text-sm font-black tracking-[0.3em] text-accent uppercase ml-6">Description</label>
                                <textarea
                                    rows={3}
                                    placeholder="Tell us about your work..."
                                    className="bg-white/40 backdrop-blur-md border border-white/20 rounded-[2rem] px-8 py-6 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-accent/40 transition-all hover:bg-white/60 placeholder:text-foreground/20 resize-none"
                                />
                            </div>

                            <div className="flex flex-col gap-3 group">
                                <label className="text-xs md:text-sm font-black tracking-[0.3em] text-accent uppercase ml-6">Requirements / Space Needed</label>
                                <textarea
                                    rows={2}
                                    placeholder="Special requests or spatial needs..."
                                    className="bg-white/40 backdrop-blur-md border border-white/20 rounded-[2rem] px-8 py-6 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-accent/40 transition-all hover:bg-white/60 placeholder:text-foreground/20 resize-none"
                                />
                            </div>

                            <motion.button
                                whileHover={!isMobile ? { scale: 1.02, y: -5, boxShadow: '0 20px 40px rgba(159, 129, 185, 0.4)' } : undefined}
                                whileTap={{ scale: 0.98 }}
                                type="submit"
                                className="w-full py-6 bg-accent text-white font-black tracking-[0.5em] uppercase rounded-full shadow-[0_15px_30px_rgba(159,129,185,0.2)] hover:bg-accent/90 transition-all mt-8"
                            >
                                Submit Application
                            </motion.button>
                        </form>
                    )}
                </motion.div>
            </div>
        </section>
    );
}

function InputField({ label, type, placeholder, required = false }: { label: string; type: string; placeholder: string; required?: boolean }) {
    const { isMobile } = useDeviceType();
    return (
        <div className="flex flex-col gap-3 group">
            <label className="text-xs md:text-sm font-black tracking-[0.3em] text-accent uppercase ml-6 transition-transform group-focus-within:-translate-y-1">{label}</label>
            <motion.input
                whileFocus={!isMobile ? { scale: 1.02 } : undefined}
                type={type}
                placeholder={placeholder}
                required={required}
                className="bg-white/40 backdrop-blur-md border border-white/20 rounded-full px-8 py-5 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-accent/40 transition-all hover:bg-white/60 placeholder:text-foreground/20 group-focus-within:bg-white/80 w-full"
            />
        </div>
    );
}
