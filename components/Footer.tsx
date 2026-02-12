import React from "react";
import { Instagram, Twitter, Linkedin, ArrowRight, Github } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-brand-black pt-24">
      {/* 1. Final CTA Section */}
      <div className="max-w-7xl mx-auto px-6 mb-24">
        <div className="relative overflow-hidden rounded-[3rem] bg-brand-primary px-8 py-20 text-center md:py-32">
          {/* Subtle pattern overlay */}
          <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />

          <h2 className="relative z-10 text-4xl md:text-7xl font-bold text-black mb-8 leading-tight">
            Ready to build <br /> your <span className="italic">legacy?</span>
          </h2>

          <p className="relative z-10 text-black/70 text-lg md:text-xl max-w-xl mx-auto mb-12 font-medium">
            Join the ranks of iconic brands. Let&apos;s create something that
            defines your industry.
          </p>

          <button className="relative z-10 bg-black text-white px-10 py-5 rounded-full font-bold text-lg hover:scale-105 transition-transform flex items-center gap-3 mx-auto">
            Get Started Now <ArrowRight />
          </button>
        </div>
      </div>

      {/* 2. Main Footer Links */}
      <div className="max-w-7xl mx-auto px-6 pb-12 border-t border-white/5 pt-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand Column */}
          <div className="col-span-2 lg:col-span-2">
            <div className="text-2xl font-bold text-white mb-6">
              ESTATE<span className="text-brand-primary">.</span>
            </div>
            <p className="text-brand-muted max-w-xs mb-8 leading-relaxed">
              A bespoke digital studio specializing in high-performance
              experiences for global brands.
            </p>
            <div className="flex gap-4">
              {[Instagram, Twitter, Linkedin, Github].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-brand-muted hover:text-brand-primary hover:border-brand-primary transition-all"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h4 className="text-white font-bold mb-6">Studio</h4>
            <ul className="space-y-4 text-brand-muted">
              <li>
                <a
                  href="#work"
                  className="hover:text-brand-primary transition-colors"
                >
                  Work
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="hover:text-brand-primary transition-colors"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="hover:text-brand-primary transition-colors"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#careers"
                  className="hover:text-brand-primary transition-colors"
                >
                  Careers
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Services</h4>
            <ul className="space-y-4 text-brand-muted">
              <li>
                <a
                  href="#"
                  className="hover:text-brand-primary transition-colors"
                >
                  Branding
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-brand-primary transition-colors"
                >
                  Web Dev
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-brand-primary transition-colors"
                >
                  SEO
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="hover:text-brand-primary transition-colors"
                >
                  Strategy
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Contact</h4>
            <ul className="space-y-4 text-brand-muted">
              <li>hello@estate.studio</li>
              <li>Lagos, Nigeria</li>
              <li>+234 800 ESTATE</li>
            </ul>
          </div>
        </div>

        {/* 3. Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5 text-brand-muted text-sm">
          <p>© 2026 ESTATE STUDIO. All rights reserved.</p>
          <div className="flex gap-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
