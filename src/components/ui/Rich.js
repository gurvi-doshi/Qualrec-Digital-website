// Renders text and highlights any [placeholder] so it is easy to spot before launch.
export default function Rich({ text }) {
  if (!text) return null;
  const parts = String(text).split(/(\[[^\]]+\])/g);
  return parts.map((part, i) =>
    /^\[[^\]]+\]$/.test(part) ? (
      <span
        key={i}
        className="rounded border border-dashed border-electric/50 bg-electric/5 px-1 text-[0.95em] text-action"
      >
        {part}
      </span>
    ) : (
      <span key={i}>{part}</span>
    )
  );
}
