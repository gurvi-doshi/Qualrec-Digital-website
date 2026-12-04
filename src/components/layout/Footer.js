import Link from "next/link";
import Logo from "./Logo";
import { MailIcon, PhoneIcon, SocialIcon } from "../ui/icons";
import { site, socials, legalNav } from "@/data/site";
import { services } from "@/data/services";

const linkClass = "transition-colors hover:text-sky";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white/75">
      <div className="container-x pt-16">
        <div className="grid gap-12 pb-12 md:grid-cols-3">
          <div>
            <h2 className="mb-5 font-heading text-sm font-semibold uppercase tracking-[0.2em] text-white">Services</h2>
            <ul className="space-y-3 text-sm">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className={linkClass}>
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="mb-5 font-heading text-sm font-semibold uppercase tracking-[0.2em] text-white">Company</h2>
            <ul className="space-y-3 text-sm">
              <li><Link href="/about" className={linkClass}>About Us</Link></li>
              <li><Link href="/pricing" className={linkClass}>Pricing</Link></li>
              <li><Link href="/free-website-audit" className={linkClass}>Free Website Audit</Link></li>
              <li><Link href="/contact" className={linkClass}>Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="mb-5 font-heading text-sm font-semibold uppercase tracking-[0.2em] text-white">Contact</h2>
            <ul className="space-y-3 text-sm">
              <li>
                <a href={`mailto:${site.email}`} className={`inline-flex items-center gap-3 ${linkClass}`}>
                  <MailIcon className="h-[18px] w-[18px] text-sky" />
                  {site.email}
                </a>
              </li>
              <li>
                <a href={`tel:${site.phoneHref}`} className={`inline-flex items-center gap-3 ${linkClass}`}>
                  <PhoneIcon className="h-[18px] w-[18px] text-sky" />
                  {site.phone}
                </a>
              </li>
            </ul>
            <div className="mt-6 flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Qualrec Digital on ${s.label} (opens in a new tab)`}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-electric hover:bg-electric"
                >
                  <SocialIcon name={s.icon} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-6 border-t border-white/10 py-8 md:flex-row md:items-center md:justify-between">
          <div className="space-y-3">
            <Logo variant="reversed" className="h-12 w-auto" />
            <p className="text-sm">{site.tagline}</p>
          </div>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {legalNav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={linkClass}>
                  {l.label}
                </Link>
              </li>
            ))}
            <li>
              {/* Connect this to your cookie banner tool once it is added */}
              <Link href="/cookie-policy" className={linkClass}>Cookie Settings</Link>
            </li>
          </ul>
        </div>

        <p className="border-t border-white/10 py-6 text-xs text-white/60">
          © {year} {site.copyright}
        </p>
      </div>
    </footer>
  );
}
