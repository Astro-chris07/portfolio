'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import SectionWrapper, { SectionHeading } from './SectionWrapper';
import { Send, Linkedin, Github, Mail } from 'lucide-react';

export default function Contact() {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // This would connect to a form backend in production
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 3000);
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <SectionWrapper id="contact">
            <SectionHeading title="Get In Touch" subtitle="Let's build something extraordinary" />

            <div className="flex flex-col items-center gap-20 max-w-2xl mx-auto w-full">
                {/* Intro Text */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-center"
                >
                    <p className="text-2xl md:text-4xl font-light text-[#94a3b8] leading-tight">
                        I&apos;m always open to discussing <span className="text-white font-medium">new projects</span>,
                        creative ideas, or opportunities to be part of <span className="text-white font-medium">your vision</span>.
                    </p>
                </motion.div>

                {/* Form */}
                <motion.form
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="space-y-12 w-full"
                >
                    <div className="grid md:grid-cols-2 gap-12">
                        <div>
                            <label htmlFor="name" className="block text-xs uppercase tracking-[0.2em] text-[#94a3b8] mb-4">Name</label>
                            <input
                                id="name"
                                type="text"
                                required
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                className="w-full bg-transparent border-b border-white/10 px-0 py-4 text-xl text-white
                             focus:outline-none focus:border-white transition-all placeholder:text-white/10"
                                placeholder="Your name"
                            />
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-xs uppercase tracking-[0.2em] text-[#94a3b8] mb-4">Email</label>
                            <input
                                id="email"
                                type="email"
                                required
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                className="w-full bg-transparent border-b border-white/10 px-0 py-4 text-xl text-white
                             focus:outline-none focus:border-white transition-all placeholder:text-white/10"
                                placeholder="your@email.com"
                            />
                        </div>
                    </div>

                    <div>
                        <label htmlFor="message" className="block text-xs uppercase tracking-[0.2em] text-[#94a3b8] mb-4">Message</label>
                        <textarea
                            id="message"
                            rows={4}
                            required
                            value={formData.message}
                            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                            className="w-full bg-transparent border-b border-white/10 px-0 py-4 text-xl text-white resize-none
                         focus:outline-none focus:border-white transition-all placeholder:text-white/10"
                            placeholder="Tell me about your project..."
                        />
                    </div>

                    <div className="flex justify-center">
                        <motion.button
                            type="submit"
                            className="group flex items-center gap-6 text-sm md:text-base uppercase tracking-[0.4em] text-white py-6 px-12 border border-white/10 hover:border-blue-500/50 hover:bg-blue-500/5 transition-all rounded-full"
                        >
                            {submitted ? (
                                <>Message Sent!</>
                            ) : (
                                <>
                                    <Send size={18} className="text-blue-500" />
                                    Send Message
                                </>
                            )}
                        </motion.button>
                    </div>
                </motion.form>

                {/* Social Links */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="flex flex-wrap justify-center gap-x-16 gap-y-12 border-t border-white/5 pt-20 w-full"
                >
                    <a
                        href="https://linkedin.com/in/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex flex-col items-center gap-2 transition-all"
                    >
                        <span className="text-xs uppercase tracking-[0.4em] text-blue-500/60 group-hover:text-blue-500">LinkedIn</span>
                        <span className="text-xl font-medium text-white group-hover:scale-110 transition-transform">let&apos;s connect</span>
                    </a>

                    <a
                        href="https://github.com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex flex-col items-center gap-2 transition-all"
                    >
                        <span className="text-xs uppercase tracking-[0.4em] text-blue-500/60 group-hover:text-blue-500">GitHub</span>
                        <span className="text-xl font-medium text-white group-hover:scale-110 transition-transform">check my repos</span>
                    </a>

                    <a
                        href="mailto:christeenkdenny@gmail.com"
                        className="group flex flex-col items-center gap-2 transition-all"
                    >
                        <span className="text-xs uppercase tracking-[0.4em] text-blue-500/60 group-hover:text-blue-500">Email</span>
                        <span className="text-xl font-medium text-white group-hover:scale-110 transition-transform">Get in touch</span>
                    </a>
                </motion.div>
            </div>
        </SectionWrapper>
    );
}
