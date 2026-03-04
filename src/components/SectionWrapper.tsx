'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface Props {
    id: string;
    children: ReactNode;
    className?: string;
}

export default function SectionWrapper({ id, children, className = '' }: Props) {
    return (
        <section id={id} className={`w-full h-full flex items-center justify-center relative ${className}`}>
            <div className="section-container w-full h-full max-w-5xl mx-auto flex flex-col justify-center px-6 md:px-12">
                {children}
            </div>
        </section>
    );
}

export function SectionHeading({ title, subtitle }: { title: string; subtitle?: string }) {
    return (
        <div className="mb-24">
            <motion.h2
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="text-6xl md:text-8xl font-black tracking-tighter text-white"
            >
                {title.toUpperCase()}
            </motion.h2>
            {subtitle && (
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                    className="text-[#94a3b8] text-lg mt-4 max-w-2xl font-light tracking-wide"
                >
                    {subtitle}
                </motion.p>
            )}
            <div className="w-24 h-px bg-white/20 mt-8" />
        </div>
    );
}
