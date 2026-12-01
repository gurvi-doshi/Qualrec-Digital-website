import Image from "next/image";
import Reveal from "../ui/Reveal";

// Two-column section: text on one side, photo on the other.
export default function Split({ label, heading, image, imageAlt = "", reverse = false, soft = false, children }) {
  return (
    <section className={`py-20 lg:py-24 ${soft ? "bg-soft" : ""}`}>
      <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal className={reverse ? "lg:order-2" : ""}>
          {label && <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-action">{label}</p>}
          {heading && <h2 className="text-3xl font-semibold leading-tight text-electric sm:text-4xl">{heading}</h2>}
          <div className="mt-5 space-y-4 text-lg leading-relaxed text-charcoal/85">{children}</div>
        </Reveal>
        <Reveal delay={0.12} className={reverse ? "lg:order-1" : ""}>
          <div className="group relative aspect-[4/3] overflow-hidden rounded-3xl shadow-card">
            <Image
              src={image}
              alt={imageAlt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
