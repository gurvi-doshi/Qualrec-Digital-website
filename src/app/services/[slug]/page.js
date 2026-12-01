import { notFound } from "next/navigation";
import PageHero from "@/components/sections/PageHero";
import Split from "@/components/sections/Split";
import IncludedGrid from "@/components/sections/IncludedGrid";
import Steps from "@/components/sections/Steps";
import ReceiveBand from "@/components/sections/ReceiveBand";
import Faq from "@/components/sections/Faq";
import FinalCta from "@/components/sections/FinalCta";
import { services, getService } from "@/data/services";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return { title: service.metaTitle, description: service.metaDescription };
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  return (
    <>
      <PageHero
        eyebrow={service.title}
        title={service.hero.title}
        intro={service.hero.lead}
        image={service.hero.image}
        buttons={service.hero.buttons}
      />

      <Split label="Why it matters" heading={service.why.heading} image={service.why.image} imageAlt={service.why.imageAlt}>
        <p>{service.why.text}</p>
      </Split>

      <IncludedGrid items={service.includes} />

      <Steps title="How it works" steps={service.steps} />

      {service.receive && <ReceiveBand heading={service.receive.heading} text={service.receive.text} />}

      <Faq items={service.faqs} />

      <FinalCta title={service.closing.title} text={null} buttons={service.closing.buttons} />
    </>
  );
}
