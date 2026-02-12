import React from "react";
import { ArrowUpRight } from "lucide-react";

const Portfolio = () => {
  type Project = {
    title: string;
    category: string;
    img: string;
    tall: boolean;
  };

  const projects: Project[] = [
    {
      title: "The Obsidian House",
      category: "Architecture / Web Design",
      img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800",
      tall: true, // For staggered effect
    },
    {
      title: "Ethereal Fragrance",
      category: "Branding / Identity",
      img: "https://images.unsplash.com/photo-1594122230689-45899d9e6f69?q=80&w=800",
      tall: false,
    },
    {
      title: "Gold Standard Tech",
      category: "Fintech Solution",
      img: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800",
      tall: false,
    },
    {
      title: "Aether Studio",
      category: "Interior Design",
      img: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=800",
      tall: true,
    },
  ];

  return (
    <section id="work" className="py-24 px-6 bg-brand-zinc">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="mb-20">
          <p className="text-brand-primary font-mono text-sm tracking-[0.2em] uppercase mb-4">
            {"// Selected Works"}
          </p>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <h2 className="text-4xl md:text-6xl font-bold text-white leading-tight">
              Crafting <span className="italic font-light">digital</span>{" "}
              legacies.
            </h2>
            <button className="w-fit px-8 py-4 rounded-full border border-white/10 text-white font-medium hover:bg-brand-primary hover:text-black hover:border-brand-primary transition-all duration-300">
              View All Archive
            </button>
          </div>
        </div>

        {/* Staggered Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className={`group cursor-pointer ${project.tall ? "md:mt-24" : ""}`}
            >
              {/* Image Container */}
              <div className="relative overflow-hidden rounded-3xl aspect-[4/5] bg-brand-black">
                <img
                  src={project.img}
                  alt={project.title}
                  className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700 ease-out"
                />

                {/* Overlay on Hover */}
                <div className="absolute inset-0 bg-brand-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                  {/* <div className="w-16 h-16 rounded-full bg-brand-primary text-black flex items-center justify-center scale-75 group-hover:scale-100 transition-transform duration-500">
                    <ArrowUpRight size={32} />
                  </div> */}
                </div>
              </div>

              {/* Project Info */}
              <div className="mt-6 flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-brand-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-brand-muted font-medium italic">
                    {project.category}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
