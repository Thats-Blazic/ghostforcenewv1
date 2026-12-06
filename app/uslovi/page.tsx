import { LegalPage } from "@/components/ui/LegalPage";
import { terms } from "@/data/legal";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: terms.title,
  description: terms.description,
  path: "/uslovi",
});

export default function TermsPage() {
  return <LegalPage document={terms} />;
}
