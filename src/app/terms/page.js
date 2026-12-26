import PolicyPage from "@/components/common/PolicyPage";
import { policies } from "@/data/policies";
import { pageMetadata } from "@/lib/seo";

const policy = policies.terms;

export const metadata = pageMetadata({
  title: policy.title,
  description: policy.description,
  path: "/terms",
});

export default function TermsPage() {
  return <PolicyPage policy={policy} />;
}
