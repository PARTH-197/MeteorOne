"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const steps = [
    {
        start: 0,
        end: 0.15,
        title: "Meteor One",
        subtitle: "Hear only what matters.",
        description: "Flagship wireless noise cancelling, re-engineered for a world that never stops.",
        align: "center" as const,
    },
    {
        start: 0.15,
        end: 0.4,
        title: "Precision Engineering",
        subtitle: "Engineered for silence.",
        description: "Custom drivers, sealed acoustic chambers, and optimized airflow deliver studio-grade clarity.",
        align: "left" as const,
    },
    {
        start: 0.4,
        end: 0.65,
        title: "Adaptive Intelligence",
        subtitle: "Noise cancelling, redefined.",
        description: "Multi-microphone array listens in every direction, adjusting to your environment in real-time.",
        align: "right" as const,
    },
    {
        start: 0.65,
        end: 0.85,
        title: "Lifelike Sound",
        subtitle: "Immersive clarity.",
        description: "High-performance drivers unlock detail, depth, and texture in every single track.",
        align: "left" as const,
    },
    {
        start: 0.85,
        end: 1,
        title: "Meteor One",
        subtitle: "Silence, perfected.",
        description: "Designed for focus, crafted for comfort. Experience the future of audio.",
        align: "center" as const,
        isFinal: true,
    },
];

export function ScrollytellingOverlay() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    return (
        <div ref={containerRef} className="absolute inset-0 pointer-events-none">
            {steps.map((step, index) => (
                <OverlaySection
                    key={index}
                    step={step}
                    progress={scrollYProgress}
                />
            ))}
        </div>
    );
}

function OverlaySection({ step, progress }: { step: typeof steps[0], progress: any }) {
    const opacity = useTransform(
        progress,
        [step.start, step.start + 0.05, step.end - 0.05, step.end],
        [0, 1, 1, 0]
    );

    const y = useTransform(
        progress,
        [step.start, step.end],
        [50, -50]
    );

    return (
        <motion.section
            style={{ opacity, y }}
            className={`h-screen sticky top-0 flex items-center px-12 md:px-24 ${step.align === "center" ? "justify-center text-center" :
                step.align === "left" ? "justify-start text-left" : "justify-end text-right"
                }`}
        >
            <div className="max-w-2xl">
                <motion.h2 className="text-5xl md:text-7xl font-bold tracking-tighter text-white mb-4">
                    {step.title}
                </motion.h2>
                <motion.h3 className="text-2xl md:text-3xl font-medium text-blue-500 mb-6">
                    {step.subtitle}
                </motion.h3>
                <motion.p className="text-lg md:text-xl text-white/50 leading-relaxed">
                    {step.description}
                </motion.p>

                {step.isFinal && (
                    <div className="mt-12 pointer-events-auto">
                        <button className="bg-white text-black font-bold px-8 py-4 rounded-full hover:bg-zinc-200 transition-all text-lg">
                            Get Meteor One
                        </button>
                    </div>
                )}
            </div>
        </motion.section>
    );
}
