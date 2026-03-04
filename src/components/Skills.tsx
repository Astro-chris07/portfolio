'use client';

import { motion } from 'framer-motion';
import SectionWrapper, { SectionHeading } from './SectionWrapper';

const skillCategories = [
    {
        title: 'Programming',
        skills: ['Python', 'Java', 'C/C++', 'Swift', 'SQL'],
        gradient: 'from-blue-500 to-cyan-400',
    },
    {
        title: 'Cloud & DevOps',
        skills: ['Microsoft Azure', 'Azure App Service', 'Azure Functions', 'Azure Monitor', 'Docker', 'CI/CD', 'Git & GitHub'],
        gradient: 'from-blue-600 to-indigo-500',
    },
    {
        title: 'AI / ML',
        skills: ['Machine Learning', 'Deep Learning', 'Model Deployment', 'Data Pipelines'],
        gradient: 'from-cyan-500 to-blue-500',
    },
    {
        title: 'Tools & Methods',
        skills: ['Linux', 'REST APIs', 'Microservices', 'System Design', 'OOP', 'Agile', 'Unit Testing'],
        gradient: 'from-indigo-500 to-blue-400',
    },
];

export default function Skills() {
    return (
        <SectionWrapper id="skills">
            <SectionHeading title="Skills" subtitle="Tools & technologies I work with" />

            <div className="flex flex-col gap-20 max-w-4xl mx-auto w-full">
                {skillCategories.map((cat, catIdx) => (
                    <motion.div
                        key={cat.title}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: catIdx * 0.1 }}
                        className="flex flex-col items-center text-center"
                    >
                        <h3 className="text-xl md:text-2xl font-bold text-white mb-8 tracking-[0.3em] uppercase border-b border-white/10 pb-4 w-full">
                            {cat.title}
                        </h3>

                        <div className="flex flex-wrap justify-center gap-x-8 gap-y-4">
                            {cat.skills.map((skill, idx) => (
                                <motion.span
                                    key={skill}
                                    initial={{ opacity: 0 }}
                                    whileInView={{ opacity: 1 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.3, delay: catIdx * 0.1 + idx * 0.05 }}
                                    className="text-lg md:text-2xl text-[#94a3b8] font-light hover:text-white transition-colors cursor-default"
                                >
                                    {skill}
                                </motion.span>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>
        </SectionWrapper>
    );
}
