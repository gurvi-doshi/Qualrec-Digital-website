import PageHero from "@/components/sections/PageHero";
import AuditForm from "@/components/forms/AuditForm";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { CheckIcon } from "@/components/ui/icons";
import { auditChecks } from "@/data/content";

export const metadata = {
  title: "Free Website Audit",
  description:
    "Get a free review of your website’s speed, SEO, usability and enquiry journey, with the five improvements to make first.",
};

export default function AuditPage() {
  return (
    <>
      <PageHero
        eyebrow="Free website audit"
        title="Find out how your website can perform better."
        intro="Our team will review your website and send you a short report with the five improvements we’d make first. Free, with no obligation."
        image="/images/dashboard_dark.jpg"
        buttons={[{ label: "Get a Free Website Audit", href: "#audit-form" }]}
      />

      <section className="bg-soft py-20 lg:py-24">
        <div className="container-x">
          <SectionHeading center title="What we check" />
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {auditChecks.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.08}>
                <div className="h-full rounded-3xl bg-white p-6 shadow-card transition-transform duration-300 hover:-translate-y-1">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-teal/15 text-teal">
                    <CheckIcon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 text-lg font-semibold">{c.title}</h3>
                  <p className="mt-1.5 text-sm text-charcoal/80">{c.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="audit-form" className="scroll-mt-24 py-20 lg:py-28">
        <div className="container-x grid items-start gap-10 lg:grid-cols-[1fr_1.6fr]">
          <Reveal>
            <div className="rounded-3xl bg-navy p-8 text-white sm:p-10">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-sky">What you receive</p>
              <h2 className="mt-3 text-2xl font-semibold text-white">Your top five priorities</h2>
              <p className="mt-4 text-white/85">
                A short report with your top five priorities, delivered within 3 working days, and an optional 20-minute
                call to talk it through.
              </p>
              <p className="mt-6 border-t border-white/15 pt-5 text-sm text-white/70">
                <strong className="text-white">Scope note:</strong> The free audit is a high-level review of your
                homepage and up to 2 key pages. A full audit is available as a paid project.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-3xl bg-white p-6 shadow-card ring-1 ring-soft sm:p-10">
              <h2 className="text-2xl font-semibold">Request your free audit</h2>
              <p className="mb-8 mt-2 text-charcoal/70">Fields marked * are required.</p>
              <AuditForm />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
