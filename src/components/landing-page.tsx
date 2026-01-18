"use client";

import React, { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { Play, Flashlight, FlashlightOff } from "lucide-react";
import { ThreeDViewer } from "./three-d-viewer";
import { WaveAnimation } from "./wave-animation";
import { animate } from "framer-motion";
import { SpecsSection } from "./specs-section";
import { ColorPickerSection } from "./color-picker-section";
import { ThreeDImageCarousel } from "./ui/three-d-image-carousel";
import { LiquidEffectAnimation } from "./ui/liquid-effect-animation";

function CountUpAnimation({ target, trigger }: { target: number, trigger: boolean }) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        if (trigger) {
            const controls = animate(0, target, {
                duration: 2.5,
                ease: "circOut",
                onUpdate: (value) => setCount(Math.floor(value))
            });
            return () => controls.stop();
        }
    }, [trigger, target]);

    return <span>{count}</span>;
}


export function LandingPage() {
    // Scroll refs for new sections
    const refTechHeader = useRef(null);
    const refANC = useRef(null);
    const refDriver = useRef(null);
    const refSpatial = useRef(null);
    const refComfort = useRef(null);

    const { scrollYProgress: scrollANC } = useScroll({ target: refANC, offset: ["start end", "end start"] });
    const { scrollYProgress: scrollDriver } = useScroll({ target: refDriver, offset: ["start end", "end start"] });
    const { scrollYProgress: scrollSpatial } = useScroll({ target: refSpatial, offset: ["start end", "end start"] });
    const { scrollYProgress: scrollComfort } = useScroll({ target: refComfort, offset: ["start end", "end start"] });

    // Particles State (Fixes Hydration Error)
    const [particles, setParticles] = useState<{ left: string; top: string; width: number; height: number; delay: number; duration: number }[]>([]);
    const [isTorchOn, setIsTorchOn] = useState(false);

    useEffect(() => {
        setParticles([...Array(6)].map(() => ({
            left: `${20 + Math.random() * 60}%`,
            top: `${20 + Math.random() * 60}%`,
            width: Math.random() * 60 + 20,
            height: Math.random() * 60 + 20,
            delay: Math.random() * 2,
            duration: 3 + Math.random() * 2
        })));
    }, []);

    // --- ANIMATIONS (Balanced Timing) ---
    const refBattery = useRef(null);
    const refHeadband = useRef(null);

    // Battery starts much earlier (start 90% of viewport)
    const { scrollYProgress: scrollBattery } = useScroll({ target: refBattery, offset: ["start 0.9", "end center"] });
    const { scrollYProgress: scrollHeadband } = useScroll({ target: refHeadband, offset: ["start 0.8", "center center"] });

    // 1. ANC: Waves Fade Out (Chaos -> Silence)
    // Start slightly later to avoid "too early" feel (KEEP EXISTING)
    const ancWaveOpacity = useTransform(scrollANC, [0.15, 0.6], [0.8, 0]);
    const ancImgScale = useTransform(scrollANC, [0.1, 0.7], [1, 1.05]);
    const ancTextOpacity = useTransform(scrollANC, [0.3, 0.6], [0, 1]);

    // 2. Driver: Internal Reveal (X-Ray)
    const driverRevealOpacity = useTransform(scrollDriver, [0.25, 0.65], [0, 1]);
    const driverScale = useTransform(scrollDriver, [0.1, 0.7], [1, 1.1]);
    const driverTextOpacity = useTransform(scrollDriver, [0.3, 0.6], [0, 1]);

    // 3. Spatial: Subtle Rings (Space, Depth)
    const spatialRingOpacity = useTransform(scrollSpatial, [0.15, 0.5], [0, 0.6]);
    const spatialRotation = useTransform(scrollSpatial, [0, 1], [0, 15]);
    const spatialTextOpacity = useTransform(scrollSpatial, [0.3, 0.6], [0, 1]); // Text starts later

    // 4. Comfort: Breathing (Softness)
    const comfortScale = useTransform(scrollComfort, [0.25, 0.55, 0.85], [1, 1.02, 1]);
    const comfortTextOpacity = useTransform(scrollComfort, [0.3, 0.6], [0, 1]);

    // 5. Battery: Charging Effect (Timing adjusted)
    const batteryFill = useTransform(scrollBattery, [0, 0.8], [0, 1]);
    const batteryOpacity = useTransform(scrollBattery, [0, 0.4], [0, 1]); // Fades in very early

    // 6. Headband: Arrow Reveal
    const headbandLine = useTransform(scrollHeadband, [0, 0.6], [0, 1]);
    const headbandTextOpacity = useTransform(scrollHeadband, [0.5, 0.8], [0, 1]); // Text appears as line finishes

    // Helper for counting number
    function CountUp({ target }: { target: number }) {
        const [count, setCount] = useState(0);
        const ref = useRef(null);
        const isInView = useTransform(scrollBattery, (v) => v > 0.2);

        useEffect(() => {
            const controls = animate(0, target, {
                duration: 2,
                ease: "easeOut",
                onUpdate: (value) => setCount(Math.floor(value))
            });
            return () => controls.stop();
        }, [target]);

        // Trigger animation when in view (simplified for this context, using pure scroll for fill)
        // Actually, let's just use scroll for the "fill" and a standard effect for the number when visible

        return <span>{count}</span>;
    }

    // We'll move CountUp outside or simplify inside the render to avoid hook rules issues if used inline. 
    // Let's implement the logic directly in the section using a motion value for the number if possible, or just Framer's animate.
    // Better yet, let's use a specialized component defined OUTSIDE LandingPage.


    return (
        <div className="bg-[#050505] text-white overflow-hidden w-full font-sans selection:bg-white/20">
            {/* 1. HERO SECTION */}
            <section id="overview" className="relative h-screen flex flex-col items-center justify-center overflow-hidden">
                {/* Background Liquid Effect */}
                <LiquidEffectAnimation className="absolute z-0 opacity-60" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black z-0 pointer-events-none" />

                <div className="z-10 text-center space-y-6">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="text-6xl md:text-9xl font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40"
                    >
                        METEOR ONE
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5, duration: 1 }}
                        className="text-white/60 text-lg md:text-xl tracking-wide uppercase"
                    >
                        Sound Beyond Atmosphere
                    </motion.p>
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 50 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 1.2, ease: "circOut" }}
                    className="relative w-full max-w-5xl aspect-square md:aspect-video mt-8 md:-mt-12 pointer-events-none z-10"
                >
                    <Image
                        src="/meteor_headphones_hero.png"
                        alt="Meteor One Hero"
                        fill
                        className="object-contain"
                        priority
                    />
                </motion.div>
            </section>

            {/* 🛠️ 360 DEGREE VIEW SECTION (Kept as is, it's good) */}
            <section className="relative h-[80vh] bg-[#050505] flex flex-col items-center justify-center py-12">
                <div className="text-center mb-8">
                    <h2 className="text-4xl font-bold tracking-tight">Interactive Design</h2>
                    <p className="text-white/40 text-sm tracking-widest uppercase mt-2">Drag to Rotate</p>
                </div>
                <div className="w-full max-w-5xl h-full cursor-grab active:cursor-grabbing">
                    <ThreeDViewer />
                </div>
            </section>

            {/* --- ENGINEERING HEADER --- */}
            <section id="technology" className="py-32 flex flex-col items-center justify-center text-center px-6">
                <h2 className="text-sm tracking-[0.3em] uppercase text-white/50 mb-6">Technology behind Meteor One</h2>
                <h3 className="text-4xl md:text-6xl font-bold max-w-3xl leading-tight text-white/90">
                    Engineered for performance.<br />
                    <span className="text-white/40">Tuned for perfection.</span>
                </h3>
            </section>

            {/* ⚙️ TECH 1: ADAPTIVE NOISE CANCELLATION */}
            <section id="sound" ref={refANC} className="relative h-[130vh] flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#050505] to-[#0a0a0a]">
                <div className="relative w-full max-w-4xl aspect-square md:aspect-video flex items-center justify-center">
                    {/* Abstract Blur Waves */}
                    <motion.div style={{ opacity: ancWaveOpacity }} className="absolute inset-0 flex items-center justify-center">
                        <div className="w-[60%] h-[60%] border-[2px] border-white/10 rounded-full blur-[40px] animate-pulse" />
                        <div className="absolute w-[80%] h-[80%] border-[1px] border-white/5 rounded-full blur-[60px]" />
                        <div className="absolute w-[100%] h-[100%] border-[1px] border-white/5 rounded-full blur-[80px]" />
                    </motion.div>

                    <motion.div style={{ scale: ancImgScale }} className="relative w-full h-full z-10">
                        <Image src="/meteor_headphones_hero.png" alt="Headphones Front" fill className="object-contain" />
                    </motion.div>

                    <motion.div style={{ opacity: ancTextOpacity }} className="absolute bottom-12 md:bottom-24 text-center z-20 space-y-4 bg-black/40 backdrop-blur-md p-6 rounded-2xl border border-white/10 shadow-2xl">
                        <h4 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">Adaptive Noise Cancellation</h4>
                        <p className="text-white/60 text-lg max-w-md mx-auto">
                            Meteor One continuously analyzes your environment and removes unwanted sound in real time.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* ⚙️ TECH 2: METEOR DRIVER SYSTEM (Reveal) */}
            <section ref={refDriver} className="relative h-[130vh] flex flex-col items-center justify-center overflow-hidden bg-[#080808]">
                {/* Subtle radial gradient background */}
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zinc-900/20 via-[#080808] to-[#080808]" />

                <div className="relative w-full max-w-5xl aspect-square md:aspect-video flex items-center justify-center z-10">
                    <motion.div style={{ scale: driverScale }} className="relative w-full h-full">
                        {/* Base Layer: Closed Ear Cup */}
                        <div className="absolute inset-0 z-10">
                            <Image src="/meteor_headphones_angle.png" alt="Driver Exterior" fill className="object-contain" />
                        </div>

                        {/* Reveal Layer: Internal Driver (Masked or fading in on top) */}
                        <motion.div style={{ opacity: driverRevealOpacity }} className="absolute inset-0 z-20">
                            <Image src="/meteor_headphones_driver_internal_v2.png" alt="Driver Internal" fill className="object-contain scale-110" />
                        </motion.div>
                    </motion.div>

                    <motion.div style={{ opacity: driverTextOpacity }} className="absolute md:right-12 bottom-12 md:bottom-auto text-center md:text-right z-30 space-y-4 max-w-sm">
                        <h4 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">Meteor Driver System</h4>
                        <p className="text-white/60 text-lg">
                            Precision-tuned drivers deliver deep bass and pure detail across every frequency.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* ⚙️ TECH 3: SPATIAL SOUND ARCHITECTURE */}
            <section ref={refSpatial} className="relative h-[180vh] flex flex-col items-center justify-center overflow-hidden bg-black">
                <div className="relative w-full max-w-6xl aspect-square md:aspect-video flex items-center justify-center">

                    {/* 🔌 INTERACTIVE STUDIO LIGHT (Replica of Reference) */}
                    <div className="absolute top-10 left-10 md:top-20 md:left-20 z-50 group">
                        <button
                            onClick={() => setIsTorchOn(!isTorchOn)}
                            className="relative w-40 h-40 rounded-full transition-transform duration-300 hover:scale-105 active:scale-95 focus:outline-none"
                        >
                            <Image
                                src="/meteor_studio_light.png"
                                alt="Studio Light"
                                fill
                                className={`object-contain transition-all duration-300 ${isTorchOn ? "brightness-150 drop-shadow-[0_0_50px_rgba(255,255,255,0.8)]" : "brightness-50 opacity-50 hover:brightness-75 hover:opacity-100"}`}
                            />
                        </button>
                    </div>


                    {/* 🎮 MAIN HEADPHONE REVEAL */}
                    <div className="relative w-full h-full z-20">
                        {/* The Image - Flipped & Rotated to face the light */}
                        <div className="relative w-full h-full transform -scale-x-100 -rotate-12">
                            <Image src="/meteor_headphones_angle.png" alt="Spatial Audio" fill className="object-contain" />
                        </div>

                        {/* 🌑 DARKNESS OVERLAY (Solid Dark Background Logic) */}
                        <motion.div
                            className="absolute inset-0 bg-black z-30"
                            animate={{ opacity: isTorchOn ? 0 : 0.98 }}
                            transition={{ duration: 0.4, ease: "easeInOut" }}
                        />

                        {/* Active Highlights when Lit */}
                        <motion.div
                            className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/20 to-white/0 z-30 mix-blend-overlay pointer-events-none"
                            animate={{ opacity: isTorchOn ? 1 : 0 }}
                        />
                    </div>

                    <div className="absolute md:left-12 bottom-12 md:bottom-auto text-center md:text-left z-30 space-y-4 max-w-sm">
                        <h4 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">Spatial Sound Architecture</h4>
                        <p className="text-white/60 text-lg">
                            Sound that surrounds you with depth, direction, and realism.
                        </p>
                    </div>
                </div>
            </section>

            {/* ⚙️ TECH 4: SMART COMFORT MESH */}
            <section ref={refComfort} className="relative h-[130vh] flex flex-col items-center justify-center overflow-hidden bg-[#050505]">
                <div className="relative w-full max-w-4xl aspect-square md:aspect-video flex items-center justify-center">
                    {/* Airflow Particles */}
                    <div className="absolute inset-0 pointer-events-none z-0">
                        {particles.map((p, i) => (
                            <motion.div
                                key={i}
                                className="absolute bg-white/10 rounded-full blur-2xl"
                                style={{
                                    left: p.left,
                                    top: p.top,
                                    width: p.width,
                                    height: p.height,
                                }}
                                animate={{
                                    y: [0, -40, 0],
                                    opacity: [0, 0.4, 0],
                                    scale: [0.8, 1.2, 0.8],
                                }}
                                transition={{
                                    duration: p.duration,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                    delay: p.delay,
                                }}
                            />
                        ))}
                    </div>

                    <motion.div style={{ scale: comfortScale }} className="relative w-full h-full z-10 origin-center">
                        <Image src="/meteor_headphones_detail_earcup.png" alt="Comfort Mesh" fill className="object-contain" />
                        {/* Subtle Shimmer Overlay */}
                        <motion.div
                            className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent skew-x-12"
                            animate={{ x: ["-100%", "200%"] }}
                            transition={{ duration: 3, repeat: Infinity, repeatDelay: 3, ease: "easeInOut" }}
                        />
                    </motion.div>

                    <motion.div style={{ opacity: comfortTextOpacity }} className="absolute bottom-12 text-center z-20 space-y-4 bg-black/40 backdrop-blur-md p-6 rounded-2xl border border-white/10 shadow-2xl">
                        <h4 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">Smart Comfort Mesh</h4>
                        <p className="text-white/60 text-lg max-w-md mx-auto">
                            Breathable materials and adaptive cushioning for all-day wear.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* 🔋 RESTORED: BATTERY SECTION */}
            <section ref={refBattery} className="relative h-[100vh] flex flex-col md:flex-row items-center justify-between px-12 md:px-24 bg-[#080808] border-t border-white/5">
                <motion.div style={{ opacity: batteryOpacity }} className="w-full md:w-1/2 space-y-6 z-10 pl-6 md:pl-12 order-2 md:order-1">
                    <div className="flex items-baseline space-x-4">
                        <h3 className="text-8xl md:text-[10rem] font-bold text-white tracking-tighter leading-none">
                            <CountUpAnimation target={40} trigger={true} />
                        </h3>
                        <span className="text-4xl font-bold text-white/40">HRS</span>
                    </div>

                    <p className="text-xl md:text-2xl text-white/60 max-w-md">
                        Listening time on a single charge. <span className="text-white">With ANC enabled.</span><br />
                        <span className="text-white/30 text-base block mt-4 border-l-2 border-white/20 pl-4">
                            <span className="text-teal-400 font-bold">Fast Charge:</span> Plus 3 hours of playback from just a 5-minute charge.
                        </span>
                    </p>
                </motion.div>

                <div className="relative w-full md:w-1/2 aspect-square flex items-center justify-center order-1 md:order-2">
                    {/* Dynamic Charging Ring */}
                    <div className="absolute inset-0 border-[1px] border-white/5 rounded-full scale-90" />

                    {/* SVG Progress Circle */}
                    <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full -rotate-90 scale-90 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
                        <circle cx="50" cy="50" r="48" fill="none" stroke="#222" strokeWidth="2" />
                        <motion.circle
                            cx="50" cy="50" r="48"
                            fill="none"
                            stroke="white"
                            strokeWidth="2"
                            strokeLinecap="round"
                            style={{ pathLength: batteryFill }}
                        />
                    </svg>

                    {/* Inner Content - NEW ASSET */}
                    <div className="relative w-[55%] h-[55%] z-10">
                        <Image src="/meteor_internal_battery_hologram.png" alt="Battery Hologram" fill className="object-contain" />
                        {/* Lightning Icon */}
                        <motion.div
                            style={{ opacity: batteryFill }}
                            className="absolute top-0 right-0 p-3 bg-white text-black rounded-full shadow-[0_0_20px_rgba(255,255,255,0.5)]"
                        >
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" /></svg>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* 🛠️ NEW: HEADBAND ARROW SECTION */}
            <section ref={refHeadband} className="relative h-[80vh] flex items-center justify-center bg-[#0a0a0a] overflow-hidden">
                <div className="relative w-full max-w-6xl flex items-center justify-center">
                    {/* Headband Image */}
                    <div className="relative w-full h-[60vh]">
                        <Image src="/meteor_headphones_detail_headband.png" alt="Headband Detail" fill className="object-cover md:object-contain" />
                    </div>

                    {/* Arrow Animation Layer */}
                    <div className="absolute inset-0 pointer-events-none z-20">
                        {/* Arrow pointing to the mesh */}
                        <svg className="w-full h-full overflow-visible">
                            {/* Line from left edge (10%) to closer to center (40%) */}
                            <motion.path
                                d="M 10 300 L 400 300" // Simplified pixel coords, assuming container is large. Better: % in CSS.
                            // Let's try CSS logic:
                            // d="M 10% 50% L 40% 50%" is invalid in SVG path d.
                            // We stick to pixel approx or logic. For responsive, simpler is using a div line.
                            // BUT user asked for "arrow comes out".
                            // Let's use a div with border-bottom that animates width.
                            />
                        </svg>

                        {/* Implementing Arrow via CSS/Divs for responsiveness */}
                        <motion.div
                            className="absolute left-[5%] top-[50%] h-[2px] bg-white origin-left"
                            style={{ scaleX: headbandLine, width: '30%' }}
                        >
                            <div className="absolute right-0 -top-[4px] w-2 h-2 border-t-2 border-r-2 border-white rotate-45" />
                        </motion.div>

                        {/* Text Reveal at START of arrow (or end? "arrow comes out... tells quality") */}
                        <motion.div
                            style={{ opacity: headbandTextOpacity }}
                            className="absolute left-[5%] top-[35%] bg-black/80 backdrop-blur-md border border-white/20 p-6 rounded-xl max-w-xs"
                        >
                            <h4 className="text-xl font-bold mb-2">Zero-Gravity Knit Mesh</h4>
                            <p className="text-sm text-white/70">
                                Distributes weight evenly across the head, reducing pressure for marathon listening sessions.
                            </p>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* 🏙️ RESTORED: LIFESTYLE GALLERY */}
            <section className="relative py-24 bg-black overflow-hidden">
                <div className="container mx-auto px-6 text-center">
                    <h2 className="text-3xl md:text-5xl font-bold mb-12 tracking-tight text-white">Designed for Life</h2>

                    {/* 3D CAROUSEL */}
                    <div className="w-full flex justify-center">
                        <ThreeDImageCarousel
                            slides={[
                                { id: 1, src: "/meteor_lifestyle_shot.png", href: "#" },
                                { id: 2, src: "/meteor_headphones_detail_earcup.png", href: "#" },
                                { id: 3, src: "/meteor_headphones_assembly.png", href: "#" },
                                { id: 4, src: "/meteor_headphones_detail_headband.png", href: "#" },
                                { id: 5, src: "/meteor_headphones_angle.png", href: "#" },
                            ]}
                            autoplay={true}
                            delay={3}
                            className=""
                        />
                    </div>
                </div>
            </section>

            {/* 🎨 NEW: COLOR PICKER SECTION */}
            <ColorPickerSection />

            {/* 📊 RESTORED: SPECS SECTION */}
            <SpecsSection />

            {/* 5. CTA SECTION */}
            <section className="relative py-48 px-6 flex flex-col items-center justify-center text-center">
                <div className="relative w-full max-w-2xl aspect-square md:aspect-video mb-12">
                    <Image
                        src="/meteor_headphones_cta.png"
                        alt="Product Final"
                        fill
                        className="object-contain drop-shadow-[0_0_100px_rgba(255,255,255,0.1)]"
                    />
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="space-y-8 z-10"
                >
                    <h2 className="text-5xl md:text-8xl font-bold tracking-tighter">
                        READY FOR <br /> LIFTOFF?
                    </h2>
                    <div className="flex flex-col md:flex-row items-center gap-6 justify-center">
                        <button className="bg-white text-black px-12 py-4 rounded-full text-lg font-bold tracking-wide hover:scale-105 transition-transform">
                            PRE-ORDER NOW - $399
                        </button>
                        <button className="px-12 py-4 rounded-full text-lg font-medium text-white border border-white/20 hover:bg-white/5 transition-colors">
                            VIEW SPECS
                        </button>
                    </div>
                    <p className="text-white/40 text-sm mt-8">
                        Shipping begins Fall 2026. Limited First Edition.
                    </p>
                </motion.div>
            </section>
        </div>
    );
}
