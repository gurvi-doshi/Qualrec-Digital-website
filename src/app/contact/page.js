import PageHero from "@/components/sections/PageHero";
import ContactForm from "@/components/forms/ContactForm";
import Reveal from "@/components/ui/Reveal";
import { MailIcon, PhoneIcon } from "@/components/ui/icons";
import { contactNextSteps } from "@/data/content";
import { site } from "@/data/site";

export const metadata = {
  title: "Contact Us",
  description: "Tell us about your business and book a free 30-minute strategy call with our team.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="Let’s talk about your business."
        intro="Tell us what you’re looking for and our team will get back to you within one working day, wherever you are."
        image="/images/hero_bg.jpg"
      />

      <section className="bg-soft py-20 lg:py-28">
        <div className="container-x grid items-start gap-10 lg:grid-cols-[1.6fr_1fr]">
          <Reveal>
            <div className="rounded-3xl bg-white p-6 shadow-card sm:p-10">
              <h2 className="text-2xl font-semibold">Send us your enquiry</h2>
              <p className="mb-8 mt-2 text-charcoal/70">Fields marked * are required.</p>
              <ContactForm />
            </div>
          </Reveal>

          <div className="space-y-6">
            <Reveal delay={0.1}>
              <div className="rounded-3xl bg-white p-8 shadow-card">
                <h2 className="text-xl font-semibold">What happens next</h2>
                <ol className="mt-6 space-y-5">
                  {contactNextSteps.map((step, i) => (
                    <li key={step} className="flex gap-4">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-electric/10 font-heading text-sm font-semibold text-electric">
                        {i + 1}
                      </span>
                      <span className="pt-1 text-charcoal/85">{step}</span>
                    </li>
                  ))}
                </ol>
                <p className="mt-6 border-t border-soft pt-5 text-sm text-charcoal/75">
                  <strong className="text-navy">What the free strategy call covers:</strong> your goals, a quick look at
                  your current website and marketing, and our recommended next steps. Detailed audits and plans are part
                  of a paid project.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="rounded-3xl bg-navy p-8 text-white">
                <h2 className="text-xl font-semibold text-white">Contact details</h2>
                <ul className="mt-6 space-y-5">
                  <li>
                    <a href={`mailto:${site.email}`} className="group flex items-center gap-4">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-sky transition-colors group-hover:bg-electric group-hover:text-white">
                        <MailIcon className="h-5 w-5" />
                      </span>
                      <span>
                        <span className="block text-xs uppercase tracking-wider text-white/60">Email</span>
                        <span className="block font-medium">{site.email}</span>
                      </span>
                    </a>
                  </li>
                  <li>
                    <a href={`tel:${site.phoneHref}`} className="group flex items-center gap-4">
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-sky transition-colors group-hover:bg-electric group-hover:text-white">
                        <PhoneIcon className="h-5 w-5" />
                      </span>
                      <span>
                        <span className="block text-xs uppercase tracking-wider text-white/60">Phone / WhatsApp</span>
                        <span className="block font-medium">{site.phone}</span>
                      </span>
                    </a>
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
