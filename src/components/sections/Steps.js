import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";

// Numbered 4-step process, used on the homepage and every service page.
export default function Steps({ eyebrow, title, steps }) {
  return (
    <section className="py-20 lg:py-28">
      <div className="container-x">
        <SectionHeading center eyebrow={eyebrow} title={title} />
        <ol className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title}>
              <Reveal delay={i * 0.12} className="group relative h-full overflow-hidden rounded-3xl bg-soft p-8 transition-colors duration-300 hover:bg-white hover:shadow-card">
                <span className="font-heading text-5xl font-semibold text-electric/20 transition-colors duration-300 group-hover:text-electric/40">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="mt-4 block h-1 w-10 rounded-full bg-teal transition-all duration-500 group-hover:w-20" />
                <h3 className="mt-5 text-xl font-semibold">{step.title}</h3>
                <p className="mt-2 text-charcoal/80">{step.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
