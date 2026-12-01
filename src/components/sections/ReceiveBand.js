import Reveal from "../ui/Reveal";
import { FileIcon } from "../ui/icons";

// Highlighted band: "What you receive" / "Reporting".
export default function ReceiveBand({ heading, text }) {
  return (
    <section className="pb-20 lg:pb-24">
      <div className="container-x">
        <Reveal>
          <div className="flex flex-col gap-6 rounded-3xl border-l-4 border-teal bg-white p-8 shadow-card ring-1 ring-soft sm:flex-row sm:items-center sm:p-10">
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-electric/10 text-electric">
              <FileIcon className="h-8 w-8" />
            </span>
            <div>
              <h2 className="text-2xl font-semibold text-navy">{heading}</h2>
              <p className="mt-2 text-lg text-charcoal/85">{text}</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
