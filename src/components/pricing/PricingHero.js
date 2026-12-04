"use client";

import { motion, useReducedMotion } from "framer-motion";
import Button from "../ui/Button";
import Ring from "../ui/Ring";
import { usePricing } from "./PricingContext";

export default function PricingHero() {
  const { offerActive } = usePricing();
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-brand-gradient text-white">
      <Ring className="-right-36 -top-36 h-[38rem] w-[38rem] text-sky/10" />
      <div className="container-x relative py-20 lg:py-24">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex max-w-3xl flex-col items-start gap-5"
        >
          {offerActive && (
            <a
              href="#offer"
              className="inline-flex items-center gap-3 rounded-full border border-teal/60 bg-teal/15 px-5 py-2.5 text-sm text-white transition-colors hover:bg-teal/25"
            >
              <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-teal" />
              <span>
                <strong>December Special Offer:</strong> save 20% on eligible services
              </span>
            </a>
          )}
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky">Pricing and packages</p>
          <h1 className="text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
            Digital marketing that moves your business forward.
          </h1>
          <p className="text-lg leading-relaxed text-white/85">
            Flexible digital marketing solutions designed to help businesses strengthen their online presence, reach
            the right audience and grow with confidence.
          </p>
          <div className="mt-3 flex flex-wrap gap-4">
            <Button href="#enquiry">Get a Custom Quote</Button>
            <Button href="#packages" variant="outlineLight">Explore Our Packages</Button>
          </div>
          {offerActive && (
            <p className="text-sm text-white/70">
              Offer valid until 31 December 2026.{" "}
              <a href="#offer-terms" className="text-white underline">Terms apply.</a>
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
