import type { Metadata } from "next";
import AboutMain from "@/components/AboutMain";

export const metadata: Metadata = {
  title: "About — H Achyuth",
  description:
    "PES University B.Tech Computer Science engineer. Research intern at CCNCS. Systems, security, applied AI.",
};

export default function Page() {
  return <AboutMain />;
}
