import Hero from "@/components/sections/Hero";
import Stats from "@/components/sections/Stats";
import AboutIntro from "@/components/sections/AboutIntro";
import ServicesGrid from "@/components/sections/ServicesGrid";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import AuditCta from "@/components/sections/AuditCta";
import Steps from "@/components/sections/Steps";
import Testimonials from "@/components/sections/Testimonials";
import FinalCta from "@/components/sections/FinalCta";
import { processSteps } from "@/data/content";

export const metadata = {
  title: { absolute: "Global Digital Marketing Agency | Qualrec Digital" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <AboutIntro />
      <ServicesGrid />
      <WhyChooseUs />
      <AuditCta />
      <Steps eyebrow="How we work" title="A simple process, from first call to results." steps={processSteps} />
      <Testimonials />
      <FinalCta />
    </>
  );
}
