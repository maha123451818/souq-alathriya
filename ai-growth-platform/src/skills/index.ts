/**
 * The skills library: 30 skills, one file each under ./library.
 * To add a skill: create library/<id>.ts with defineSkill(...) and add it below.
 */
import type { SkillDefinition } from "./types";
import { marketResearch } from "./library/market-research";
import { competitorIntelligence } from "./library/competitor-intelligence";
import { customerPersona } from "./library/customer-persona";
import { salesStrategy } from "./library/sales-strategy";
import { offerBuilder } from "./library/offer-builder";
import { campaignPlanner } from "./library/campaign-planner";
import { adCopywriter } from "./library/ad-copywriter";
import { hookGenerator } from "./library/hook-generator";
import { ugcCreator } from "./library/ugc-creator";
import { productVideoDirector } from "./library/product-video-director";
import { productImageStudio } from "./library/product-image-studio";
import { storeAuditor } from "./library/store-auditor";
import { productPageOptimizer } from "./library/product-page-optimizer";
import { croAnalyst } from "./library/cro-analyst";
import { landingPageBuilder } from "./library/landing-page-builder";
import { checkoutAuditor } from "./library/checkout-auditor";
import { abTesting } from "./library/ab-testing";
import { metaAdsStrategist } from "./library/meta-ads-strategist";
import { tiktokAdsStrategist } from "./library/tiktok-ads-strategist";
import { googleAdsStrategist } from "./library/google-ads-strategist";
import { audienceTargeting } from "./library/audience-targeting";
import { retargetingAutomation } from "./library/retargeting-automation";
import { leadManager } from "./library/lead-manager";
import { crmBuilder } from "./library/crm-builder";
import { whatsappFollowup } from "./library/whatsapp-followup";
import { cartRecovery } from "./library/cart-recovery";
import { salesAnalytics } from "./library/sales-analytics";
import { roasAnalyst } from "./library/roas-analyst";
import { conversionTracker } from "./library/conversion-tracker";
import { growthReporter } from "./library/growth-reporter";

export const skills: SkillDefinition[] = [
  marketResearch,
  competitorIntelligence,
  customerPersona,
  salesStrategy,
  offerBuilder,
  campaignPlanner,
  adCopywriter,
  hookGenerator,
  ugcCreator,
  productVideoDirector,
  productImageStudio,
  storeAuditor,
  productPageOptimizer,
  croAnalyst,
  landingPageBuilder,
  checkoutAuditor,
  abTesting,
  metaAdsStrategist,
  tiktokAdsStrategist,
  googleAdsStrategist,
  audienceTargeting,
  retargetingAutomation,
  leadManager,
  crmBuilder,
  whatsappFollowup,
  cartRecovery,
  salesAnalytics,
  roasAnalyst,
  conversionTracker,
  growthReporter,
];

export const skillsById: Record<string, SkillDefinition> = Object.fromEntries(skills.map((s) => [s.id, s]));

export function getSkill(id: string): SkillDefinition | undefined {
  return skillsById[id];
}

export const skillCategories = ["research", "strategy", "creative", "conversion", "acquisition", "crm", "analytics"] as const;
export type { SkillDefinition, SkillCategory, ApprovalKind } from "./types";
