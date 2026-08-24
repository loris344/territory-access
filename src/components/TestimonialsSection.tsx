"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

const lucasImg = "/assets/lucas-iran.webp";
const isaacImg = "/assets/isaac-transnistria.webp";
const arnaudImg = "/assets/arnaud-somaliland.webp";
const nolanImg = "/assets/nolan-mongolia.webp";
const annaImg = "/assets/anna-afghanistan.webp";

const testimonials = [
  {
    name: "Lucas",
    destination: "Sahara Desert",
    date: "October 2023",
    image: lucasImg,
    text: "An incredible experience. The desert has a way of putting everything in perspective. The organization was flawless, every detail thought through so we could fully live it, not just watch it.",
    rating: 5,
  },
  {
    name: "Isaac",
    destination: "Svalbard, Arctic",
    date: "March 2024",
    image: isaacImg,
    text: "I would never have dared to go alone. Ligne Rouge made this trip possible and truly unforgettable. A frozen, silent world unlike anything I'd ever felt.",
    rating: 5,
  },
  {
    name: "Arnaud",
    destination: "Patagonia",
    date: "January 2023",
    image: arnaudImg,
    text: "Patagonia completely surprised me. Raw landscapes, real effort, real silence. The team on the ground was outstanding, every step of the way.",
    rating: 5,
  },
  {
    name: "Nolan",
    destination: "Mongolia",
    date: "July 2024",
    image: nolanImg,
    text: "Endless Mongolian steppes, evenings around the fire with the group… This is the kind of trip that changes you. Thank you Ligne Rouge.",
    rating: 5,
  },
  {
    name: "Anna",
    destination: "Peruvian Andes",
    date: "November 2022",
    image: annaImg,
    text: "I didn't think I was capable of this. Ligne Rouge organized everything with total professionalism, and pushed me exactly where I needed to be pushed. A transformative experience.",
    rating: 5,
  },
];

// Duplicate for infinite scroll effect
const duplicated = [...testimonials, ...testimonials];

const TestimonialsSection = () => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const scrollPosRef = useRef(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    let animationId: number;
    const speed = 0.5;

    const step = () => {
      if (!isPaused && container) {
        scrollPosRef.current += speed;
        // Reset when we've scrolled through the first set
        if (scrollPosRef.current >= container.scrollWidth / 2) {
          scrollPosRef.current = 0;
        }
        container.scrollLeft = scrollPosRef.current;
      }
      animationId = requestAnimationFrame(step);
    };

    animationId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationId);
  }, [isPaused]);

  return (
    <section className="py-20 sm:py-28 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <div className="flex justify-center mb-6">
            <div className="h-px w-12 bg-accent" />
          </div>
          <h2 className="heading-display text-2xl sm:text-3xl md:text-4xl mb-4">
            What they went to discover.
          </h2>
          <p className="body-text text-muted-foreground max-w-xl mx-auto text-sm sm:text-base">
            Real stories from those who went looking for something specific.
          </p>
        </motion.div>
      </div>

      <div
        ref={scrollRef}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        className="overflow-hidden cursor-grab"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        <div className="flex gap-6 px-4 w-max">
          {duplicated.map((t, i) => (
            <div
              key={i}
              className="w-[320px] sm:w-[380px] flex-shrink-0 bg-card border border-border p-6 flex flex-col"
            >
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={t.image}
                  alt={t.name}
                  loading="lazy"
                  className="w-14 h-14 rounded-full object-cover brightness-95 contrast-105 grayscale-[10%]"
                />
                <div>
                  <p className="font-heading text-sm font-semibold text-foreground">
                    {t.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {t.destination} · {t.date}
                  </p>
                </div>
              </div>
              <div className="flex gap-0.5 mb-3">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star
                    key={j}
                    className="w-3.5 h-3.5 fill-accent text-accent"
                  />
                ))}
              </div>
              <p className="body-text text-sm text-muted-foreground leading-relaxed flex-1">
                "{t.text}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
