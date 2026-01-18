"use client";

import { Activity, Music, Waves } from "lucide-react";

export function SoundSection() {
    return (
        <section id="sound" className="py-24 bg-black relative overflow-hidden">
            {/* Abstract Background Element */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-900/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-20">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                        Immersive Audio Technology
                    </h2>
                    <p className="text-zinc-400 max-w-2xl mx-auto text-lg pt-4">
                        Don't just hear the music. Feel it. Our proprietary audio architecture
                        delivers deep, punchy bass without overpowering the mids and highs.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="bg-zinc-900/50 p-8 rounded-3xl border border-zinc-800 backdrop-blur-sm">
                        <Activity className="text-indigo-500 mb-6" size={40} />
                        <h3 className="text-2xl font-bold text-white mb-4">Adaptive EQ</h3>
                        <p className="text-zinc-400 leading-relaxed">
                            Automatically tunes music to your ear shape and the fit of the headphones
                            for a consistent listening experience.
                        </p>
                    </div>

                    <div className="bg-zinc-900/50 p-8 rounded-3xl border border-zinc-800 backdrop-blur-sm">
                        <Waves className="text-purple-500 mb-6" size={40} />
                        <h3 className="text-2xl font-bold text-white mb-4">Spatial Audio</h3>
                        <p className="text-zinc-400 leading-relaxed">
                            Dynamic head tracking places sound all around you, creating a theater-like
                            experience for movies and shows.
                        </p>
                    </div>

                    <div className="bg-zinc-900/50 p-8 rounded-3xl border border-zinc-800 backdrop-blur-sm">
                        <Music className="text-pink-500 mb-6" size={40} />
                        <h3 className="text-2xl font-bold text-white mb-4">Lossless Audio</h3>
                        <p className="text-zinc-400 leading-relaxed">
                            Support for high-resolution audio codecs ensures you hear every detail,
                            nuance, and emotion in your favorite tracks.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}
