'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { ReactNode, useRef } from 'react';

interface ScrollPatternManagerProps {
    sections: ReactNode[];
}

export default function ScrollPatternManager({ sections }: ScrollPatternManagerProps) {
    const containerRef = useRef<HTMLDivElement>(null);

    // Total scroll height is 100vh per section
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    return (
        <div ref={containerRef} className="relative" style={{ height: `${sections.length * 100}vh` }}>
            <div className="sticky top-0 h-screen w-full overflow-hidden">
                {sections.map((section, index) => (
                    <SectionWrapper
                        key={index}
                        index={index}
                        total={sections.length}
                        scrollYProgress={scrollYProgress}
                    >
                        {section}
                    </SectionWrapper>
                ))}
            </div>
        </div>
    );
}

function SectionWrapper({
    children,
    index,
    total,
    scrollYProgress
}: {
    children: ReactNode,
    index: number,
    total: number,
    scrollYProgress: any
}) {
    const sectionStart = index / total;
    const sectionEnd = (index + 1) / total;

    // Divide the section range into 3 parts: Enter (30%), Read (40%), Exit (30%)
    const enterRange = [sectionStart, sectionStart + (sectionEnd - sectionStart) * 0.3];
    const exitRange = [sectionStart + (sectionEnd - sectionStart) * 0.7, sectionEnd];

    // Motion values
    let x: any = 0;
    let y: any = 0;
    let z: any = 0;
    let scale: any = 1;
    let opacity: any = 1;
    let rotateX: any = 0;
    let rotateY: any = 0;
    let filter: any = "blur(0px)";

    // Base visibility: fades in slightly before active and out slightly after
    const baseOpacity = useTransform(
        scrollYProgress,
        [sectionStart - 0.05, sectionStart, exitRange[0], sectionEnd, sectionEnd + 0.05],
        [0, 1, 1, 1, 0]
    );

    switch (index) {
        case 0: // Hero: Moves back into distance and slides left
            x = useTransform(scrollYProgress, exitRange, ["0%", "-100%"]);
            z = useTransform(scrollYProgress, exitRange, [0, -500]);
            rotateY = useTransform(scrollYProgress, exitRange, [0, -45]);
            break;

        case 1: // About: Pushes up and scales down deeply
            y = useTransform(scrollYProgress, exitRange, ["0%", "-120%"]);
            scale = useTransform(scrollYProgress, exitRange, [1, 0.4]);
            rotateX = useTransform(scrollYProgress, exitRange, [0, 25]);
            break;

        case 2: // Skills: Flies forward and diagonals out
            z = useTransform(scrollYProgress, exitRange, [0, 1000]);
            x = useTransform(scrollYProgress, exitRange, ["0%", "50%"]);
            y = useTransform(scrollYProgress, exitRange, ["0%", "-50%"]);
            opacity = useTransform(scrollYProgress, exitRange, [1, 0]);
            break;

        case 3: // Experience: Sideways flip
            rotateY = useTransform(scrollYProgress, exitRange, [0, 180]);
            x = useTransform(scrollYProgress, exitRange, ["0%", "-100%"]);
            scale = useTransform(scrollYProgress, exitRange, [1, 0.5]);
            break;

        case 4: // Projects: Drops down with heavy tilt
            y = useTransform(scrollYProgress, exitRange, ["0%", "100%"]);
            rotateX = useTransform(scrollYProgress, exitRange, [0, -90]);
            z = useTransform(scrollYProgress, exitRange, [0, -200]);
            break;

        case 5: // Certifications: Expands and blurs out
            scale = useTransform(scrollYProgress, exitRange, [1, 3]);
            filter = useTransform(scrollYProgress, exitRange, ["blur(0px)", "blur(40px)"]);
            opacity = useTransform(scrollYProgress, exitRange, [1, 0]);
            break;

        case 6: // Contact: Final
            break;
    }

    // Entrance animations (for sections > 0)
    const enterX = index > 0 ? useTransform(scrollYProgress, enterRange, ["100%", "0%"]) : 0;
    const enterZ = index > 0 ? useTransform(scrollYProgress, enterRange, [-1000, 0]) : 0;
    const enterRotateY = index > 0 ? useTransform(scrollYProgress, enterRange, [45, 0]) : 0;

    // Combine transforms
    const finalX = index === 0 ? x : (scrollYProgress.get() < enterRange[1] ? enterX : x);
    const finalZ = index === 0 ? z : (scrollYProgress.get() < enterRange[1] ? enterZ : z);
    const finalRotateY = index === 0 ? rotateY : (scrollYProgress.get() < enterRange[1] ? enterRotateY : rotateY);

    return (
        <motion.div
            style={{
                x: finalX,
                y,
                z: finalZ,
                scale,
                opacity: baseOpacity,
                rotateX,
                rotateY: finalRotateY,
                filter,
                perspective: 1000,
                zIndex: total - index
            }}
            className="absolute inset-0 h-full w-full flex items-center justify-center pointer-events-auto"
        >
            <div className="w-full h-full flex items-center justify-center transform-gpu">
                {children}
            </div>
        </motion.div>
    );
}
