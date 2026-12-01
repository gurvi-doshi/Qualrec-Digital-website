"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import SectionHeading from "../ui/SectionHeading";
import { QuoteIcon } from "../ui/icons";
import { testimonials } from "@/data/content";
import { site } from "@/data/site";

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();

  // Auto-advance every 6 seconds unless the visitor is hovering or prefers reduced motion
  useEffect(() => {
    if (paused || reduce) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % testimonials.length), 6000);
    return () => clearInterval(t);
  }, [paused, reduce]);

  if (!site.showDemoContent) return null;
  const current = testimonials[index];

  return (
    <section className="py-20 lg:py-28">
      <div className="container-x">
        <SectionHeading center eyebrow="Testimonials" title="What our clients say" />

        <div
          className="relative mx-auto mt-12 max-w-3xl rounded-[2rem] bg-soft px-6 pb-10 pt-14 text-center sm:px-14"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          role="region"
          aria-roledescription="carousel"
          aria-label="Client testimonials"
        >
          <span className="absolute -top-7 left-1/2 flex h-14 w-14 -translate-x-1/2 items-center justify-center rounded-full bg-electric text-white shadow-lg">
            <QuoteIcon className="h-6 w-6" />
          </span>

          <div className="min-h-[220px] sm:min-h-[200px]" aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.figure
                key={index}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.45 }}
                className="flex flex-col items-center gap-7"
              >
                <blockquote className="font-heading text-xl font-normal leading-relaxed text-navy sm:text-2xl">
                  “{current.quote}”
                </blockquote>
                <figcaption className="flex items-center gap-4 text-left">
                  <Image src={current.image} alt={current.name} width={56} height={56} className="rounded-full object-cover" />
                  <span>
                    <strong className="block text-navy">{current.name}</strong>
                    <span className="text-sm text-charcoal/70">{current.role}</span>
                  </span>
                </figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex justify-center gap-2" role="group" aria-label="Choose a testimonial">
            {testimonials.map((t, i) => (
              <button
                key={t.name}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show testimonial ${i + 1}`}
                aria-pressed={i === index}
                className="flex h-6 items-center"
              >
                <span
                  className={`block h-2 rounded-full transition-all duration-300 ${
                    i === index ? "w-8 bg-electric" : "w-2 bg-midgrey/50 hover:bg-midgrey"
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
