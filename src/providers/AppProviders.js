import { EnquiryProvider } from "@/context/EnquiryContext";
import { UIProvider } from "@/context/UIContext";

export default function AppProviders({ children }) {
  return (
    <UIProvider>
      <EnquiryProvider>{children}</EnquiryProvider>
    </UIProvider>
  );
}
