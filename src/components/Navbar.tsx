'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const handler = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handler);
        return () => window.removeEventListener('scroll', handler);
    }, []);

    return (
        <>
            <motion.nav
                initial={{ y: -80 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                    ? 'glass py-3'
                    : 'bg-transparent py-5'
                    }`}
                style={{ borderRadius: scrolled ? '0 0 16px 16px' : '0' }}
            >
                <div className="max-w-[1200px] mx-auto px-6 flex items-center justify-between">
                    <motion.a
                        href="#hero"
                        className="text-xl font-bold tracking-tight"
                        style={{ fontFamily: 'Space Grotesk, sans-serif' }}
                        whileHover={{ scale: 1.05 }}
                    >
                        <span className="gradient-text">CKD</span>
                    </motion.a>
                </div>
            </motion.nav>
        </>
    );
}
