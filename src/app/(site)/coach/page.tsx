import type { Metadata } from "next";
import { Benefits, Everywhere, Hero, Magic, PhoneBand, PricingSection, ProofCards, Roles, Secret, Slider } from "@/components/Sections";
export const metadata: Metadata = { title: "Email Coach", description: "Score, fix and personalise your sales emails." };

export default function Coach() {
  return <><Hero /><ProofCards /><Secret /><Magic /><PhoneBand /><Everywhere /><Roles /><Slider /><Benefits /><PricingSection /></>;
}
