import Link from "next/link";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-electric hover:-translate-y-0.5 disabled:opacity-60 disabled:pointer-events-none";

const variants = {
  primary: "bg-action text-white shadow-md shadow-action/25 hover:bg-electric",
  // for navy / dark backgrounds
  light: "bg-white text-navy hover:bg-soft",
  outlineLight: "border border-white/40 text-white hover:bg-white/10",
  // for white backgrounds
  outline: "border border-navy/20 text-navy hover:border-action hover:text-action",
};

export default function Button({ href, variant = "primary", className = "", children, ...props }) {
  const classes = `${base} ${variants[variant]} ${className}`;
  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
