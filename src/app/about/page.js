import Image from "next/image";
import PageHero from "@/components/sections/PageHero";
import Split from "@/components/sections/Split";
import FinalCta from "@/components/sections/FinalCta";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import Rich from "@/components/ui/Rich";
import DemoBadge from "@/components/ui/DemoBadge";
import { CheckIcon, SocialIcon } from "@/components/ui/icons";
import { about, values } from "@/data/content";
import { site } from "@/data/site";

export const metadata = {
  title: "About Us",
  description:
    "Meet Qualrec Digital, a digital marketing agency helping businesses around the world grow online. A Qualrec Solutions company.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="A digital marketing agency built for businesses everywhere."
        intro="Qualrec Digital helps businesses around the world grow online through strategy, creative, websites and digital marketing."
        image="/images/who_team.jpg"
        buttons={[{ label: "Book a Free Strategy Call", href: "/contact" }]}
      />

      <Split
        label="Our story"
        heading="One team for every part of your digital growth."
        image="/images/hero_team.jpg"
        imageAlt="Two colleagues laughing together while working on laptops"
      >
        <p>{about.story}</p>
        <p className="text-base">
          <Rich text={about.storyPlaceholder} />
        </p>
      </Split>

      {/* Mission and vision */}
      <section className="bg-soft py-20 lg:py-24">
        <div className="container-x">
          <Reveal>
            <h2 className="text-3xl font-semibold text-electric sm:text-4xl">Mission and vision</h2>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <Reveal>
              <div className="relative h-full overflow-hidden rounded-3xl bg-navy p-10 text-white">
                <svg viewBox="0 0 200 200" aria-hidden="true" className="absolute -bottom-20 -right-20 h-64 w-64 text-sky/10">
                  <circle cx="100" cy="100" r="78" fill="none" stroke="currentColor" strokeWidth="26" />
                </svg>
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky">Our mission</p>
                <p className="relative mt-4 font-heading text-2xl leading-snug text-white">{about.mission}</p>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="h-full rounded-3xl bg-white p-10 shadow-card">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-action">Our vision</p>
                <p className="mt-4 font-heading text-2xl leading-snug text-navy">{about.vision}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 lg:py-28">
        <div className="container-x">
          <SectionHeading center title="What we stand for" />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.1}>
                <div className="group h-full rounded-3xl bg-soft p-8 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-card">
                  <span className="font-heading text-4xl font-semibold text-electric/25 transition-colors group-hover:text-electric/50">
                    0{i + 1}
                  </span>
                  <h3 className="mt-3 text-xl font-semibold">{v.title}</h3>
                  <p className="mt-3 text-charcoal/80">{v.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Working worldwide */}
      <Split
        soft
        reverse
        label="Working with clients worldwide"
        heading="Wherever you are, we work around you"
        image="/images/case_growth.jpg"
        imageAlt="A website analytics dashboard on a laptop"
      >
        <ul className="space-y-4">
          {about.worldwide.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal text-white">
                <CheckIcon className="h-4 w-4" />
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </Split>

      {/* Team (demo) */}
      {site.showDemoContent && (
        <section className="py-20 lg:py-28">
          <div className="container-x">
            <SectionHeading center eyebrow="Our team" title="The people behind the work" />
            <div className="mt-6 flex justify-center">
              <DemoBadge>Demo photos</DemoBadge>
            </div>
            <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {about.team.map((m, i) => (
                <Reveal key={i} delay={i * 0.1}>
                  <article className="group h-full overflow-hidden rounded-3xl bg-white text-center shadow-card ring-1 ring-soft">
                    <div className="relative aspect-square overflow-hidden">
                      <Image
                        src={m.image}
                        alt="Team member photo (demo)"
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-7">
                      <h3 className="text-xl font-semibold"><Rich text={m.name} /></h3>
                      <p className="mt-1 text-sm font-semibold text-action"><Rich text={m.role} /></p>
                      <p className="mt-3 text-charcoal/80"><Rich text={m.bio} /></p>
                      <a
                        href="#"
                        aria-label="LinkedIn profile"
                        className="mx-auto mt-5 flex h-10 w-10 items-center justify-center rounded-full bg-soft text-navy transition-colors hover:bg-electric hover:text-white"
                      >
                        <SocialIcon name="linkedin" />
                      </a>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <p className="container-x pb-16 text-center text-sm text-charcoal/60">Qualrec Digital is a Qualrec Solutions company.</p>

      <FinalCta title="Let’s talk about your goals." text={null} buttons={[{ label: "Book a Free Strategy Call", href: "/contact" }]} />
    </>
  );
}
