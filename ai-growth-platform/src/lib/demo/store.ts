import "server-only";
import { createSeed, type DemoStore } from "./seed";

/**
 * In-memory demo store shared by the server process. Changes are lost on restart,
 * which is the intended behaviour for demo mode.
 */
const globalForDemo = globalThis as unknown as { __numuDemo?: DemoStore };

export function demoStore(): DemoStore {
  if (!globalForDemo.__numuDemo) globalForDemo.__numuDemo = createSeed();
  return globalForDemo.__numuDemo;
}

export function demoId(prefix: string) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}
