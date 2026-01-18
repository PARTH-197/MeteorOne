"use client";
import React from "react";
import { SparklesCore } from "./ui/sparkles";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function Hero() {
    return (
        <div className="h-screen relative w-full bg-black flex flex-col items-center justify-center overflow-hidden rounded-md">
            <div className="w-full absolute inset-0 h-screen">
                <SparklesCore
                    id="tsparticlesfullpage"
                    background="transparent"
                    minSize={0.6}
                    maxSize={1.4}
                    particleDensity={100}
                    className="w-full h-full"
                    particleColor="#FFFFFF"
                    speed={0.5}
                />
            </div>
            <div className="flex flex-col items-center justify-center gap-4 relative z-20 px-4">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-center"
                >
                    <h1 className="md:text-7xl text-5xl lg:text-9xl font-bold text-center text-white relative tracking-tighter">
                        METEOR
                    </h1>
                    <p className="mt-4 text-neutral-400 text-lg md:text-xl max-w-lg mx-auto text-center font-light tracking-wide">
                        Experience sound that defies gravity. Precision engineering meets celestial aesthetics.
                    </p>

                    <div className="mt-8 flex flex-col md:flex-row items-center justify-center gap-4">
                        <button className="px-8 py-3 bg-white text-black text-sm font-semibold rounded-full hover:bg-neutral-200 transition-all flex items-center gap-2">
                            Order Now <ArrowRight className="w-4 h-4" />
                        </button>
                        <button className="px-8 py-3 bg-transparent border border-neutral-700 text-white text-sm font-semibold rounded-full hover:bg-neutral-900 transition-all">
                            Watch Film
                        </button>
                    </div>
                </motion.div>
            </div>

            <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-black to-transparent z-10" />
        </div>
    );
}
