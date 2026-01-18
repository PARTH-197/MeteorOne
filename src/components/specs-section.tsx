"use client";

import { motion } from "framer-motion";

const specsData = [
    {
        category: "Audio",
        items: [
            { label: "Driver Type", value: "40mm Dynamic Titanium" },
            { label: "Frequency Response", value: "4Hz - 40kHz" },
            { label: "Impedance", value: "32 Ohms" },
            { label: "Sensitivity", value: "105 dB SPL/1mW" },
            { label: "Distortion", value: "<0.1% @ 1kHz" },
        ]
    },
    {
        category: "Connectivity",
        items: [
            { label: "Wireless", value: "Bluetooth 5.4" },
            { label: "Codecs", value: "aptX Adaptive, AAC, SBC" },
            { label: "Range", value: "Up to 30m / 100ft" },
            { label: "Multi-point", value: "Up to 3 devices" },
        ]
    },
    {
        category: "Battery",
        items: [
            { label: "Playback Time", value: "40 Hours (ANC On)" },
            { label: "Charging Time", value: "2 Hours (0-100%)" },
            { label: "Fast Charge", value: "5 mins = 4 hours" },
            { label: "Charging Port", value: "USB-C" },
        ]
    },
    {
        category: "General",
        items: [
            { label: "Weight", value: "240g" },
            { label: "Materials", value: "Titanium, Protein Leather" },
            { label: "Microphones", value: "8x Beamforming Mics" },
            { label: "Water Resistance", value: "IPX4" },
        ]
    },
];

export function SpecsSection() {
    return (
        <section id="specs" className="py-32 bg-[#050505]">
            <div className="container mx-auto px-6 max-w-5xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="mb-24 text-center"
                >
                    <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
                        Technical Specifications
                    </h2>
                    <div className="h-1 w-24 bg-white/10 mx-auto rounded-full" />
                </motion.div>

                <div className="space-y-20">
                    {specsData.map((category, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.6, delay: idx * 0.1 }}
                        >
                            <h3 className="text-2xl font-bold text-white mb-8">
                                {category.category}
                            </h3>
                            <div className="border-t border-white/10">
                                {category.items.map((item, itemIdx) => (
                                    <motion.div
                                        key={itemIdx}
                                        initial={{ opacity: 0 }}
                                        whileInView={{ opacity: 1 }}
                                        transition={{ duration: 0.4, delay: itemIdx * 0.05 }}
                                        className="group relative grid grid-cols-1 md:grid-cols-2 py-6 border-b border-white/5 items-center hover:bg-white/5 transition-colors duration-300 px-4 -mx-4 rounded-xl"
                                    >
                                        <span className="text-white/60 font-medium group-hover:text-white transition-colors">
                                            {item.label}
                                        </span>
                                        <span className="text-white font-medium text-lg mt-1 md:mt-0 text-right md:text-left">
                                            {item.value}
                                        </span>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
