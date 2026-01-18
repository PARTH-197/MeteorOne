"use client";

import { Mail, Send } from "lucide-react";

export function ContactSection() {
    return (
        <section className="py-24 bg-zinc-950 border-t border-zinc-900">
            <div className="container mx-auto px-6 text-center">
                <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                    Stay Connected
                </h2>
                <p className="text-zinc-400 max-w-xl mx-auto mb-10 text-lg">
                    Join our newsletter for exclusive updates, early access to new drops,
                    and behind-the-scenes content from Meteor Audio.
                </p>

                <form
                    className="max-w-md mx-auto relative group"
                    onSubmit={(e) => e.preventDefault()}
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition-opacity duration-300"></div>
                    <div className="relative flex items-center bg-zinc-900 rounded-2xl border border-zinc-800 p-2 focus-within:border-zinc-700 transition-colors">
                        <Mail className="ml-4 text-zinc-500" size={20} />
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="w-full bg-transparent text-white px-4 py-3 focus:outline-none placeholder:text-zinc-600"
                        />
                        <button
                            type="submit"
                            className="bg-white text-black p-3 rounded-xl hover:bg-zinc-200 transition-colors"
                        >
                            <Send size={20} />
                        </button>
                    </div>
                </form>

                <div className="mt-16 flex flex-wrap justify-center gap-8 text-zinc-500 text-sm">
                    <a href="#" className="hover:text-white transition-colors">Support</a>
                    <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                    <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    <a href="#" className="hover:text-white transition-colors">Twitter</a>
                    <a href="#" className="hover:text-white transition-colors">Instagram</a>
                </div>
            </div>
        </section>
    );
}
