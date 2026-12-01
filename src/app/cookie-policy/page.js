import LegalPage from "@/components/sections/LegalPage";
import { cookiePolicy } from "@/data/legal";

export const metadata = { title: cookiePolicy.title, description: cookiePolicy.description };

export default function CookiePolicyPage() {
  return <LegalPage page={cookiePolicy} />;
}
