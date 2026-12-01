"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import Button from "../ui/Button";

const container = { hidden: {}, show: { transition: { staggerChildren: 0.13, delayChildren: 0.15 } } };
const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  const reduce = useReducedMotion();

  return (
    <section className="relative flex min-h-[620px] items-center overflow-hidden bg-navy text-white lg:min-h-[700px]">
      {/* Background photo slowly zooms out on load */}
      <motion.div
        className="absolute inset-0"
        initial={reduce ? false : { scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease: "easeOut" }}
      >
        <Image src="/images/hero_bg.jpg" alt="" fill priority sizes="100vw" className="object-cover" />
      </motion.div>
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-navy/95 via-navy/80 to-navy/40" />

      <div className="container-x relative w-full pb-28 pt-20 lg:pb-36">
        <motion.div variants={container} initial={reduce ? false : "hidden"} animate="show" className="max-w-2xl">
          <motion.p variants={item} className="mb-5 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-sky">
            <span className="h-2 w-2 animate-pulse rounded-full bg-teal" />
            Global digital marketing agency
          </motion.p>
          <motion.h1 variants={item} className="text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Your global partner for digital growth.
          </motion.h1>
          <motion.p variants={item} className="mt-6 max-w-xl text-lg leading-relaxed text-white/85">
            Qualrec Digital helps businesses worldwide build their online presence, reach the right audience and grow,
            with strategy, creative, websites and digital marketing from one connected team.
          </motion.p>
          <motion.div variants={item} className="mt-9 flex flex-wrap gap-4">
            <Button href="/contact">Book a Free Strategy Call</Button>
            <Button href="/services" variant="outlineLight">Explore Our Services</Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
