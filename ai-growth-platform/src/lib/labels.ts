import type { Channel } from "@/lib/types";

const channelNames: Record<Channel, { ar: string; en: string }> = {
  instagram: { ar: "Instagram", en: "Instagram" },
  tiktok: { ar: "TikTok", en: "TikTok" },
  whatsapp: { ar: "WhatsApp", en: "WhatsApp" },
  meta_ads: { ar: "Meta Ads", en: "Meta Ads" },
  tiktok_ads: { ar: "TikTok Ads", en: "TikTok Ads" },
  google_ads: { ar: "Google Ads", en: "Google Ads" },
  snapchat: { ar: "Snapchat", en: "Snapchat" },
  store: { ar: "المتجر", en: "Store" },
  other: { ar: "أخرى", en: "Other" },
};

export const channelName = (c: Channel, locale: string) => channelNames[c]?.[locale === "en" ? "en" : "ar"] ?? c;

export const approvalTone = { pending: "warn", approved: "ok", rejected: "err", changes_requested: "info" } as const;
export const priorityTone = { high: "err", medium: "warn", low: "neutral" } as const;
export const runTone = { queued: "neutral", running: "info", succeeded: "ok", failed: "err", cancelled: "neutral" } as const;
