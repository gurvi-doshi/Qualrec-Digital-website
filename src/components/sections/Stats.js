import Reveal from "../ui/Reveal";
import CountUp from "../ui/CountUp";
import { homeStats } from "@/data/content";
import { site } from "@/data/site";

// Numbers card overlapping the bottom of the hero. Hidden when demo content is switched off.
export default function Stats() {
  if (!site.showDemoContent) return null;

  return (
    <div className="container-x relative z-10 -mt-20 lg:-mt-24">
      <Reveal>
        <section
          aria-label="Qualrec Digital in numbers"
          className="grid grid-cols-2 gap-y-8 rounded-3xl bg-white px-6 py-8 shadow-card ring-1 ring-soft sm:px-10 lg:grid-cols-4 lg:py-10"
        >
          {homeStats.map((s, i) => (
            <div
              key={s.label}
              className={`px-2 text-center lg:px-6 ${i > 0 ? "lg:border-l lg:border-soft" : ""}`}
            >
              <p className="font-heading text-4xl font-semibold text-navy sm:text-5xl">
                <CountUp value={s.value} />
                <span className="text-teal">{s.suffix}</span>
              </p>
              <p className="mt-2 text-sm text-charcoal/75">{s.label}</p>
            </div>
          ))}
        </section>
      </Reveal>
    </div>
  );
}
