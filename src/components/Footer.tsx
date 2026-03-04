'use client';

import { motion } from 'framer-motion';

export default function Footer() {
    return (
        <footer className="relative z-10">
            {/* Neon Divider */}
            <div className="w-full h-px bg-gradient-to-r from-transparent via-[#3B82F6] to-transparent" />

            <div className="max-w-[1200px] mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-sm text-[#94a3b8]"
                >
                    &copy; 2026 Christeen K Denny
                </motion.p>

                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-sm text-[#94a3b8]"
                >
                    Built with{' '}
                    <span className="text-[#3B82F6]">Next.js</span>
                    {' + '}
                    <span className="text-[#3B82F6]">Three.js</span>
                </motion.p>
            </div>
        </footer>
    );
}
