import { useState } from "react";
import VideoBackground from "./components/VideoBackground";
import Navbar from "./components/Navbar";
import MobileMenu from "./components/MobileMenu";
import HeroContent from "./components/HeroContent";

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="relative h-screen w-full overflow-hidden bg-black font-geist">
      <VideoBackground />
      <Navbar mobileMenuOpen={mobileMenuOpen} onToggle={() => setMobileMenuOpen((v) => !v)} />
      <MobileMenu open={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)} />
      <HeroContent />
    </div>
  );
}
