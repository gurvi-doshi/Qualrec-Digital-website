import PageHero from "./PageHero";
import Rich from "../ui/Rich";

const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

function Block({ block }) {
  if (block.p) {
    return (
      <p className="mb-4 leading-relaxed text-charcoal/85">
        <Rich text={block.p} />
      </p>
    );
  }
  if (block.list) {
    return (
      <ul className="mb-5 list-disc space-y-2 pl-6 text-charcoal/85 marker:text-electric">
        {block.list.map((li) => (
          <li key={li}>
            <Rich text={li} />
          </li>
        ))}
      </ul>
    );
  }
  if (block.table) {
    return (
      <div className="mb-5 overflow-x-auto rounded-2xl ring-1 ring-soft">
        <table className="w-full min-w-[640px] border-collapse text-left text-sm">
          <thead className="bg-navy text-white">
            <tr>
              {block.table.head.map((h) => (
                <th key={h} scope="col" className="px-4 py-3 font-semibold">
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.table.rows.map((row, r) => (
              <tr key={r} className="odd:bg-white even:bg-soft">
                {row.map((cell, c) => (
                  <td key={c} className="px-4 py-3 align-top text-charcoal/85">
                    <Rich text={cell} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  return null;
}

export default function LegalPage({ page }) {
  const sections = page.sections.map((s, i) => ({ ...s, id: `s-${i + 1}-${slugify(s.heading)}`, n: i + 1 }));

  return (
    <>
      <PageHero eyebrow="Legal" title={page.title} intro={<>Last updated: <Rich text={page.updated} /></>} />
      <section className="py-16 lg:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[260px_1fr]">
          <nav aria-label="On this page" className="lg:sticky lg:top-28 lg:self-start">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-action">On this page</p>
            <ol className="space-y-1.5 border-l border-soft text-sm">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="-ml-px block border-l-2 border-transparent py-1 pl-4 text-charcoal/75 transition-colors hover:border-electric hover:text-action">
                    {s.n}. {s.heading}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="max-w-3xl">
            <p className="mb-8 text-lg leading-relaxed text-charcoal/90">{page.intro}</p>
            {sections.map((s) => (
              <section key={s.id} className="mb-10 scroll-mt-28" id={s.id}>
                <h2 className="mb-4 text-2xl font-semibold">
                  {s.n}. {s.heading}
                </h2>
                {s.blocks.map((b, i) => (
                  <Block key={i} block={b} />
                ))}
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
