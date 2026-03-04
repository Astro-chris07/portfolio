'use client';

import { motion } from 'framer-motion';
import SectionWrapper, { SectionHeading } from './SectionWrapper';
import { ExternalLink, Code2, Globe, Cpu } from 'lucide-react';

const projects = [
    {
        title: 'Skin Lesion Classification & Segmentation',
        description: 'Deep Learning system using UNet + DeepLabV3 architectures for medical image segmentation. CNN classifier for benign vs malignant lesion detection.',
        tech: ['PyTorch', 'UNet', 'DeepLabV3', 'CNN'],
        category: 'AI / ML',
        metrics: 'Dice, IoU, F1, AUC',
        color: '#3B82F6',
        icon: <Cpu size={18} />,
    },
    {
        title: 'PRPD Discharge Classification',
        description: 'Machine Learning classification system for electrical discharge-type identification. Built with feature engineering and supervised learning pipelines.',
        tech: ['Python', 'Scikit-learn', 'Feature Engineering', 'ML'],
        category: 'AI / ML',
        metrics: 'Accuracy, Precision, Recall',
        color: '#00AEEF',
        icon: <Code2 size={18} />,
    },
    {
        title: 'GenAI Customer Churn Prediction',
        description: 'Full stack analytics system with interactive dashboard. Predictive modeling using XGBoost deployed on Azure cloud infrastructure.',
        tech: ['Python', 'SQL', 'PostgreSQL', 'XGBoost', 'Azure'],
        category: 'Cloud & Analytics',
        metrics: 'Interactive Dashboard',
        color: '#6366F1',
        icon: <Globe size={18} />,
    },
];

export default function Projects() {
    return (
        <SectionWrapper id="projects">
            <SectionHeading title="Projects" subtitle="From concept to deployment" />

            <div className="flex flex-col items-center gap-16 max-w-2xl mx-auto w-full">
                {projects.map((project, i) => (
                    <motion.div
                        key={project.title}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: i * 0.12 }}
                        whileHover={{
                            scale: 1.02,
                            transition: { duration: 0.3 },
                        }}
                        className="glass relative rounded-3xl overflow-hidden group border border-white/10 w-full"
                    >
                        {/* Glow effect */}
                        <div
                            className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none"
                            style={{ background: `radial-gradient(circle at 50% 0%, ${project.color}, transparent 70%)` }}
                        />

                        <div className="p-10 md:p-14 space-y-8 relative z-10">
                            {/* Header */}
                            <div className="flex items-start justify-between">
                                <div className="space-y-4">
                                    <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.4em] font-bold" style={{ color: project.color }}>
                                        {project.icon}
                                        {project.category}
                                    </div>
                                    <h3
                                        className="text-3xl md:text-4xl font-bold text-white group-hover:text-blue-400 transition-colors tracking-tighter"
                                    >
                                        {project.title}
                                    </h3>
                                </div>
                                <motion.div
                                    whileHover={{ scale: 1.2, rotate: 15 }}
                                    className="p-3 rounded-full bg-white/5 border border-white/10"
                                >
                                    <ExternalLink size={20} className="text-[#94a3b8] group-hover:text-white transition-colors" />
                                </motion.div>
                            </div>

                            {/* Description */}
                            <p className="text-lg text-[#94a3b8] leading-relaxed font-light">
                                {project.description}
                            </p>

                            {/* Metrics & Tech Stack Wrapper */}
                            <div className="flex flex-col md:flex-row md:items-end justify-between gap-10 pt-10 border-t border-white/5">
                                {/* Metrics Badge */}
                                <div className="flex flex-col gap-2">
                                    <span className="text-[10px] uppercase tracking-[0.3em] text-[#64748b] font-bold">Performance</span>
                                    <div className="text-sm text-white/90 font-medium py-3 px-5 rounded-xl bg-white/5 border border-white/5 inline-block w-fit">
                                        {project.metrics}
                                    </div>
                                </div>

                                {/* Tech Stack */}
                                <div className="flex flex-wrap gap-2 md:justify-end max-w-md">
                                    {project.tech.map((t) => (
                                        <span
                                            key={t}
                                            className="text-[10px] px-4 py-2 rounded-lg bg-white/5 text-[#94a3b8] border border-white/5 hover:border-blue-500/30 transition-colors uppercase tracking-widest font-bold"
                                        >
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Animated Bottom Line */}
                        <div
                            className="absolute bottom-0 left-0 h-[2px] w-0 group-hover:w-full transition-all duration-700 ease-out"
                            style={{ background: `linear-gradient(90deg, transparent, ${project.color}, transparent)` }}
                        />
                    </motion.div>
                ))}
            </div>
        </SectionWrapper>
    );
}

