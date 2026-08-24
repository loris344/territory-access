"use client";

import { motion } from "framer-motion";

const PhilosophySection = () => {
  return (
    <section className="py-16 sm:py-24 lg:py-32 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="h-px w-12 bg-accent mb-10" />

          <h2 className="heading-display text-2xl sm:text-3xl md:text-4xl mb-10">
            Nature. Purpose. Exploration.
          </h2>

          <div className="space-y-6 body-text text-muted-foreground text-base sm:text-lg max-w-3xl">
            <p>We don't sell destinations. We build quests.</p>
            <p>
              Every expedition starts with one question: what are we going there to discover?
              A species to follow, a phenomenon to observe, an ecosystem to understand. That
              question is the trip, not the backdrop.
            </p>
            <p>
              A specialist who lives the subject: naturalist, photographer, biologist,
              geologist. A small group of six to ten people who share the same curiosity.
              Never staged, never simulated.
            </p>
            <p className="font-heading text-[10px] tracking-[0.15em] uppercase text-accent/80 pt-2">
              Each expedition is limited to a small group, carefully selected around a shared curiosity.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PhilosophySection;
