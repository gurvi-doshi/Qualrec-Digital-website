"use client";

import Button from "../ui/Button";
import Reveal from "../ui/Reveal";
import SectionHeading from "../ui/SectionHeading";
import { CheckIcon } from "../ui/icons";
import { currencies, packagePlans, pricing } from "@/data/pricing";
import { usePricing } from "./PricingContext";

function Price({ planId }) {
  const { currency, offerActive } = usePricing();
  const data = pricing[currency] || pricing.INR;
  const p = data.prices[planId];
  const money = (n) => `${data.symbol}${n.toLocaleString(data.locale)}`;

  return (
    <div className="space-y-1.5 border-y border-soft py-4">
      {offerActive && (
        <p className="text-sm text-charcoal/70">
          <span className="sr-only">Standard price </span>
          <s>
            {p.from ? "From " : ""}
            {money(p.was)}
            {p.per}
          </s>
        </p>
      )}
      <p className="flex flex-wrap items-baseline gap-1.5 text-navy" aria-live="polite">
        {p.from && <span className="text-sm font-semibold">From</span>}
        <span className="font-heading text-4xl font-bold tracking-tight">{money(offerActive ? p.now : p.was)}</span>
        {p.per && <span className="font-semibold">{p.per}</span>}
      </p>
      {offerActive && (
        <p className="flex flex-wrap items-center gap-2 text-sm text-charcoal/80">
          <span className="rounded-full bg-teal/15 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider text-navy">
            December offer
          </span>
          Save {money(p.was - p.now)}
          {p.per} {p.extra}
        </p>
      )}
    </div>
  );
}

export default function Packages() {
  const { currency, setCurrency, setInterest, offerActive } = usePricing();

  return (
    <section id="packages" className="scroll-mt-20 bg-soft py-20 lg:py-28">
      <div className="container-x">
        <SectionHeading
          center
          eyebrow="Our packages"
          title="Choose the right starting point."
          intro="Transparent pricing for professional work. Every package can be tailored with add-ons."
        />

        <div role="group" aria-label="Show prices in" className="mt-8 flex flex-wrap items-center justify-center gap-2">
          <span className="mr-1 text-sm font-semibold text-navy">Show prices in</span>
          {currencies.map((c) => (
            <button
              key={c.code}
              type="button"
              onClick={() => setCurrency(c.code)}
              aria-pressed={currency === c.code}
              className={`min-h-[44px] rounded-full border px-5 text-sm font-semibold transition-colors ${
                currency === c.code
                  ? "border-navy bg-navy text-white"
                  : "border-midgrey/60 bg-white text-navy hover:border-action"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {!pricing[currency] && (
          <p role="status" className="mt-4 text-center text-sm">
            {currency} pricing is coming soon. Prices below are in INR. Choose USD, or{" "}
            <a href="#enquiry" className="font-semibold text-action underline">ask us for a quote in {currency}</a>.
          </p>
        )}

        <div className="mx-auto mt-10 grid max-w-xl gap-6 lg:max-w-none lg:grid-cols-3">
          {packagePlans.map((plan, i) => (
            <Reveal key={plan.id} delay={i * 0.1}>
              <article
                className={`flex h-full flex-col gap-4 rounded-3xl bg-white p-7 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl sm:p-8 ${
                  plan.featured ? "border-2 border-action shadow-xl" : "border border-soft shadow-card"
                }`}
              >
                <p className="text-xs font-semibold uppercase tracking-[0.15em] text-action">{plan.kind}</p>
                <h3 className="text-2xl font-semibold">{plan.title}</h3>
                <p className="text-charcoal/80 lg:min-h-[4.5rem]">{plan.description}</p>
                <Price planId={plan.id} />
                <Button href="#enquiry" className="w-full" onClick={() => setInterest(plan.interest)}>
                  {plan.button}
                </Button>
                <p className="mt-1 text-sm font-semibold text-navy">What’s included</p>
                <ul className="flex-1 space-y-2.5">
                  {plan.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal/15 text-teal">
                        <CheckIcon className="h-3.5 w-3.5" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                {(plan.note || (offerActive && plan.offerNote)) && (
                  <p className="rounded-xl bg-soft px-4 py-3 text-sm">{plan.note || plan.offerNote}</p>
                )}
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mx-auto mt-8 max-w-3xl text-center text-sm text-charcoal/80">
          Prices exclude taxes where applicable, advertising spend and third-party costs such as hosting, domains and
          software. International clients are invoiced in USD.
        </p>
      </div>
    </section>
  );
}
