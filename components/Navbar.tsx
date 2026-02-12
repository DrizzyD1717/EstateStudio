"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, ArrowRight } from "lucide-react";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Logic: If scrolled more than 20px, activate the background
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent scrolling when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "unset";
  }, [mobileMenuOpen]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-[100] h-20 flex items-center transition-all duration-300 ${
          isScrolled
            ? "bg-brand-black/90 backdrop-blur-md border-b border-white/5"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 w-full flex items-center justify-between">
          {/* Logo - Stays centered vertically because of h-20 */}
          <a
            href="#"
            className="text-xl font-bold tracking-tighter text-brand-primary z-[110]"
          >
            ESTATE<span className="text-brand-primary">.</span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-10">
            {["Services", "Work", "About"].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-xs font-medium tracking-widest uppercase text-brand-muted hover:text-brand-primary transition-colors"
              >
                {item}
              </a>
            ))}
            <button className="bg-brand-primary text-black px-6 py-2 rounded-full font-bold text-sm hover:scale-105 transition-transform">
              Let's Talk
            </button>
          </div>

          {/* Mobile Toggle - Locked in place */}
          <button
            className="md:hidden text-white z-[110] p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay - Uses 'fixed' and 'inset-0' for full coverage */}
      <div
        className={`fixed inset-0 bg-brand-black z-[90] flex flex-col items-center justify-center gap-8 transition-all duration-500 md:hidden ${
          mobileMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        {["Services", "Work", "About"].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            onClick={() => setMobileMenuOpen(false)}
            className="text-4xl font-bold text-white active:text-brand-primary"
          >
            {item}
          </a>
        ))}
      </div>
    </>
  );
};

export default Navbar;
