import EnquirySent from "@/components/enquiry/EnquirySent";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Enquiry Sent",
  description: "The status and details of your trade enquiry.",
  path: "/enquiry/sent",
  noindex: true,
});

export default function EnquirySentPage() {
  return <EnquirySent />;
}
