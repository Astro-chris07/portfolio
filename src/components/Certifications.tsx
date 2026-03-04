'use client';

import { motion } from 'framer-motion';
import SectionWrapper, { SectionHeading } from './SectionWrapper';
import { Award, Calendar, CheckCircle2 } from 'lucide-react';

const certifications = [
    {
        title: 'Google Cloud Introduction to Generative AI',
        issuer: 'Google Cloud',
        date: '2024',
        category: 'AI / ML',
    },
    {
        title: 'Google Machine Learning Crash Course',
        issuer: 'Google Cloud',
        date: '2024',
        category: 'AI / ML',
    },
    {
        title: 'Machine Learning A-Z',
        issuer: 'Udemy',
        date: '2023',
        category: 'Data Science',
    },
    {
        title: 'Software Engineering Job Simulation',
        issuer: 'Accenture',
        date: '2023',
        category: 'Engineering',
    },
    {
        title: 'Mastering Postman API Testing',
        issuer: 'Postman',
        date: '2024',
        category: 'Testing',
    },
];

export default function Certifications() {
    return (
        <SectionWrapper id="certifications">
            <SectionHeading title="Certifications" subtitle="Continuous learning, validated" />

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {certifications.map((cert, i) => (
                    <motion.div
                        key={cert.title}
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: i * 0.08 }}
                        whileHover={{
                            y: -5,
                            transition: { duration: 0.2 },
                        }}
                        className="glass relative p-6 rounded-2xl flex flex-col gap-5 border border-white/5 transition-all duration-300 hover:border-blue-500/30 group"
                    >
                        <div className="flex items-start justify-between">
                            <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-500 group-hover:text-white transition-all duration-300">
                                <Award size={24} className="text-blue-400 group-hover:text-white transition-colors" />
                            </div>
                            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 border border-white/5 text-[9px] uppercase tracking-wider font-bold text-[#94a3b8]">
                                <CheckCircle2 size={10} className="text-blue-500" />
                                Verified
                            </div>
                        </div>

                        <div className="space-y-3">
                            <div className="space-y-1">
                                <p className="text-[10px] uppercase tracking-widest text-blue-500 font-bold">
                                    {cert.category}
                                </p>
                                <h3 className="text-base font-bold text-white leading-tight group-hover:text-blue-400 transition-colors" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                                    {cert.title}
                                </h3>
                            </div>

                            <div className="flex items-center justify-between pt-4 border-t border-white/5">
                                <div className="flex flex-col">
                                    <span className="text-[10px] uppercase text-[#64748b] tracking-tighter">Issued by</span>
                                    <span className="text-xs font-semibold text-[#94a3b8] tracking-tight">{cert.issuer}</span>
                                </div>
                                <div className="flex items-center gap-1 text-[#64748b]">
                                    <Calendar size={12} />
                                    <span className="text-xs font-medium">{cert.date}</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </SectionWrapper>
    );
}

