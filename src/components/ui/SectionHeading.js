import Reveal from "./Reveal";

export default function SectionHeading({ eyebrow, title, intro, center = false, dark = false }) {
  return (
    <Reveal className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <p className={`mb-3 text-sm font-semibold uppercase tracking-wider ${dark ? "text-sky" : "text-action"}`}>
          {eyebrow}
        </p>
      )}
      <h2 className={`text-3xl font-semibold leading-tight sm:text-4xl ${dark ? "text-white" : "text-navy"}`}>
        {title}
      </h2>
      {intro && <p className={`mt-4 text-lg ${dark ? "text-white/75" : "text-charcoal/80"}`}>{intro}</p>}
    </Reveal>
  );
}
