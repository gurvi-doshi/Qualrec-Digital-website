import { site } from "@/data/site";
import { services } from "@/data/services";

export default function sitemap() {
  const pages = ["", "/services", "/pricing", "/about", "/free-website-audit", "/contact", "/privacy-policy", "/cookie-policy", "/terms-of-use"];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}`, lastModified: new Date() })),
    ...services.map((s) => ({ url: `${site.url}/services/${s.slug}`, lastModified: new Date() })),
  ];
}
