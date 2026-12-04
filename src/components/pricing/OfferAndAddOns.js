"use client";

import Button from "../ui/Button";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import Faq from "../sections/Faq";
import { addOns, offerTerms, pricingFaqs } from "@/data/pricing";
import { usePricing } from "./PricingContext";

export function DecemberOffer() {
  const { offerActive, setInterest } = usePricing();
  if (!offerActive) return null;

  return (
    <section id="offer" className="scroll-mt-20 py-20 lg:py-24">
      <div className="container-x">
        <Reveal>
          <div className="grid items-center gap-8 rounded-3xl bg-electric/10 p-7 sm:p-12 lg:grid-cols-[1.6fr_1fr]">
            <div className="space-y-4">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-action">December special offer</p>
              <h2 className="text-3xl font-semibold leading-tight text-electric sm:text-4xl">
                Make December the start of your digital growth.
              </h2>
              <p className="text-lg">
                Take advantage of our December Special Offer and invest in a stronger digital presence with tailored
                digital marketing solutions.
              </p>
              <Button href="#enquiry" onClick={() => setInterest("December offer")}>Claim Your Offer</Button>
            </div>
            <div className="rounded-3xl bg-navy p-8 text-center text-white">
              <p className="font-heading text-6xl font-bold">
                20% <span className="text-3xl text-teal">off</span>
              </p>
              <p className="mt-2">eligible professional service fees</p>
              <p className="mt-3 text-sm text-sky">Offer ends 31 December 2026</p>
            </div>
          </div>
        </Reveal>
        <div id="offer-terms" className="mt-5 scroll-mt-24 rounded-2xl border border-midgrey/30 px-6 py-5">
          <h3 className="mb-2 text-base font-semibold">Offer terms</h3>
          <ul className="list-disc space-y-1 pl-5 text-sm">
            {offerTerms.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export function AddOns() {
  const { currency } = usePricing();

  return (
    <section className="bg-soft py-20 lg:py-24">
      <div className="container-x">
        <SectionHeading
          center
          eyebrow="Add-on services"
          title="Need something more? Customise your package."
          intro="Add any of these to a package, or combine them in a custom proposal."
        />
        <ul className="mx-auto mt-12 grid max-w-5xl gap-3 sm:grid-cols-2 sm:gap-x-5">
          {addOns.map((a) => (
            <li
              key={a.name}
              className="flex items-center justify-between gap-4 rounded-2xl bg-white px-5 py-4 shadow-card transition-transform duration-300 hover:-translate-y-0.5"
            >
              <span className="font-semibold text-navy">{a.name}</span>
              <span className="whitespace-nowrap text-sm font-semibold text-action">{a.price}</span>
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-8 max-w-3xl text-center text-sm text-charcoal/80">
          Add-on prices are starting prices and depend on your requirements and scope.
          {currency !== "INR" && " Add-on prices are shown in INR; we’ll confirm them in your currency in your proposal."}
        </p>
      </div>
    </section>
  );
}

export function PricingFaq() {
  const { offerActive } = usePricing();
  const items = pricingFaqs.filter((f) => offerActive || !f.offer);
  return <Faq items={items} eyebrow="FAQs" title="Questions about pricing." soft={false} />;
}
