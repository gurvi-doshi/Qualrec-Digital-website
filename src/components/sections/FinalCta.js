import Reveal from "../ui/Reveal";
import Button from "../ui/Button";
import Ring from "../ui/Ring";

const defaultButtons = [
  { label: "Book a Free Strategy Call", href: "/contact" },
  { label: "Get a Free Website Audit", href: "/free-website-audit" },
];

export default function FinalCta({
  title = "Ready to grow your business online?",
  text = "Book a free 30-minute strategy call. We’ll talk through your goals and suggest practical next steps.",
  buttons = defaultButtons,
}) {
  return (
    <section className="relative overflow-hidden bg-brand-gradient py-20 text-white lg:py-24">
      <Ring className="-left-32 -top-32 h-96 w-96 text-sky/10" />
      <Ring className="-bottom-40 -right-24 h-[26rem] w-[26rem] text-sky/10" />
      <div className="container-x relative text-center">
        <Reveal>
          <h2 className="mx-auto max-w-2xl text-3xl font-semibold leading-tight text-white sm:text-4xl">{title}</h2>
          {text && <p className="mx-auto mt-4 max-w-xl text-lg text-white/80">{text}</p>}
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            {buttons.map((b, i) => (
              <Button key={b.label} href={b.href} variant={i === 0 ? "light" : "outlineLight"}>
                {b.label}
              </Button>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
