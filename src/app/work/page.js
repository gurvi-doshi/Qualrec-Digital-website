import Image from "next/image";
import { notFound } from "next/navigation";
import PageHero from "@/components/sections/PageHero";
import FinalCta from "@/components/sections/FinalCta";
import Reveal from "@/components/ui/Reveal";
import Rich from "@/components/ui/Rich";
import Button from "@/components/ui/Button";
import DemoBadge from "@/components/ui/DemoBadge";
import { caseStudies } from "@/data/content";
import { site } from "@/data/site";

// Not linked in the menu until two real case studies are approved.
export const metadata = {
  title: "Our Work",
  description: "See projects Qualrec Digital has delivered for clients across branding, websites and digital marketing.",
  robots: { index: false },
};

export default function WorkPage() {
  if (!site.showDemoContent) notFound();

  return (
    <>
      <PageHero
        eyebrow="Our work"
        title="Our work."
        intro="A selection of projects we’ve delivered for our clients."
        image="/images/case_website.jpg"
      />

      <section className="bg-soft py-20 lg:py-28">
        <div className="container-x space-y-10">
          <DemoBadge>Demo content · keep this page out of the menu until two case studies are approved</DemoBadge>
          {caseStudies.map((cs, i) => (
            <Reveal key={i}>
              <article className="grid overflow-hidden rounded-3xl bg-white shadow-card lg:grid-cols-2">
                <div className={`group relative min-h-[280px] overflow-hidden ${i % 2 ? "lg:order-2" : ""}`}>
                  <Image
                    src={cs.image}
                    alt={cs.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="space-y-6 p-8 sm:p-10">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-action">{cs.service}</p>
                  <h2 className="text-2xl font-semibold text-navy sm:text-3xl"><Rich text={cs.title} /></h2>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <h3 className="text-base font-semibold">The client</h3>
                      <p className="mt-1 text-charcoal/80"><Rich text={cs.client} /></p>
                    </div>
                    <div>
                      <h3 className="text-base font-semibold">What we did</h3>
                      <p className="mt-1 text-charcoal/80"><Rich text={cs.did} /></p>
                    </div>
                  </div>
                  <div>
                    <h3 className="text-base font-semibold">The results</h3>
                    <div className="mt-3 grid grid-cols-2 gap-4">
                      {cs.results.map((r) => (
                        <div key={r.value} className="rounded-2xl bg-soft p-4">
                          <strong className="block font-heading text-3xl text-teal">{r.value}</strong>
                          <span className="text-sm text-charcoal/80"><Rich text={r.label} /></span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <blockquote className="border-l-4 border-electric pl-4 italic text-charcoal/85">
                    “<Rich text={cs.quote} />” <span className="not-italic text-sm"><Rich text={cs.quoteBy} /></span>
                  </blockquote>
                  <Button href="/contact">Book a Free Strategy Call</Button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <FinalCta />
    </>
  );
}
