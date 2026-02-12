import React from "react";
import { ArrowRight } from "lucide-react";

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-6">
      {/* Background Gradient Blur */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[500px] bg-brand-primary/5 blur-[120px] rounded-full -z-10" />

      <div className="max-w-7xl mx-auto text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand-primary/20 bg-brand-primary/5 text-brand-primary text-xs font-bold tracking-widest uppercase mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-primary opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-primary"></span>
          </span>
          Now accepting Q2 Projects
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8 leading-[1.1]">
          We build <span className="text-brand-primary italic">iconic</span>{" "}
          <br />
          digital identities.
        </h1>

        {/* Sub-headline */}
        <p className="max-w-2xl mx-auto text-brand-muted text-lg md:text-xl mb-12 leading-relaxed">
          A design-led studio crafting bespoke high-performance websites for
          brands that refuse to be ignored.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="btn-primary w-full sm:w-auto flex items-center justify-center gap-2">
            Start a Project <ArrowRight size={18} />
          </button>
          <button className="w-full sm:w-auto px-8 py-3 rounded-full border border-white/10 hover:bg-white/5 transition-all text-white font-medium">
            View Archive
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
