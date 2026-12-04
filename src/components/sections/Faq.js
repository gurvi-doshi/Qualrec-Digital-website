"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import SectionHeading from "../ui/SectionHeading";
import Rich from "../ui/Rich";
import { PlusIcon } from "../ui/icons";

// Animated accordion of frequently asked questions.
export default function Faq({ items, eyebrow, title = "FAQs", soft = true }) {
  const [open, setOpen] = useState(0);

  return (
    <section className={`py-20 lg:py-24 ${soft ? "bg-soft" : ""}`}>
      <div className="container-x">
        <SectionHeading center eyebrow={eyebrow} title={title} />
        <div className="mx-auto mt-12 max-w-3xl space-y-4">
          {items.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q} className={`overflow-hidden rounded-2xl shadow-card ${soft ? "bg-white" : "bg-soft"}`}>
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-${i}`}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-heading text-lg font-medium text-navy"
                  >
                    {item.q}
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                        isOpen ? "rotate-45 bg-electric text-white" : "bg-soft text-electric"
                      }`}
                    >
                      <PlusIcon className="h-4 w-4" />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeOut" }}
                    >
                      <p className="px-6 pb-6 text-charcoal/85">
                        <Rich text={item.a} />
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
