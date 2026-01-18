"use client";

import { Info } from "lucide-react";

export function DesignSection() {
    return (
        <section id="design" className="py-24 bg-zinc-950">
            <div className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    <div className="flex-1 space-y-8">
                        <h2 className="text-3xl md:text-5xl font-bold text-white">
                            Designed for Comfort. <br />
                            <span className="text-zinc-500">Built to Last.</span>
                        </h2>

                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="w-8 h-8 rounded-full bg-zinc-900 flex items-center justify-center mt-1 shrink-0">
                                    <span className="text-white font-bold text-sm">01</span>
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white mb-2">Aerospace-Grade Titanium</h3>
                                    <p className="text-zinc-400">
                                        The headband frame is forged from pure titanium, offering incredible strength
                                        while remaining ultra-lightweight.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-8 h-8 rounded-full bg-zinc-900 flex items-center justify-center mt-1 shrink-0">
                                    <span className="text-white font-bold text-sm">02</span>
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white mb-2">Memory Foam Cushions</h3>
                                    <p className="text-zinc-400">
                                        Wrapped in breathable protein leather, our cloud-soft eaerpads mold
                                        perfectly to your ears for all-day comfort.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-8 h-8 rounded-full bg-zinc-900 flex items-center justify-center mt-1 shrink-0">
                                    <span className="text-white font-bold text-sm">03</span>
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-white mb-2">Intuitive Controls</h3>
                                    <p className="text-zinc-400">
                                        A dedicated Digital Crown allows you to precisely adjust volume,
                                        skip tracks, and answer calls with a simple turn.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex-1 relative">
                        <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/20 to-blue-500/20 rounded-3xl blur-3xl" />
                        <div className="relative aspect-square rounded-3xl bg-zinc-900/80 border border-zinc-800 flex items-center justify-center overflow-hidden">
                            {/* Placeholder for design image */}
                            <div className="text-center p-8">
                                <Info className="w-16 h-16 text-zinc-700 mx-auto mb-4" />
                                <p className="text-zinc-500">High-Fidelity Material Close-up</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
