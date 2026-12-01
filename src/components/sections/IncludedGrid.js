import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import { CheckIcon } from "../ui/icons";

// Grid of "what's included" cards with a tick icon.
export default function IncludedGrid({ title = "What’s included", items, soft = true }) {
  const cols = items.length % 3 === 0 || items.length === 5 ? "lg:grid-cols-3" : "lg:grid-cols-2";

  return (
    <section className={`py-20 lg:py-24 ${soft ? "bg-soft" : ""}`}>
      <div className="container-x">
        <SectionHeading center title={title} />
        <div className={`mt-12 grid gap-5 sm:grid-cols-2 ${cols}`}>
          {items.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.07}>
              <div className="flex h-full gap-4 rounded-3xl bg-white p-7 shadow-card transition-transform duration-300 hover:-translate-y-1">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-teal/15 text-teal">
                  <CheckIcon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-lg font-semibold">{item.title}</h3>
                  <p className="mt-1.5 text-charcoal/80">{item.text}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
