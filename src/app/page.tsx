import { LandingPage } from "@/components/landing-page";
import { MeteorNavbar } from "@/components/meteor-navbar";

export default function Home() {
  return (
    <main className="relative bg-[#050505] selection:bg-white/30">
      <MeteorNavbar />
      <LandingPage />

      {/* Footer */}
      <footer className="py-24 bg-[#050505] text-center border-t border-white/5">
        <div className="container mx-auto px-6">
          <p className="text-white/20 text-sm tracking-tighter uppercase font-bold mb-4">Meteor Audio</p>
          <p className="text-white/40 text-xs text-balance max-w-sm mx-auto">
            © 2026 Meteor One. Engineered in orbit. Precision manufactured on Earth.
            All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}

