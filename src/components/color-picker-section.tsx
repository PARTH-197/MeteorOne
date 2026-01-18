"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

const colors = [
    {
        id: "silver",
        name: "Titanium Silver",
        hex: "#D1D5DB",
        src: "/meteor_color_silver.png"
    },
    {
        id: "black",
        name: "Midnight Black",
        hex: "#171717",
        src: "/meteor_color_black.png"
    },
    {
        id: "blue",
        name: "Nebula Blue",
        hex: "#1E3A8A",
        src: "/meteor_color_blue.png"
    },
    {
        id: "red",
        name: "Mars Red",
        hex: "#7F1D1D",
        src: "/meteor_color_red.png"
    }
];

export function ColorPickerSection() {
    const [selectedColor, setSelectedColor] = useState(colors[0]);

    return (
        <section className="py-24 bg-black overflow-hidden">
            <div className="container mx-auto px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12"
                >
                    <h2 className="text-4xl md:text-6xl font-bold text-white mb-4">
                        Express Your Orbit.
                    </h2>
                    <p className="text-white/60 text-lg">
                        Choose the finish that defines your style.
                    </p>
                </motion.div>

                <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-24">
                    {/* Image Display */}
                    <div className="relative w-full max-w-lg aspect-square">
                        <div className="absolute inset-0 bg-gradient-to-tr from-white/5 to-transparent rounded-full blur-[100px]" />

                        {/* Instant Switch - No Animation */}
                        <div className="relative w-full h-full z-10">
                            <Image
                                key={selectedColor.id}
                                src={selectedColor.src}
                                alt={selectedColor.name}
                                fill
                                className="object-contain"
                                priority
                            />
                        </div>
                    </div>

                    {/* Controls */}
                    <div className="space-y-8">
                        <div>
                            <h3 className="text-2xl font-bold text-white mb-2">{selectedColor.name}</h3>
                            <div className="h-1 w-12 bg-white/20 rounded-full mx-auto md:mx-0" />
                        </div>

                        <div className="flex items-center gap-4 justify-center md:justify-start">
                            {colors.map((color) => (
                                <button
                                    key={color.id}
                                    onClick={() => setSelectedColor(color)}
                                    className={`relative w-12 h-12 rounded-full border-2 transition-all duration-300 ${selectedColor.id === color.id
                                        ? "border-white scale-110"
                                        : "border-transparent hover:scale-105"
                                        }`}
                                >
                                    <span
                                        className="absolute inset-1 rounded-full"
                                        style={{ backgroundColor: color.hex }}
                                    />
                                    {selectedColor.id === color.id && (
                                        <motion.div
                                            layoutId="activeColorRing"
                                            className="absolute -inset-2 rounded-full border border-white/30"
                                            transition={{ duration: 0.3 }}
                                        />
                                    )}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
