"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { useLenis } from "./smooth-scroll";

export function MeteorNavbar() {
    const [scrolled, setScrolled] = useState(false);
    const lenis = useLenis();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
        e.preventDefault();
        if (lenis) {
            lenis.scrollTo(`#${id}`, { duration: 1.5 });
        } else {
            // Fallback
            document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <motion.nav
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
                ? "py-3 bg-black/70 backdrop-blur-xl border-b border-white/5"
                : "py-6 bg-transparent"
                }`}
        >
            <div className="container mx-auto px-6 flex items-center justify-between">
                <div className="flex items-center gap-8">
                    <a href="#" className="text-xl font-bold tracking-tighter text-white" onClick={(e) => scrollToSection(e, "overview")}>
                        METEOR
                    </a>

                    <div className="hidden md:flex items-center gap-6">
                        {["Overview", "Technology", "Sound", "Specs"].map((item) => (
                            <a
                                key={item}
                                href={`#${item.toLowerCase()}`}
                                onClick={(e) => scrollToSection(e, item.toLowerCase())}
                                className="text-[13px] font-medium text-white/50 hover:text-white transition-colors cursor-pointer"
                            >
                                {item}
                            </a>
                        ))}
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <button className="hidden sm:inline-flex text-[13px] font-medium text-white/70 hover:text-white transition-colors">
                        Sign In
                    </button>
                    <button className="bg-white text-black text-[13px] font-bold px-4 py-1.5 rounded-full hover:bg-zinc-200 transition-all flex items-center gap-1 group">
                        Experience One
                        <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                </div>
            </div>
        </motion.nav>
    );
}
