// Small label that marks demo content which must be replaced before launch.
export default function DemoBadge({ children = "Demo content" }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-electric/60 bg-electric/5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-action">
      {children}
    </span>
  );
}
