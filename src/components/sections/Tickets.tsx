'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import InteractiveCard from '@/components/ui/InteractiveCard';
import CinematicText from '@/components/ui/CinematicText';
import { Check, ShieldCheck, Zap, Crown, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useDeviceType } from '@/hooks/useMediaQuery';
import { type LucideIcon } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const SATURDAY_TICKETS = [
    {
        name: 'A TREAT FOR ME',
        desc: 'Initial step into the celebration.',
        price: '$250',
        features: [
            'Full Saturday Event Access',
            'Main Stage Sessions & Keynotes',
            'Community Networking Zones',
            'Standard Seating Access',
            'Festival Guide & Digital Content'
        ],
        extraFeatures: [
            'Access to Wellness Workshops',
            'Limited Edition Festival Badge'
        ],
        accent: false,
        icon: ShieldCheck,
        zOffset: 0,
    },
    {
        name: 'CELEBRATE ME',
        desc: 'The elevated celebration experience.',
        price: '$1,000',
        features: [
            'Priority Seating Hierarchy',
            'Exclusive Saturday Workshops',
            'VIP Networking Lounge Access',
            'Fast-track Event Check-in',
            'Special Event Merchandise Kit'
        ],
        extraFeatures: [
            'Complimentary Wellness Drinks',
            'Access to Speaker Q&A Sessions',
            'Premium Gift Box'
        ],
        accent: true,
        mostPopular: true,
        icon: Zap,
        zOffset: 40,
    },
    {
        name: 'I AM WORTH IT',
        desc: 'The high-tier visionary access.',
        price: '$3,000',
        features: [
            'Backstage / Speaker Green Room Access',
            'Private Networking Sessions',
            'Front Row Reserved Seating',
            'Brand Visibility Opportunity',
            'Recognition as Official Supporter',
            'Dedicated Concierge Support'
        ],
        extraFeatures: [
            'Private Car Transfer to Venue',
            'Personalized Wellness Consultation',
            'All-Access Media Pass'
        ],
        accent: false,
        isElite: true,
        icon: Crown,
        zOffset: 80,
    },
    {
        name: 'LUXURY I DESERVE',
        desc: 'The ultimate bespoke experience.',
        price: '$5,000',
        features: [
            'Full Weekend Access Pass',
            'Private 1-on-1 Session with a Lead Healer',
            'Elite Front Row Platinum Seating',
            'VIP Dinner with Festival Founders',
            'Lifetime Movement Membership',
            'Exclusive After-Party Access'
        ],
        extraFeatures: [
            'Unlimited Access to All Zones',
            'Luxury Stay Integration (Optional)',
            'Dedicated Personal Assistant for Event'
        ],
        accent: false,
        isElite: true,
        icon: Crown,
        zOffset: 120,
    },
];

const SUNDAY_TICKETS = [
    {
        name: 'VIP',
        desc: 'Premium dining celebration.',
        price: '$1,500',
        features: [
            'Sunday Luxury Dining Access',
            'Seated Multi-course Celebration Meal',
            'Premium Beverage Selection',
            'Live Entertainment & Ambient Music',
            'Networking Opportunity with VIPs'
        ],
        extraFeatures: [
            'Commemorative Gift Tag',
            'Digital Keepsake Photo Gallery'
        ],
        accent: false,
        icon: ShieldCheck,
        zOffset: 0,
    },
    {
        name: 'V.VIP',
        desc: 'Ultimate luxury dining.',
        price: '$3,000',
        features: [
            'Prime Front-Row Dining Table',
            'Bespoke Menu Selections',
            'Premium Champagne Service',
            'Exclusive V.VIP Gift Package',
            'Priority Table Service'
        ],
        extraFeatures: [
            'Meet & Greet with Headliners',
            'Valet Parking Services',
            'Extended Dining Lounge Access'
        ],
        accent: true,
        mostPopular: false,
        icon: Zap,
        zOffset: 40,
    },
    {
        name: 'Y.O.L.O',
        desc: 'The once in a lifetime celebration.',
        price: '$5,000',
        features: [
            'Private Table Experience',
            'Personalized Culinary Experience',
            'Unlimited Premium Beverage Selection',
            'Backstage Access & Performer Meet',
            'Founders Dining Experience',
            'Recognition during the Gala'
        ],
        extraFeatures: [
            'Customized Jewelry Piece / Memorabilia',
            'Luxury Return Transportation',
            'Feature in Post-Event Documentary'
        ],
        accent: false,
        isElite: true,
        icon: Crown,
        zOffset: 80,
    },
];

