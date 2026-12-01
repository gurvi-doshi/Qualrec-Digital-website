"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import Button from "../ui/Button";
import Ring from "../ui/Ring";

// Banner at the top of inner pages. With `image` it shows a photo under a navy overlay.
export default function PageHero({ eyebrow, title, intro, image, buttons = [] }) {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-brand-gradient text-white">
      {image ? (
        <>
          <motion.div
            className="absolute inset-0"
            initial={reduce ? false : { scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 2, ease: "easeOut" }}
          >
            <Image src={image} alt="" fill priority sizes="100vw" className="object-cover" />
          </motion.div>
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/85 to-navy/50" />
        </>
      ) : (
        <Ring className="-right-32 -top-40 h-[28rem] w-[28rem] text-sky/10" />
      )}

      <div className="container-x relative py-20 lg:py-28">
        <motion.div
          className="max-w-3xl"
          initial={reduce ? false : { opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          {eyebrow && <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-sky">{eyebrow}</p>}
          <h1 className="text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">{title}</h1>
          {intro && <div className="mt-5 text-lg leading-relaxed text-white/85">{intro}</div>}
          {buttons.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-4">
              {buttons.map((b, i) => (
                <Button key={b.label} href={b.href} variant={i === 0 ? "primary" : "outlineLight"}>
                  {b.label}
                </Button>
              ))}
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
