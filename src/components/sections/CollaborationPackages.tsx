'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import InteractiveCard from '@/components/ui/InteractiveCard';
import CinematicText from '@/components/ui/CinematicText';
import { Check, Zap, Crown, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDeviceType } from '@/hooks/useMediaQuery';

gsap.registerPlugin(ScrollTrigger);

const COLLABORATION_PACKAGES = [
    {
        name: 'LUXE',
        price: '$10,000',
        desc: 'Strategic brand integration and premium presence.',
        features: [
            'Official Logo Placement on Marketing Assets',
            'Sponsor Mention during Main Stage Opening',
            'Dedicated Social Media Spotlight Post',
            '2 VIP Weekend Passes Included',
            'Brand Material in Digital Welcome Kit'
        ],
        extraFeatures: [
            'Access to Post-Phase Attendee Data (Aggregated)',
            'Standard Booth Space in Marketplace',
            'Invitation to Speaker Dinner'
        ],
        accent: false,
        isElite: false,
        zOffset: 0,
    },
    {
        name: 'ULTRA LUXE',
        price: '$25,000',
        desc: 'Advanced partnership with significant movement impact.',
        features: [
            'Premium Logo Placement across Physical Venue',
            'Sponsored Wellness Session or Workshop',
            'Collaborative Video Content (Pre-Event)',
            '5 VIP Weekend Passes Included',
            'Prominent Branding in Festival After-Movie'
        ],
        extraFeatures: [
            'Dedicated Strategic Planning Call with Founders',
            'Double-Sized Prime Booth Space',
            'On-Stage Recognition / Award Presentation'
        ],
        accent: true,
        isElite: true,
        zOffset: 40,
    },
    {
        name: 'PREMIUM LUXE',
        price: '$50,000',
        desc: 'Lead partnership for maximum brand elevation.',
        features: [
            'Lead Sponsor Status for Key Event Zones',
            'Keynote Speaking Opportunity (15 mins)',
            'Logo Integration on Main Stage Backdrop',
            '10 VIP Weekend Passes Included',
            'Custom Co-Branded Merchandise Opportunity'
        ],
        extraFeatures: [
            'Exclusive Networking Lunch with Headliners',
            'Full-Page Ad in Event Guide',
            'VIP Green Room Hosting Opportunity'
        ],
        accent: false,
        isElite: true,
        zOffset: 80,
    },
    {
        name: 'GRAND DE LUXE',
        price: '$100,000',
        desc: 'The pinnacle of global collaboration and legacy.',
        features: [
            'Presenting Partner "Presented by [Your Brand]"',
            'Main Stage Headline Branding',
            'Full Brand Takeover of a Specific Experience Zone',
            '25 VIP Weekend Passes Included',
            'Lifetime Strategic Partner Status'
        ],
        extraFeatures: [
            'Private Boardroom Access during Event',
            'Feature Documentary Brand Integration',
            'Global Movement Advisory Board Seat'
        ],
        accent: false,
        isElite: true,
        zOffset: 120,
    },
];

export default function CollaborationPackages() {
    const containerRef = useRef<HTMLDivElement>(null);
    const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
    const { isMobile } = useDeviceType();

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
                    z: isMobile ? 0 : -200,
                    y: isMobile ? 50 : 150,
                    opacity: 0,
                    duration: 1.5,
                    delay: isMobile ? 0 : i * 0.2,
                    ease: 'expo.out',
                });
            });
        }, containerRef);

        return () => ctx.revert();
    }, [isMobile]);

    return (
        <section id="collaboration" ref={containerRef} className="section-padding relative flex flex-col items-center [perspective:1400px]">
            <div className="text-center mb-16 md:mb-24 [transform-style:preserve-3d]">
                <motion.span
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="text-3xl md:text-4xl font-black tracking-[0.6em] text-accent uppercase mb-10 block"
                >
                    PARTNERSHIPS
                </motion.span>
                <CinematicText
                    text="Collaboration Packages"
                    className="text-foreground"
                />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 max-w-7xl w-full [transform-style:preserve-3d] items-stretch">
                {COLLABORATION_PACKAGES.map((pkg, i) => (
                    <div key={pkg.name} ref={(el) => { cardsRef.current[i] = el }} className="[transform-style:preserve-3d] h-full">
                        <InteractiveCard intensity={isMobile ? 0 : 15} zDepth={isMobile ? 0 : pkg.zOffset + 40} className="h-full rounded-[2.5rem]">
                            <PackageCard pkg={pkg} isMobile={isMobile} />
                        </InteractiveCard>
                    </div>
                ))}
            </div>
        </section>
    );
}

