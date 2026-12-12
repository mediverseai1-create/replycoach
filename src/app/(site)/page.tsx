import { Benefits, Everywhere, Hero, Magic, PricingSection, ProofCards, Roles, Secret, Slider } from "@/components/Sections";
import Game from "@/components/Game";
import { db } from "@/lib/supabase";
import { configured } from "@/lib/env";

export default async function Home() {
  let top: { name: string; score: number }[] = [];
  if (configured) {
    const { data } = await (await db()).from("game_scores").select("name,score").order("score", { ascending: false }).limit(5);
    top = data ?? [];
  }
  return <><Hero /><ProofCards /><Secret /><Magic /><Everywhere /><Roles /><Slider /><Game top={top} /><Benefits /><PricingSection /></>;
}
