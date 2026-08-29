import { Menu, X } from "lucide-react";
import { navLinks } from "../navLinks";

export default function Navbar({
  mobileMenuOpen,
  onToggle,
}: {
  mobileMenuOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <nav className="relative z-30 flex items-center justify-between px-6 py-5 md:px-12 lg:px-16">
      <div className="flex items-center gap-10">
        <span className="text-lg font-semibold tracking-tight text-white sm:text-xl">
          Foldcraft
        </span>
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link}
              href="#"
              className="text-sm text-white/80 transition-colors hover:text-white"
            >
              {link}
            </a>
          ))}
        </div>
      </div>

      <a
        href="#"
        className="hidden rounded-lg bg-white px-5 py-2 text-sm font-medium text-black transition-transform hover:scale-105 md:inline-block"
      >
        Let's Talk
      </a>

      <button
        type="button"
        onClick={onToggle}
        aria-label="Toggle menu"
        className="relative z-50 flex h-10 w-10 items-center justify-center active:scale-90 md:hidden"
      >
        <Menu
          size={24}
          className={`absolute text-white transition-all duration-300 ${
            mobileMenuOpen ? "rotate-90 scale-0 opacity-0" : "rotate-0 scale-100 opacity-100"
          }`}
        />
        <X
          size={24}
          className={`absolute text-white transition-all duration-300 ${
            mobileMenuOpen ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-0 opacity-0"
          }`}
        />
      </button>
    </nav>
  );
}
