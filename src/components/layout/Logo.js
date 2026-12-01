import Link from "next/link";

// Uses the official logo files from the Qualrec Digital logo pack (never recreate the logo).
// Copy these two files into /public/logo/ :
//   QD_Logo_Primary_FullColour.svg              -> for white backgrounds (header)
//   QD_Logo_Primary_Reversed_Transparent.svg    -> for navy backgrounds (footer)
const files = {
  colour: "/logo/QD_Logo_Primary_FullColour.svg",
  reversed: "/logo/QD_Logo_Primary_Reversed_Transparent.svg",
};

export default function Logo({ variant = "colour", className = "h-10 w-auto" }) {
  return (
    <Link href="/" aria-label="Qualrec Digital home" className="inline-flex shrink-0 items-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={files[variant]} alt="Qualrec Digital" className={`min-w-[120px] ${className}`} />
    </Link>
  );
}
