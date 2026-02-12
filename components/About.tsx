import React from "react";

const About = () => {
  return (
    <section id="about" className="py-24 px-6 bg-brand-black">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          {/* Left: High-Impact Image */}
          <div className="w-full lg:w-1/2">
            <div className="relative group">
              <div className="absolute -inset-4 border border-brand-primary/20 rounded-3xl group-hover:inset-0 transition-all duration-500" />
              <img
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800"
                alt="Our Studio"
                className="relative rounded-2xl grayscale hover:grayscale-0 transition-all duration-700 object-cover w-full h-[500px]"
              />
              {/* Floating Stat Badge */}
              <div className="absolute -bottom-6 -right-6 bg-brand-primary p-8 rounded-2xl text-black">
                <p className="text-4xl font-bold mb-1">10+</p>
                <p className="text-xs font-bold uppercase tracking-widest">
                  Years of Craft
                </p>
              </div>
            </div>
          </div>

          {/* Right: Content */}
          <div className="w-full lg:w-1/2">
            <p className="text-brand-primary font-mono text-sm tracking-[0.2em] uppercase mb-6">
              {"// Our Philosophy"}
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 leading-tight">
              We believe in <span className="italic font-light">quality</span>{" "}
              over noise.
            </h2>
            <p className="text-brand-muted text-lg mb-8 leading-relaxed">
              In a digital world crowded with templates and "fast" solutions, we
              choose a different path. We treat every project as a unique piece
              of digital architecture.
            </p>

            {/* Principles List */}
            <ul className="space-y-6">
              {[
                {
                  title: "Bespoke Design",
                  desc: "No templates. Every pixel is intentional.",
                },
                {
                  title: "Technical Excellence",
                  desc: "Clean code that performs as well as it looks.",
                },
                {
                  title: "User-First Logic",
                  desc: "If it's not easy to use, it's not finished.",
                },
              ].map((item, i) => (
                <li key={i} className="flex gap-4">
                  <span className="text-brand-primary font-bold">
                    0{i + 1}.
                  </span>
                  <div>
                    <h4 className="text-white font-bold">{item.title}</h4>
                    <p className="text-brand-muted text-sm">{item.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
