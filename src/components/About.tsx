'use client';

import { motion } from 'framer-motion';
import SectionWrapper, { SectionHeading } from './SectionWrapper';
import { Code2, Cpu, Briefcase } from 'lucide-react';

const stats = [
    { icon: <Code2 size={24} />, value: '10+', label: 'Projects' },
    { icon: <Cpu size={24} />, value: '15+', label: 'Technologies' },
    { icon: <Briefcase size={24} />, value: '2+', label: 'Internships' },
];

export default function About() {
    return (
        <SectionWrapper id="about">
            <SectionHeading title="About Me" subtitle="The person behind the code" />

            <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
                {/* Profile Text */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="space-y-12 mb-20"
                >
                    <p className="text-3xl md:text-5xl font-light text-white leading-tight tracking-tight">
                        I&apos;m a <span className="font-bold">Computer Science student at VIT Vellore</span>,
                        building scalable, intelligent systems that make a real-world impact.
                    </p>

                    <div className="space-y-6">
                        <p className="text-[#94a3b8] text-lg md:text-xl leading-relaxed font-light">
                            With hands-on experience in <span className="text-white">Cloud Computing</span>,
                            <span className="text-white"> Artificial Intelligence</span>, and
                            <span className="text-white"> Backend Systems</span>, I thrive at the intersection
                            of infrastructure and innovation.
                        </p>
                        <p className="text-[#94a3b8] text-lg md:text-xl leading-relaxed font-light">
                            I believe in writing clean, purposeful code — and designing systems that
                            scale elegantly from prototype to production.
                        </p>
                    </div>
                </motion.div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 w-full">
                    {stats.map((stat, i) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className="flex flex-col items-center py-4"
                        >
                            <div className="text-5xl md:text-6xl font-black text-white mb-2 tracking-tighter">
                                {stat.value}
                            </div>
                            <div className="text-xs uppercase tracking-[0.4em] text-blue-500/60 font-medium">
                                {stat.label}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </SectionWrapper>
    );
}
