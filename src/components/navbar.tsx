"use client";
import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { ShoppingBag, Menu } from "lucide-react";

export function Navbar() {
    return (
        <nav className="fixed top-0 w-full z-50 border-b border-white/10 bg-black/50 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    {/* Brand Logo / Name */}
                    <Link href="/" className="text-xl font-bold tracking-tighter text-white">
                        METEOR
                    </Link>
                </div>

                <div className="hidden md:flex items-center gap-8">
                    <Link href="#" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">
                        Sound
                    </Link>
                    <Link href="#" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">
                        Design
                    </Link>
                    <Link href="#" className="text-sm font-medium text-zinc-400 hover:text-white transition-colors">
                        Specs
                    </Link>
                </div>

                <div className="flex items-center gap-4">
                    <button className="text-zinc-400 hover:text-white transition-colors">
                        <ShoppingBag className="w-5 h-5" />
                    </button>
                    <button className="md:hidden text-zinc-400 hover:text-white transition-colors">
                        <Menu className="w-5 h-5" />
                    </button>
                    <button className="hidden md:block bg-white text-black px-4 py-1.5 rounded-full text-sm font-medium hover:bg-zinc-200 transition-colors">
                        Pre-order
                    </button>
                </div>
            </div>
        </nav>
    );
}
