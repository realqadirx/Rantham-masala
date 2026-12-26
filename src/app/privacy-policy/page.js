import PolicyPage from "@/components/common/PolicyPage";
import { policies } from "@/data/policies";
import { pageMetadata } from "@/lib/seo";

const policy = policies.privacy;

export const metadata = pageMetadata({
  title: policy.title,
  description: policy.description,
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return <PolicyPage policy={policy} />;
}
