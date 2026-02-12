import React from "react";
import { Monitor, Compass, BarChart3, ArrowUpRight } from "lucide-react";

const Services = () => {
  const offerings = [
    {
      title: "Digital Architecture",
      desc: "Building high-performance web applications using React and Next.js. Focus on speed, SEO, and scalability.",
      icon: <Monitor className="w-8 h-8" />,
    },
    {
      title: "Brand Strategy",
      desc: "Defining your visual identity with iconic logos and color systems that command attention in your industry.",
      icon: <Compass className="w-8 h-8" />,
    },
    {
      title: "Growth Analytics",
      desc: "Data-driven marketing strategies that turn traffic into conversion through rigorous A/B testing.",
      icon: <BarChart3 className="w-8 h-8" />,
    },
  ];

  return (
    <section id="services" className="py-24 px-6 bg-brand-black">
      <div className="max-w-7xl mx-auto">
        {/* Header Logic */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="max-w-xl">
            <p className="text-brand-primary font-mono text-sm tracking-[0.2em] uppercase mb-4">
              {"// Our Capabilities"}
            </p>
            <h2 className="text-4xl md:text-6xl font-bold text-white leading-tight">
              We solve problems with{" "}
              <span className="text-brand-muted italic font-light">
                design-led
              </span>{" "}
              solutions.
            </h2>
          </div>
          <div className="mt-8 md:mt-0">
            <p className="text-brand-muted text-lg max-w-xs">
              Tailored services for businesses ready to scale their digital
              presence.
            </p>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {offerings.map((item, idx) => (
            <div
              key={idx}
              className="group relative p-8 rounded-2xl bg-brand-zinc border border-white/5 transition-all duration-500 hover:border-brand-primary/40 hover:-translate-y-2"
            >
              {/* Icon & Top Row */}
              <div className="flex justify-between items-start mb-12">
                <div className="p-3 rounded-lg bg-brand-black text-brand-primary group-hover:bg-brand-primary group-hover:text-black transition-colors duration-500">
                  {item.icon}
                </div>
                <ArrowUpRight className="text-brand-muted opacity-0 group-hover:opacity-100 group-hover:text-brand-primary transition-all duration-500" />
              </div>

              {/* Text Content */}
              <h3 className="text-2xl font-bold text-white mb-4">
                {item.title}
              </h3>
              <p className="text-brand-muted leading-relaxed mb-8">
                {item.desc}
              </p>

              {/* Subtle Numbering for extra detail */}
              <span className="absolute bottom-8 right-8 text-4xl font-bold text-white/[0.02] group-hover:text-brand-primary/10 transition-colors">
                0{idx + 1}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
