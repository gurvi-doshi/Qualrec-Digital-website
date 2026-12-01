import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import { CheckIcon } from "../ui/icons";
import { whyChooseUs } from "@/data/content";

export default function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden bg-navy py-20 lg:py-28">
      <svg viewBox="0 0 200 200" aria-hidden="true" className="absolute -right-32 top-10 h-[30rem] w-[30rem] text-electric/10">
        <circle cx="100" cy="100" r="78" fill="none" stroke="currentColor" strokeWidth="26" />
      </svg>
      <div className="container-x relative">
        <SectionHeading center dark eyebrow="Why Qualrec Digital" title="Why businesses choose Qualrec Digital" />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseUs.map((w, i) => (
            <Reveal key={w.title} delay={i * 0.1}>
              <div className="h-full rounded-3xl border border-white/10 bg-white/[0.04] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-sky/40 hover:bg-white/[0.08]">
                <span className="mb-5 flex h-10 w-10 items-center justify-center rounded-full bg-teal text-white">
                  <CheckIcon className="h-5 w-5" />
                </span>
                <h3 className="text-lg font-semibold text-white">{w.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/75">{w.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
