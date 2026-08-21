import type { Metadata } from "next";
import ContactMain from "@/components/ContactMain";

export const metadata: Metadata = {
  title: "Contact — H Achyuth",
  description: "Open to work. Reach H Achyuth by email or phone.",
};

export default function Page() {
  return <ContactMain />;
}
