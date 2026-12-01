import LegalPage from "@/components/sections/LegalPage";
import { privacyPolicy } from "@/data/legal";

export const metadata = { title: privacyPolicy.title, description: privacyPolicy.description };

export default function PrivacyPolicyPage() {
  return <LegalPage page={privacyPolicy} />;
}
