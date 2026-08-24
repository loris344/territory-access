"use client";

import { motion } from "framer-motion";
import { useMemo, useState } from "react";
import { useActiveExpeditions } from "@/hooks/use-expeditions";
import ExpeditionCard from "./ExpeditionCard";
import { NewsletterForm } from "./NewsletterForm";
import { CATEGORIES } from "@/data/categories";

const pillClass = (active: boolean) =>
  `font-heading text-[10px] tracking-[0.15em] uppercase px-4 py-2 border transition-colors ${
    active
      ? "bg-accent text-accent-foreground border-accent"
      : "border-border text-muted-foreground hover:border-accent/50 hover:text-foreground"
  }`;

const ExpeditionsGrid = () => {
  const { data: expeditions, isLoading } = useActiveExpeditions();
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [activeTag, setActiveTag] = useState<string | null>(null);

  const activeCategoryDef = useMemo(
    () => CATEGORIES.find((c) => c.key === activeCategory),
    [activeCategory],
  );

  const filtered = useMemo(() => {
    if (!expeditions) return [];
    return expeditions.filter((e) => {
      if (activeCategory) {
        const matchesCategory =
          e.category_primary === activeCategory || (e.category_secondary || []).includes(activeCategory);
        if (!matchesCategory) return false;
      }
      if (activeTag && !(e.tags || []).includes(activeTag)) return false;
      return true;
    });
  }, [expeditions, activeCategory, activeTag]);

  const selectCategory = (key: string | null) => {
    setActiveCategory(key);
    setActiveTag(null);
  };

  if (isLoading) {
    return (
      <section className="py-16 sm:py-24 lg:py-32 bg-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="font-heading text-sm tracking-wider uppercase text-muted-foreground text-center">Loading expeditions...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 sm:py-24 lg:py-32 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Newsletter — placed above the section title, between the map and the list. */}
        <div className="max-w-md mb-16 pb-12 border-b border-border">
          <p className="font-heading text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-3">
            Join the list for early access to new departures
          </p>
          <NewsletterForm source="expeditions-grid" align="left" />
        </div>

        {/* Anchor for /#expeditions — lands on the title, skipping the newsletter above it. */}
        <div id="expeditions" className="scroll-mt-24" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-10"
        >
          <div className="h-px w-12 bg-accent mb-10" />
          <h2 className="heading-display text-2xl sm:text-3xl md:text-4xl">
            Current Expeditions
          </h2>
          <p className="body-text text-xs text-muted-foreground mt-3 tracking-wider uppercase">
            By application only · Limited seats per expedition
          </p>
        </motion.div>

        {/* Category tabs */}
        <div className="flex flex-wrap gap-2 mb-4">
          <button className={pillClass(activeCategory === null)} onClick={() => selectCategory(null)}>
            All
          </button>
          {CATEGORIES.map((c) => (
            <button key={c.key} className={pillClass(activeCategory === c.key)} onClick={() => selectCategory(c.key)}>
              <span aria-hidden className="mr-1.5">{c.icon}</span>
              {c.label}
            </button>
          ))}
        </div>

        {/* Subcategory tag chips, scoped to the active category */}
        {activeCategoryDef && (
          <div className="flex flex-wrap gap-2 mb-12">
            <button className={pillClass(activeTag === null)} onClick={() => setActiveTag(null)}>
              All
            </button>
            {activeCategoryDef.tags.map((tag) => (
              <button key={tag} className={pillClass(activeTag === tag)} onClick={() => setActiveTag(tag)}>
                {tag}
              </button>
            ))}
          </div>
        )}
        {!activeCategoryDef && <div className="mb-12" />}

        {filtered.length === 0 ? (
          <div className="border border-border bg-card p-8 sm:p-12 text-center">
            <p className="body-text text-muted-foreground mb-6">
              No expeditions in this category yet. Join the list to hear when new quests launch.
            </p>
            <NewsletterForm source="expeditions-grid-empty" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((expedition, i) => (
              <motion.div
                key={expedition.slug}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: Math.min(i, 5) * 0.06 }}
              >
                <ExpeditionCard expedition={expedition} hidePrice />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default ExpeditionsGrid;
