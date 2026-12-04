import type { z } from "zod";

export type SkillCategory = "research" | "strategy" | "creative" | "conversion" | "acquisition" | "crm" | "analytics";
export type ApprovalKind = "ad" | "message" | "campaign_launch" | "content" | "budget_change";
export type DataSource = "client_input" | "store" | "ad_platform" | "analytics" | "crm" | "public_web";

/**
 * The contract every skill in the library follows. A skill is data plus two Zod
 * schemas: the engine (src/lib/ai/run-skill.ts) validates the input, builds the
 * prompt from `instructions`, asks the model for output matching `output`, and
 * records the run. Adding a skill = adding one file under ./library and one line
 * in ./index.ts.
 */
export interface SkillDefinition<I extends z.ZodType = z.ZodType, O extends z.ZodType = z.ZodType> {
  id: string;
  version: string;
  name: string;
  nameAr: string;
  category: SkillCategory;
  description: { ar: string; en: string };
  /** What the skill needs. Validated before any model call. */
  input: I;
  /** The steps the skill follows (shown to staff; mirrored in the prompt). */
  steps: string[];
  /** System instructions for the model. Shared guardrails are appended by the engine. */
  instructions: string;
  /** Shape the model must return (structured output). */
  output: O;
  /** Plain description of the output for people reading the library. */
  outputFormat: string;
  /** What a reviewer checks before accepting a run. */
  quality: string[];
  /** Known failure cases and how the skill behaves in each. */
  errors: { when: string; then: string }[];
  /** Skills whose output feeds this one, or that usually run after it. */
  collaborators: string[];
  /** If set, every output becomes an approval request of this kind before anything is used externally. */
  approval: ApprovalKind | null;
  /** Where the skill's facts are allowed to come from. */
  dataSources: DataSource[];
}

export function defineSkill<I extends z.ZodType, O extends z.ZodType>(skill: SkillDefinition<I, O>) {
  return skill;
}
