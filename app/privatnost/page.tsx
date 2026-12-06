import { LegalPage } from "@/components/ui/LegalPage";
import { privacy } from "@/data/legal";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: privacy.title,
  description: privacy.description,
  path: "/privatnost",
});

export default function PrivacyPage() {
  return <LegalPage document={privacy} />;
}
