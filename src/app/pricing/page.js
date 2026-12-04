import { PricingProvider } from "@/components/pricing/PricingContext";
import PricingHero from "@/components/pricing/PricingHero";
import Packages from "@/components/pricing/Packages";
import { DecemberOffer, AddOns, PricingFaq } from "@/components/pricing/OfferAndAddOns";
import QuoteForm from "@/components/pricing/QuoteForm";
import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { pricingFaqs } from "@/data/pricing";
import { site } from "@/data/site";

export const metadata = {
  title: "Pricing and Packages",
  description:
    "Clear pricing for websites, monthly digital marketing and custom solutions from Qualrec Digital. Compare packages and add-ons.",
};

// Tells search engines about the FAQs. Time-limited offer questions are left out.
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: pricingFaqs
    .filter((f) => !f.offer)
    .map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

export default function PricingPage() {
  return (
    <PricingProvider>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <PricingHero />
      <Packages />
      <DecemberOffer />
      <AddOns />
      <PricingFaq />

      <section id="enquiry" className="scroll-mt-20 bg-soft py-20 lg:py-28">
        <div className="container-x grid items-start gap-10 lg:grid-cols-[1fr_1.6fr]">
          <Reveal>
            <div className="rounded-3xl bg-navy p-8 text-white">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky">Free consultation</p>
              <h2 className="mt-3 text-2xl font-semibold text-white">Not sure where to start?</h2>
              <p className="mt-4 text-white/85">
                Book a free 30-minute strategy call. We’ll talk through your goals and recommend the right package, with
                no obligation.
              </p>
              <div className="mt-6 flex flex-col gap-3">
                <Button href="/contact" variant="light">Book a Free Strategy Call</Button>
                <Button href={`https://wa.me/${site.phoneHref.replace("+", "")}`} variant="outlineLight">
                  Chat on WhatsApp
                </Button>
              </div>
              <p className="mt-5 text-sm text-white/80">
                Or email{" "}
                <a href={`mailto:${site.email}`} className="text-white underline">{site.email}</a>
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-3xl bg-white p-6 shadow-card sm:p-10">
              <h2 className="text-2xl font-semibold">Get a custom quote</h2>
              <p className="mb-8 mt-2 text-charcoal/70">We reply within one working day.</p>
              <QuoteForm />
            </div>
          </Reveal>
        </div>
      </section>
    </PricingProvider>
  );
}
