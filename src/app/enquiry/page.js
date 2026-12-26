import PageHeader from "@/components/common/PageHeader";
import EnquiryForm from "@/components/enquiry/EnquiryForm";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Send a Trade Enquiry",
  description:
    "Ask RANTHAM for wholesale prices, case sizes and supply terms. One click sends your enquiry to our trade team.",
  path: "/enquiry",
});

export default function EnquiryPage() {
  return (
    <>
      <PageHeader
        title="Send a trade enquiry"
        text="Tell us about your business and what you need. We reply with prices, case sizes and supply terms."
        trail={[{ label: "Enquiry" }]}
      />
      <EnquiryForm />
    </>
  );
}
