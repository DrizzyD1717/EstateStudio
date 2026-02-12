import React from "react";
import { Star, Quote } from "lucide-react";

const Testimonials = () => {
  const reviews = [
    {
      name: "Marcus Aurelius",
      role: "CEO, Obsidian House",
      text: "The level of detail and craft they brought to our digital presence was unparalleled. They didn't just build a site; they built a legacy.",
      size: "md:col-span-2", // This card will be wider
    },
    {
      name: "Elena Vance",
      role: "Founder, Ethereal",
      text: "Sophistication in every pixel. Our brand identity finally feels as luxury as the products we create.",
      size: "md:col-span-1",
    },
    {
      name: "Julian Thorne",
      role: "Director, Gold Standard",
      text: "They understood our vision for a fintech platform that felt premium yet accessible. A rare talent in the industry.",
      size: "md:col-span-1",
    },
    {
      name: "Sarah Chen",
      role: "Creative Head, Aether Studio",
      text: "Working with this team was a masterclass in collaboration. They took our interior design philosophy and translated it perfectly into a digital experience that breathes.",
      size: "md:col-span-2",
    },
  ];

  return (
    <section
      id="testimonials"
      className="py-24 px-6 bg-brand-black relative overflow-hidden"
    >
      {/* Subtle Background Glow */}
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-brand-primary/5 blur-[120px] rounded-full" />

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <p className="text-brand-primary font-mono text-sm tracking-[0.2em] uppercase mb-4">
            {"// Client Voices"}
          </p>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Trusted by{" "}
            <span className="italic font-light text-brand-muted">
              industry leaders
            </span>
            .
          </h2>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((review, idx) => (
            <div
              key={idx}
              className={`${review.size} p-8 rounded-3xl bg-brand-zinc border border-white/5 hover:border-brand-primary/20 transition-all duration-500 group relative`}
            >
              {/* Quote Icon */}
              <Quote
                className="absolute top-8 right-8 text-white/5 group-hover:text-brand-primary/10 transition-colors"
                size={40}
              />

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className="fill-brand-primary text-brand-primary"
                  />
                ))}
              </div>

              <p className="text-xl text-white leading-relaxed mb-8 italic">
                {`"${review.text}"`}
              </p>

              <div className="flex items-center gap-4 border-t border-white/5 pt-6">
                <div className="w-12 h-12 rounded-full bg-brand-accent/20 border border-brand-primary/20 flex items-center justify-center font-bold text-brand-primary">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-white font-bold">{review.name}</h4>
                  <p className="text-brand-muted text-sm uppercase tracking-tighter">
                    {review.role}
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

export default Testimonials;
