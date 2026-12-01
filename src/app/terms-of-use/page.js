import LegalPage from "@/components/sections/LegalPage";
import { termsOfUse } from "@/data/legal";

export const metadata = { title: termsOfUse.title, description: termsOfUse.description };

export default function TermsPage() {
  return <LegalPage page={termsOfUse} />;
}
