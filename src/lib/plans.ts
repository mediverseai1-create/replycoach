export type PlanId = "basic" | "starter" | "pro" | "team";
export const PLANS: { id: PlanId; name: string; blurb: string; price: number | null; unit: string; cta: string; features: string[]; off?: string[] }[] = [
  { id: "basic", name: "Basic", blurb: "Free for good", price: 0, unit: "/mo", cta: "Create account",
    features: ["5 email scores a month", "5 personalisations a month", "3 AI first drafts a month", "Phone preview"], off: ["Unlimited AI rewrites", "Team dashboard"] },
  { id: "starter", name: "Starter", blurb: "For one person", price: 47, unit: "/mo", cta: "Choose Starter",
    features: ["Unlimited email scores", "Unlimited personalisation", "Unlimited AI rewrites", "AI first drafts", "Saved templates", "Scout: 50 leads a month", "Gmail and Outlook compose links"] },
  { id: "pro", name: "Pro", blurb: "For heavy senders", price: 97, unit: "/mo", cta: "Choose Pro",
    features: ["Everything in Starter", "Scout: 1,000 leads a month", "CSV export of history and drafts", "Priority support"] },
  { id: "team", name: "Team Plan", blurb: "With a coaching dashboard", price: null, unit: "", cta: "Talk to us",
    features: ["Everything in Pro", "Team seats and invites", "Coaching dashboard", "Per-person score and reply rates", "Guided onboarding session"] },
];
export const LIMITS: Record<PlanId, Record<"analysis" | "personalize" | "draft" | "scout", number | null>> = {
  basic: { analysis: 5, personalize: 5, draft: 3, scout: 5 },
  starter: { analysis: null, personalize: null, draft: null, scout: 50 },
  pro: { analysis: null, personalize: null, draft: null, scout: 1000 },
  team: { analysis: null, personalize: null, draft: null, scout: 1000 },
};