interface Package {
    name: string;
    price: string;
    desc: string;
    features: string[];
    extraFeatures: string[];
    accent: boolean;
    isElite: boolean;
    zOffset: number;
}

function PackageCard({ pkg, isMobile }: { pkg: Package, isMobile: boolean }) {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <div className={`glass p-5 md:p-8 rounded-[2.5rem] flex flex-col h-full border relative overflow-hidden transition-all duration-700 ${pkg.accent ? 'border-accent/40 bg-white/70 shadow-[0_40px_80px_-15px_rgba(159,129,185,0.35)]' : (pkg.isElite ? 'border-accent/60 bg-white/40 shadow-[0_50px_100px_-20px_rgba(159,129,185,0.2)]' : 'border-white/20')} group`}>
            {pkg.isElite && !isMobile && (
                <motion.div
                    initial={{ left: '-100%' }}
                    animate={{ left: '200%' }}
                    transition={{ duration: 3, repeat: Infinity, ease: "linear", repeatDelay: 4 }}
                    className="absolute top-0 bottom-0 w-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-[-25deg] pointer-events-none -z-10"
                />
            )}

            <div className="flex justify-between items-start mb-6">
                <div className="max-w-[80%]">
                    <h3 className={`text-xl md:text-xl font-black mb-1.5 tracking-tighter transition-colors ${pkg.isElite ? 'text-accent' : 'text-foreground'} group-hover:text-accent`}>{pkg.name}</h3>
                    <p className="text-[10px] text-foreground/50 tracking-wide font-medium leading-relaxed">{pkg.desc}</p>
                </div>
                <div className={`w-9 h-9 md:w-11 md:h-11 rounded-xl flex items-center justify-center transition-all duration-500 ${pkg.accent || pkg.isElite ? 'bg-accent text-white shadow-xl shadow-accent/30' : 'bg-foreground/5 text-foreground/20 group-hover:bg-accent/10 group-hover:text-accent'}`}>
                    {pkg.isElite ? <Crown size={18} /> : <Zap size={18} />}
                </div>
            </div>

            <div className="mb-6">
                <span className={`text-3xl md:text-4xl font-black tracking-tighter inline-block transition-all duration-700 ${pkg.isElite ? 'scale-110 text-accent origin-left' : 'text-foreground'} group-hover:scale-105`}>{pkg.price}</span>
                <span className="text-[10px] font-black text-foreground/30 ml-2 tracking-[0.2em] uppercase">/ Base Tier</span>
            </div>

            <div className="space-y-2.5 mb-6 flex-grow">
                {pkg.features.map((feature: string) => (
                    <div key={feature} className="flex items-center gap-3 text-xs font-bold text-foreground/60 transition-all duration-300 group-hover:text-foreground/90">
                        <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 transition-colors ${pkg.accent || pkg.isElite ? 'bg-accent/20 text-accent' : 'bg-foreground/5 text-foreground/30'}`}>
                            <Check size={12} strokeWidth={4} />
                        </div>
                        <span className="leading-tight">{feature}</span>
                    </div>
                ))}

                <AnimatePresence>
                    {isExpanded && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="pt-2 space-y-3 overflow-hidden"
                        >
                            {pkg.extraFeatures.map((feature: string) => (
                                <div key={feature} className="flex items-center gap-3 text-xs font-bold text-foreground/40 italic">
                                    <div className="w-5 h-5 flex items-center justify-center shrink-0 text-accent/40">
                                        <Zap size={12} fill="currentColor" />
                                    </div>
                                    <span className="leading-tight">{feature}</span>
                                </div>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>

                <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="flex items-center gap-2 text-[10px] font-black tracking-widest text-accent uppercase mt-4 hover:opacity-70 transition-opacity"
                >
                    {isExpanded ? 'Hide Details' : 'View Details'}
                    {isExpanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                </button>
            </div>

            <motion.button
                whileHover={!isMobile ? { scale: 1.05, y: -5, z: 40 } : undefined}
                whileTap={{ scale: 0.95 }}
                className={`w-full py-4 md:py-5 rounded-2xl font-black tracking-[0.4em] text-[10px] uppercase transition-all shadow-2xl ${pkg.accent || pkg.isElite ? 'bg-accent text-white hover:bg-accent/90 shadow-accent/30' : 'bg-foreground text-background hover:bg-foreground/90 shadow-black/10'}`}
            >
                Partner Now
            </motion.button>
        </div>
    );
}
