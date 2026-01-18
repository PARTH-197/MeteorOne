import { Battery, Bluetooth, ShieldCheck, Zap } from "lucide-react";

const features = [
    {
        name: "Active Noise Cancellation",
        description: "Silence the world with our advanced hybrid ANC technology that filters out up to 98% of low-frequency noise.",
        icon: ShieldCheck,
    },
    {
        name: "40-Hour Battery Life",
        description: "Keep the music playing for days. Fast charge for 5 minutes to get 4 hours of playback.",
        icon: Battery,
    },
    {
        name: "Titanium Drivers",
        description: "Custom-tuned 40mm titanium-coated drivers deliver crystal-clear highs and deep, resonant bass.",
        icon: Zap,
    },
    {
        name: "Seamless Connectivity",
        description: "Bluetooth 5.4 ensures a stable connection with ultra-low latency for gaming and movies.",
        icon: Bluetooth,
    },
];

export function FeaturesSection() {
    return (
        <section className="py-24 bg-zinc-950 relative overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                        Precision Engineering. <br />
                        <span className="text-zinc-500">Unmatched Performance.</span>
                    </h2>
                    <p className="text-zinc-400 max-w-2xl text-lg">
                        Every component of the Meteor headphones is crafted for audio perfection.
                        Experience sound as the artist intended.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="p-8 rounded-3xl bg-zinc-900/50 border border-zinc-800 hover:border-zinc-700 transition-colors group"
                        >
                            <div className="w-12 h-12 bg-zinc-800 rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300">
                                <feature.icon size={24} />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-3">{feature.name}</h3>
                            <p className="text-zinc-400 leading-relaxed text-sm">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
