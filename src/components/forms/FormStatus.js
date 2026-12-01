"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckIcon } from "../ui/icons";

export function SuccessMessage({ title, text, onReset }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col items-center rounded-3xl bg-soft px-6 py-14 text-center"
      role="status"
    >
      <motion.span
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 18, delay: 0.1 }}
        className="flex h-16 w-16 items-center justify-center rounded-full bg-teal text-white"
      >
        <CheckIcon className="h-8 w-8" />
      </motion.span>
      <h3 className="mt-6 text-2xl font-semibold">{title}</h3>
      <p className="mt-3 max-w-md text-charcoal/80">{text}</p>
      {onReset && (
        <button type="button" onClick={onReset} className="mt-6 text-sm font-semibold text-action hover:underline">
          Send another message
        </button>
      )}
    </motion.div>
  );
}

export function ErrorBanner({ message }) {
  return (
    <AnimatePresence>
      {message && (
        <motion.p
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

export function Spinner() {
  return <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />;
}
