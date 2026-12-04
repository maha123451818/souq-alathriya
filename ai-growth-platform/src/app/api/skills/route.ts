import { NextResponse } from "next/server";
import { z } from "zod";
import { skills } from "@/skills";

/** Public description of the skills library (no prompts): id, names, category, input/output JSON Schemas. */
export function GET() {
  return NextResponse.json(
    skills.map((s) => ({
      id: s.id, version: s.version, name: s.name, nameAr: s.nameAr, category: s.category, description: s.description,
      approval: s.approval, collaborators: s.collaborators, inputSchema: z.toJSONSchema(s.input, { io: "input", unrepresentable: "any" }),
    })),
  );
}
