import PageHero from "@/components/sections/PageHero";
import ServicesGrid from "@/components/sections/ServicesGrid";
import FinalCta from "@/components/sections/FinalCta";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import Button from "@/components/ui/Button";
import { packages, industries } from "@/data/content";

export const metadata = {
  title: "Digital Marketing Services",
  description: "Strategy, branding, website design, SEO, paid ads, social media, content and email marketing, planned around your goals.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="Digital marketing services that work together."
        intro="From strategy and branding to websites, search and social media, every service is planned around your business goals and delivered by one team."
        image="/images/hero_bg.jpg"
        buttons={[{ label: "Book a Free Strategy Call", href: "/contact" }]}
      />

      <ServicesGrid showIntro={false} showButton={false} />

      <section className="py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading center eyebrow="Ways to work with us" title="Start with a project or grow with us every month." />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {packages.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.1}>
                <article
                  className={`flex h-full flex-col rounded-3xl p-8 transition-transform duration-300 hover:-translate-y-1.5 ${
                    i === 1 ? "bg-navy text-white shadow-xl" : "bg-white shadow-card ring-1 ring-soft"
                  }`}
                >
                  <h3 className={`text-2xl font-semibold ${i === 1 ? "text-white" : ""}`}>{p.title}</h3>
                  <p className={`mt-2 text-sm font-semibold ${i === 1 ? "text-sky" : "text-action"}`}>{p.for}</p>
                  <p className={`mt-4 ${i === 1 ? "text-white/80" : "text-charcoal/80"}`}>{p.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10 flex flex-col items-center gap-6 text-center">
            <p className="max-w-xl text-charcoal/80">
              Every business is different, so we prepare a clear proposal based on your goals, scope and budget.
            </p>
            <Button href="/contact">Request a Proposal</Button>
          </Reveal>
        </div>
      </section>

      <section className="bg-soft py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading center eyebrow="Industries" title="Experience across the industries that drive growth." />
          <ul className="mx-auto mt-12 flex max-w-4xl flex-wrap justify-center gap-3">
            {industries.map((name, i) => (
              <li key={name}>
                <Reveal
                  delay={i * 0.05}
                  y={12}
                  className="rounded-full bg-white px-5 py-2.5 text-sm font-medium text-navy shadow-card transition-colors duration-300 hover:bg-electric hover:text-white"
                >
                  {name}
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FinalCta title="Not sure which service you need?" text="Tell us about your business and we’ll recommend where to start." />
    </>
  );
}
