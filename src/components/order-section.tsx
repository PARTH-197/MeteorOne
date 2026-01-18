"use client";

import { Check, ArrowRight } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const colors = [
    { name: "Obsidian Black", value: "bg-zinc-950", border: "border-zinc-800" },
    { name: "Lunar Silver", value: "bg-zinc-200", border: "border-white" },
    { name: "Nebula Blue", value: "bg-blue-950", border: "border-blue-800" },
];

export function OrderSection() {
    const [selectedColor, setSelectedColor] = useState(0);

    return (
        <section id="order" className="py-24 bg-black relative">
            <div className="absolute inset-0 bg-gradient-to-b from-zinc-950 to-black pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    {/* Product Preview */}
                    <div className="relative aspect-square md:aspect-auto md:h-[600px] rounded-3xl bg-zinc-900 overflow-hidden group">
                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zinc-800 to-zinc-950" />
                        <div className="absolute inset-0 flex items-center justify-center">
                            {/* This would ideally be a 3D model or high-quality image */}
                            <div className="w-64 h-64 md:w-80 md:h-80 rounded-full bg-gradient-to-tr from-zinc-800 to-zinc-700 shadow-2xl animate-float"></div>
                        </div>
                    </div>

                    {/* Order Details */}
                    <div>
                        <div className="inline-flex items-center px-3 py-1 rounded-full border border-zinc-800 bg-zinc-900/50 text-xs text-white mb-6">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-500 mr-2 animate-pulse" />
                            In Stock - Ready to Ship
                        </div>

                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                            Meteor One
                        </h2>
                        <div className="flex items-baseline gap-2 mb-6">
                            <span className="text-3xl font-bold text-white">$299</span>
                            <span className="text-zinc-500 line-through">$349</span>
                        </div>

                        <p className="text-zinc-400 mb-8 leading-relaxed">
                            Experience the future of audio. Includes the Meteor One headphones,
                            protective travel case, USB-C charging cable, and airline adapter.
                        </p>

                        <div className="mb-8">
                            <label className="block text-sm text-zinc-400 mb-3">Select Finish</label>
                            <div className="flex gap-4">
                                {colors.map((color, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setSelectedColor(index)}
                                        className={cn(
                                            "w-12 h-12 rounded-full border-2 transition-all duration-300 relative",
                                            color.value,
                                            selectedColor === index
                                                ? "border-white scale-110 shadow-lg shadow-white/10"
                                                : "border-transparent opacity-50 hover:opacity-100"
                                        )}
                                        aria-label={`Select ${color.name}`}
                                    >
                                        {selectedColor === index && (
                                            <Check className={cn(
                                                "w-5 h-5 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2",
                                                color.name === "Lunar Silver" ? "text-black" : "text-white"
                                            )} />
                                        )}
                                    </button>
                                ))}
                            </div>
                            <p className="mt-3 text-sm text-white font-medium">{colors[selectedColor].name}</p>
                        </div>

                        <button className="w-full bg-white text-black font-bold py-4 rounded-xl hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2 group">
                            Order Now
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                        <p className="mt-4 text-center text-xs text-zinc-500">
                            Free shipping worldwide • 30-day money-back guarantee
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
