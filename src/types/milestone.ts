export type MilestoneCategory =
  | "medical"
  | "behavioral"
  | "motivational"
  | "achievement";

export type Milestone = {
  id: string;
  unlockAfterSeconds: number;
  category: MilestoneCategory;
  title: string;
  description: string;
  sourceName?: string;
  sourceUrl?: string;
  disclaimer?: string;
};

export type MotivationalQuoteContext =
  | "general"
  | "morning"
  | "night"
  | "craving"
  | "relapse"
  | "new-record";

export type MotivationalQuote = {
  id: string;
  text: string;
  context: MotivationalQuoteContext[];
};
