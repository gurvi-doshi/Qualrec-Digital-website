import Button from "@/components/ui/Button";
import Reveal from "@/components/ui/Reveal";
import { CheckIcon } from "@/components/ui/icons";

export const metadata = {
  title: "Thank You",
  description: "Thank you for contacting Qualrec Digital.",
  robots: { index: false },
};

const messages = {
  contact: {
    title: "Thank you. We’ve received your enquiry.",
    text: "A member of our team will reply within one working day to arrange your call.",
  },
  quote: {
    title: "Thank you. We’ve received your request.",
    text: "We’ll reply within one working day with next steps for your quote.",
  },
  audit: {
    title: "Thank you. We’ve received your audit request.",
    text: "Our team will review your website and send your top five priorities within 3 working days.",
  },
};

export default async function ThankYouPage({ searchParams }) {
  const { form } = await searchParams;
  const msg = messages[form] || messages.contact;

  return (
    <section className="py-24 lg:py-32">
      <Reveal className="container-x flex flex-col items-center text-center">
        <span className="flex h-20 w-20 items-center justify-center rounded-full bg-teal text-white shadow-lg shadow-teal/30">
          <CheckIcon className="h-10 w-10" />
        </span>
        <h1 className="mt-8 max-w-2xl text-3xl font-semibold sm:text-4xl">{msg.title}</h1>
        <p className="mt-4 max-w-xl text-lg text-charcoal/80">{msg.text}</p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Button href="/services">Explore Our Services</Button>
          <Button href="/" variant="outline">Back to Home</Button>
        </div>
      </Reveal>
    </section>
  );
}
