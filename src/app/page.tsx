import type { Metadata } from "next";
import HomeMain from "@/components/HomeMain";

export const metadata: Metadata = {
  title: "H Achyuth — Systems, security, applied AI",
  description:
    "Computer Science engineer specializing in full-stack platforms, AI-driven security systems, and distributed architecture. Selected work: Rental-Escrow Platform, ACSP-RAVEN, ReguGuard, and data-poisoning detection research.",
};

export default function Page() {
  return <HomeMain />;
}
