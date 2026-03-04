'use client';

import { motion } from 'framer-motion';
import SectionWrapper, { SectionHeading } from './SectionWrapper';
import { Calendar, MapPin } from 'lucide-react';

const experiences = [
    {
        title: 'Azure Cloud Developer Intern',
        company: 'Dyanmed Healthcare Solution',
        date: 'May 2025 – June 2025',
        location: 'Remote',
        points: [
            'Designed Azure cloud architectures for healthcare workloads',
            'Improved monitoring efficiency using Azure Monitor and SQL analytics',
            'Built scalable deployments with Azure App Service and CI/CD pipelines',
        ],
    },
    {
        title: 'Data Analytics Intern',
        company: 'Forage Virtual Internship – BCG X',
        date: 'Virtual',
        location: 'Remote',
        points: [
            'Performed EDA on structured datasets',
            'Extracted business insights from complex data',
            'Presented actionable reports for stakeholders',
        ],
    },
];

export default function Experience() {
    return (
        <SectionWrapper id="experience">
            <SectionHeading title="Experience" subtitle="Where I've applied my skills" />

            <div className="relative">
                <div className="max-w-4xl mx-auto w-full">
                    <div className="space-y-32">
                        {experiences.map((exp, i) => (
                            <motion.div
                                key={exp.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: i * 0.1 }}
                                className="flex flex-col items-center text-center"
                            >
                                <div className="text-sm text-blue-500/60 font-mono tracking-[0.3em] uppercase mb-4">
                                    {exp.date}
                                </div>
                                <div className="flex flex-col items-center">
                                    <h3 className="text-3xl md:text-5xl font-bold text-white mb-2 tracking-tighter">
                                        {exp.title}
                                    </h3>
                                    <p className="text-[#94a3b8] mb-10 font-light uppercase tracking-[0.2em] text-xs md:text-sm">
                                        {exp.company} &bull; {exp.location}
                                    </p>
                                    <ul className="space-y-6 max-w-2xl">
                                        {exp.points.map((point, idx) => (
                                            <li key={idx} className="text-lg md:text-xl text-[#94a3b8] font-light leading-relaxed">
                                                {point}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </SectionWrapper>
    );
}
