import "server-only";
import { getSkill } from "@/skills";
import { fill } from "@/lib/utils";
import { generateStructured } from "./provider";
import { GUARDRAILS } from "./guardrails";
import { finishRun, isSkillEnabled, requestApproval, startRun } from "@/lib/data/runs";
import type { SkillRun } from "@/lib/types";

export type RunSkillResult =
  | { ok: true; runId: string; output: Record<string, unknown>; approvalRequested: boolean }
  | { ok: false; code: "unknown_skill" | "skill_disabled" | "invalid_input" | "ai_not_configured" | "refused" | "invalid_output" | "rate_limited" | "provider_error"; message: string; runId?: string; issues?: { path: string; message: string }[] };

/**
 * Runs one skill for one organization. The caller is responsible for checking that
 * the requester may act for `orgId` (see /api/skills/run and /api/webhooks/n8n).
 * Every attempt that passes validation is recorded in skill_runs with its status.
 */
export async function runSkill(req: { skillId: string; orgId: string; input: unknown; triggeredBy: SkillRun["triggered_by"]; userId?: string | null }): Promise<RunSkillResult> {
  const skill = getSkill(req.skillId);
  if (!skill) return { ok: false, code: "unknown_skill", message: `No skill "${req.skillId}"` };
  if (!(await isSkillEnabled(skill.id))) return { ok: false, code: "skill_disabled", message: `${skill.name} is disabled by an admin` };

  const parsed = skill.input.safeParse(req.input);
  if (!parsed.success)
    return { ok: false, code: "invalid_input", message: "Input does not match the skill", issues: parsed.error.issues.map((i) => ({ path: i.path.join("."), message: i.message })) };
  const input = parsed.data as Record<string, unknown>;

  const runId = await startRun({ orgId: req.orgId, skillId: skill.id, triggeredBy: req.triggeredBy, userId: req.userId, input });

  const vars = Object.fromEntries(Object.entries(input).filter(([, v]) => typeof v === "string" || typeof v === "number")) as Record<string, string | number>;
  const system = [
    `Skill: ${skill.name} (${skill.id} v${skill.version})`,
    fill(skill.instructions, vars),
    `Follow these steps:\n${skill.steps.map((s, i) => `${i + 1}. ${s}`).join("\n")}`,
    `Quality bar the reviewer will check:\n${skill.quality.map((q) => `- ${q}`).join("\n")}`,
    GUARDRAILS,
  ].join("\n\n");
  const prompt = `Input (JSON):\n${JSON.stringify(input, null, 2)}`;

  const result = await generateStructured({ system, prompt, schema: skill.output });
  if (!result.ok) {
    await finishRun(runId, { status: "failed", errorCode: result.code, errorMessage: result.message });
    return { ok: false, code: result.code, message: result.message, runId };
  }

  const output = result.data as Record<string, unknown>;
  await finishRun(runId, { status: "succeeded", output, model: result.model, tokensIn: result.tokensIn, tokensOut: result.tokensOut });

  if (skill.approval) {
    await requestApproval({ orgId: req.orgId, kind: skill.approval, refId: runId, title: skill.nameAr, summary: skill.outputFormat, userId: req.userId });
  }
  return { ok: true, runId, output, approvalRequested: Boolean(skill.approval) };
}
