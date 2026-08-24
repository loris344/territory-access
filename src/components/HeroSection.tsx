"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
const heroBg = "/assets/hero-bg.webp";

interface HeroSectionProps {
  // Fetched at build time (see app/page.tsx) so the static export's first
  // paint already matches the admin's current selection, instead of always
  // flashing the bundled fallback image before the client-side fetch below
  // resolves.
  initialHeroImages?: string[];
}

const HeroSection = ({ initialHeroImages }: HeroSectionProps) => {
  const [heroImages, setHeroImages] = useState<string[]>(
    initialHeroImages && initialHeroImages.length > 0 ? initialHeroImages : [heroBg]
  );
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const fetchHeroImages = async () => {
      const { data } = await supabase
        .from("hero_images")
        .select("image_url")
        .eq("is_active", true)
        .order("display_order", { ascending: true });
      if (data && data.length > 0) {
        setHeroImages(data.map((d) => d.image_url));
      }
    };
    fetchHeroImages();
  }, []);

  const pickRandom = useCallback(() => {
    setCurrentIndex((prev) => {
      let next: number;
      do {
        next = Math.floor(Math.random() * heroImages.length);
      } while (next === prev && heroImages.length > 1);
      return next;
    });
  }, [heroImages.length]);

  useEffect(() => {
    const interval = setInterval(pickRandom, 10000);
    return () => clearInterval(interval);
  }, [pickRandom]);

  return (
    <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden">
      {/* Background image with dark overlay */}
      <div className="absolute inset-0">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.img
            key={currentIndex}
            src={heroImages[currentIndex]}
            alt=""
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover object-center"
            // initial={false}: the hero image is the LCP element. Gating it on a
            // JS fade-in (opacity:0 -> 1) made framer-motion render opacity:0 in
            // the SSR HTML, so it stayed invisible until hydration -> ~18s LCP on
            // throttled mobile. Rendered at rest, it paints from the preloaded
            // webp immediately; the slideshow still cross-dissolves via `exit`.
            initial={false}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-background/65" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* initial={false}: render the headline at rest immediately (no JS-gated
            fade-in) so it is the LCP and paints without waiting for hydration. */}
        <motion.div
          initial={false}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          {/* Red line accent */}
          <div className="flex justify-center mb-6 sm:mb-10">
            <motion.div
              className="h-px bg-accent"
              initial={{ width: 0 }}
              animate={{ width: 80 }}
              transition={{ duration: 1.2, delay: 0.5 }}
            />
          </div>

          <p className="font-heading text-[10px] sm:text-xs tracking-[0.25em] uppercase text-accent-red mb-4 sm:mb-6">
            Expeditions with purpose
          </p>

          <h1 className="heading-display text-2xl sm:text-4xl md:text-5xl lg:text-6xl leading-tight mb-5 sm:mb-8">
            What are we going
            <br />
            <span className="text-accent-red">there to discover?</span>
          </h1>

          <p className="body-text text-muted-foreground text-sm sm:text-lg max-w-2xl mx-auto mb-3 sm:mb-5">
            Small-group expeditions built around a single question, led by the specialists who live it.
          </p>
          <p className="font-heading text-[9px] sm:text-[10px] tracking-[0.2em] uppercase text-muted-foreground/60 mb-6">
            By application only · Small groups, led by specialists
          </p>

          <div className="flex items-center justify-center gap-5 mb-8 sm:mb-12">
            <img src="/assets/trustpilot-logo.png" alt="Trustpilot" className="h-5 w-auto" />
            <img src="/assets/google-reviews-logo.png" alt="Google Reviews" className="h-5 w-auto" />
            <img src="/assets/tripadvisor-logo.png" alt="Tripadvisor" className="h-5 w-auto" />
            <img src="/assets/wta-logo.png" alt="World Travel Awards Winner" className="h-11 w-auto" />
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <a
              href="#expeditions"
              className="font-heading text-[10px] sm:text-xs tracking-[0.15em] uppercase px-6 sm:px-8 py-3 sm:py-4 bg-accent text-accent-foreground hover:bg-accent/90 transition-all duration-300 w-full sm:w-auto text-center"
            >
              View current expeditions
            </a>
          </div>
        </motion.div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSection;
