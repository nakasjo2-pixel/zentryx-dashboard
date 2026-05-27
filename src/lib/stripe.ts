import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2026-04-22.dahlia" as any,
});

export const PLANS = {
  free: {
    name: "Free",
    price: 0,
    features: [
      "Welcome rendszer",
      "Ticket rendszer",
      "Logging",
      "Auto Roles",
      "Embed küldő",
      "Korlátlan custom command",
      "AI Ticket Assistant",
      "Leveling rendszer",
      "Giveaway rendszer",
      "Starboard",
      "Reaction Roles",
      "Anti-raid védelem",
      "Embed sablonok",
      "Analytics dashboard",
      "Twitch/YouTube értesítések",
      "Minden funkció",
    ],
  },
  pro: {
    name: "Pro",
    priceId: process.env.STRIPE_PRO_PRICE_ID,
    price: 4.99,
    features: [
      "Minden Free feature",
      "Prioritás support",
      "Egyedi branding",
      "Korlátlan szerver",
      "API hozzáférés",
      "White-label opció",
    ],
  },
} as const;