export default function Tickets() {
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
                    rotateX: isMobile ? 0 : 30,
                    opacity: 0,
                    duration: isMobile ? 1 : 2,
                    delay: isMobile ? 0.05 : (i % 4) * 0.25,
                    ease: 'expo.out',
                });
            });
        }, containerRef);

        return () => ctx.revert();
    }, [isMobile]);

    return (
        <section id="tickets" ref={containerRef} className="section-padding relative flex flex-col items-center [perspective:1400px]">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[800px] aspect-square bg-accent/5 rounded-full blur-[120px] md:blur-[180px] -z-10 animate-pulse"></div>

            <div className="text-center mb-16 md:mb-28 [transform-style:preserve-3d]">
                <motion.span
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="text-3xl md:text-4xl font-black tracking-[0.6em] text-accent uppercase mb-10 block"
                >
                    EXPERIENCE TIERS
                </motion.span>
                <CinematicText
                    text="Select Your Elevation"
                    className="text-foreground"
                />
            </div>

            {/* Saturday Event Tickets */}
            <div className="w-full max-w-7xl mb-24">
                <div className="mb-12 text-center">
                    <span className="text-3xl md:text-5xl font-black tracking-tighter text-black uppercase block">SATURDAY EVENT TICKETS</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 [transform-style:preserve-3d] items-stretch">
                    {SATURDAY_TICKETS.map((ticket, i) => (
                        <TicketCard key={ticket.name} ticket={ticket} index={i} isMobile={isMobile} cardsRef={cardsRef} />
                    ))}
                </div>
            </div>

            {/* Sunday Luxury Dining Celebration */}
            <div className="w-full max-w-7xl">
                <div className="mb-12 text-center">
                    <span className="text-3xl md:text-5xl font-black tracking-tighter text-black uppercase block">SUNDAY LUXURY DINING CELEBRATION</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 [transform-style:preserve-3d] items-stretch">
                    {SUNDAY_TICKETS.map((ticket, i) => (
                        <TicketCard key={ticket.name} ticket={ticket} index={i + SATURDAY_TICKETS.length} isMobile={isMobile} cardsRef={cardsRef} />
                    ))}
                </div>
            </div>
        </section>
    );
}

interface Ticket {
    name: string;
    desc: string;
    price: string;
    features: string[];
    extraFeatures: string[];
    accent: boolean;
    mostPopular?: boolean;
    isElite?: boolean;
    icon: LucideIcon;
    zOffset: number;
}

function TicketCard({ ticket, index, isMobile, cardsRef }: { ticket: Ticket, index: number, isMobile: boolean, cardsRef: React.RefObject<(HTMLDivElement | null)[]> }) {
    const [isExpanded, setIsExpanded] = useState(false);

    return (
        <div ref={(el) => { cardsRef.current[index] = el }} className="[transform-style:preserve-3d] h-full">
            <InteractiveCard intensity={isMobile ? 0 : (ticket.isElite ? 10 : 15)} zDepth={isMobile ? 0 : ticket.zOffset + 40} className="h-full rounded-[2.5rem]">
                <div className={`glass p-5 md:p-8 rounded-[2.5rem] flex flex-col h-full border relative overflow-hidden transition-all duration-700 ${ticket.accent ? 'border-accent/40 shadow-[0_40px_80px_-15px_rgba(159,129,185,0.35)] bg-white/70' : (ticket.isElite ? 'border-accent/60 bg-white/40 shadow-[0_50px_100px_-20px_rgba(159,129,185,0.2)]' : 'border-white/20')} group`}>

                    {/* Elite Light Sweep Animation */}
                    {ticket.isElite && !isMobile && (
                        <motion.div
                            initial={{ left: '-100%' }}
                            animate={{ left: '200%' }}
                            transition={{ duration: 3, repeat: Infinity, ease: "linear", repeatDelay: 4 }}
                            className="absolute top-0 bottom-0 w-1/2 bg-gradient-to-r from-transparent via-white/40 to-transparent skew-x-[-25deg] pointer-events-none -z-10"
                        />
                    )}

                    {/* Most Popular Badge */}
                    {ticket.mostPopular && (
                        <div className="absolute top-6 right-6 px-4 py-1.5 bg-accent text-white text-[8px] font-black tracking-widest uppercase rounded-full shadow-lg shadow-accent/40 z-10 transition-transform group-hover:scale-110">
                            Most Popular
                        </div>
                    )}

                    <div className="flex justify-between items-start mb-6">
                        <div className="max-w-[80%]">
                            <h3 className={`text-xl md:text-xl font-black mb-1.5 tracking-tighter transition-colors ${ticket.isElite ? 'text-accent' : 'text-foreground'} group-hover:text-accent`}>{ticket.name}</h3>
                            <p className="text-[10px] text-foreground/50 tracking-wide font-medium leading-relaxed">{ticket.desc}</p>
                        </div>
                        <div className={`w-9 h-9 md:w-11 md:h-11 rounded-xl flex items-center justify-center transition-all duration-500 ${ticket.accent || ticket.isElite ? 'bg-accent text-white shadow-xl shadow-accent/30' : 'bg-foreground/5 text-foreground/20 group-hover:bg-accent/10 group-hover:text-accent'}`}>
                            <ticket.icon size={18} />
                        </div>
                    </div>

                    <div className="mb-6">
                        <span className={`text-3xl md:text-4xl font-black tracking-tighter inline-block transition-all duration-700 ${ticket.isElite ? 'scale-110 text-accent origin-left' : 'text-foreground'} group-hover:scale-105`}>{ticket.price}</span>
                        <span className="text-[10px] font-black text-foreground/30 ml-2 tracking-[0.2em] uppercase">/ Pass</span>
                    </div>

                    <div className="space-y-2.5 mb-6 flex-grow">
                        {ticket.features.map((feature: string) => (
                            <div key={feature} className="flex items-center gap-3 text-xs font-bold text-foreground/60 transition-all duration-300 group-hover:text-foreground/90">
                                <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 transition-colors ${ticket.accent || ticket.isElite ? 'bg-accent/20 text-accent' : 'bg-foreground/5 text-foreground/30'}`}>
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
                                    {ticket.extraFeatures.map((feature: string) => (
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
                        className={`w-full py-4 md:py-5 rounded-2xl font-black tracking-[0.4em] text-[10px] uppercase transition-all shadow-2xl ${ticket.accent || ticket.isElite ? 'bg-accent text-white hover:bg-accent/90 shadow-accent/30' : 'bg-foreground text-background hover:bg-foreground/90 shadow-black/10'}`}
                    >
                        Elevate Now
                    </motion.button>
                </div>
            </InteractiveCard>
        </div>
    );
}
