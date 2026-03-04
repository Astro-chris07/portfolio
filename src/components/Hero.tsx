'use client';

import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';


export default function Hero() {
    const { scrollYProgress } = useScroll();
    const color = useTransform(scrollYProgress, [0, 0.1], ['#ffffff', '#000000']);

    return (
        <section
            id="hero"
            className="relative min-h-screen flex items-center justify-center overflow-hidden bg-transparent"
        >
            <div className="w-full px-6 flex flex-col items-center justify-center text-center relative z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col gap-0 leading-[0.8] select-none"
                    style={{ color }}
                >
                    <motion.h1
                        className="text-[24vw] md:text-[25vw] font-black tracking-tighter"
                    >
                        CHRIS
                    </motion.h1>
                    <motion.h1
                        className="text-[24vw] md:text-[25vw] font-black tracking-tighter"
                    >
                        DENNY
                    </motion.h1>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                    className="mt-20 flex flex-col items-center gap-4"
                >
                    <p className="text-[#94a3b8] tracking-[0.5em] uppercase text-[10px] md:text-sm">
                        Cloud &bull; AI &bull; Software Engineering
                    </p>
                    <div className="w-px h-12 bg-gradient-to-b from-blue-500/50 to-transparent" />
                </motion.div>
            </div>
        </section>
    );
}
