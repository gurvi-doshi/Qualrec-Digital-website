import Link from "next/link";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import Button from "../ui/Button";
import { ArrowRightIcon, ServiceIcon } from "../ui/icons";
import { services } from "@/data/services";

export default function ServicesGrid({ showIntro = true, showButton = true }) {
  return (
    <section className="bg-soft py-20 lg:py-28">
      <div className="container-x">
        <SectionHeading
          center
          eyebrow="What we do"
          title="Everything your business needs to grow online."
          intro={showIntro ? "Five services that work on their own or together, built around your business goals." : undefined}
        />

        <div className="mt-14 flex flex-wrap justify-center gap-6">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={i * 0.08} className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]">
              <Link
                href={`/services/${s.slug}`}
                className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-white p-8 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
              >
                <span className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-electric to-teal transition-transform duration-500 group-hover:scale-x-100" />
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-midgrey">
                    Service .{String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-electric/10 text-electric transition-colors duration-300 group-hover:bg-electric group-hover:text-white">
                    <ServiceIcon name={s.icon} />
                  </span>
                </div>
                <h3 className="mt-6 text-xl font-semibold text-navy">{s.title}</h3>
                <p className="mt-3 flex-1 text-charcoal/80">{s.short}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-action">
                  Learn more
                  <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        {showButton && (
          <Reveal className="mt-12 flex justify-center">
            <Button href="/services">Explore Our Services</Button>
          </Reveal>
        )}
      </div>
    </section>
  );
}
