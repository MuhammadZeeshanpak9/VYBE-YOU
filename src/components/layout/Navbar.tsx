'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

const NAV_LINKS = [
    { name: 'VISION', href: '#vision' },
    { name: 'EXPERIENCE', href: '#experience' },
    { name: 'TICKETS', href: '#tickets' },
    { name: 'PAST EVENTS', href: '#past-events' },
    { name: 'LOCATION', href: '#location' },
    { name: 'COMMUNITY', href: '#community' },
];

export default function Navbar() {
    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-8 py-6 bg-white/50 backdrop-blur-md border-b border-white/20"
        >
            <div className="flex items-center gap-2">
                <Link href="/" className="text-2xl font-bold tracking-tighter text-foreground">
                    VYBE + YOU
                </Link>
            </div>

            <div className="hidden md:flex items-center gap-8">
                {NAV_LINKS.map((link) => (
                    <Link
                        key={link.name}
                        href={link.href}
                        className="text-xs font-semibold tracking-widest text-foreground/70 hover:text-accent transition-colors"
                    >
                        {link.name}
                    </Link>
                ))}
            </div>

            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-2 bg-accent text-white text-xs font-bold tracking-widest rounded-full hover:bg-accent/90 transition-colors"
            >
                Get Tickets
            </motion.button>
        </motion.nav>
    );
}
