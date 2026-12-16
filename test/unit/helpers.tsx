import { render, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { App } from "../../src/App.tsx";
import type { AwaiShell, LaunchTarget, OpenTarget } from "../../src/osdk/awaiShell.ts";
import { createRenrakusakiRuntime, provisionSystemGroups, seedSample } from "../../src/osdk/renrakusakiRuntime.ts";

export function setup(opts: { seed?: boolean; launch?: LaunchTarget; prefs?: Record<string, string> } = {}) {
  // A fresh in-memory store per test: late writes from a finished test cannot leak into the next one.
  const mem = new Map<string, string>();
  const storage = { getItem: (k: string) => mem.get(k) ?? null, setItem: (k: string, v: string) => void mem.set(k, v) };
  const runtime = createRenrakusakiRuntime(storage, () => new Date().toISOString());
  if (opts.seed === false) provisionSystemGroups(runtime);
  else seedSample(runtime);
  const client = runtime.engine.createOsdkClient();
  const opened: OpenTarget[] = [];
  let launch = opts.launch ?? null;
  const shell: AwaiShell = {
    native: true,
    open: async (t) => {
      opened.push(t);
      return { ok: true };
    },
    launchTarget: async () => {
      const t = launch;
      launch = null;
      return t;
    },
  };
  const prefs = new Map(Object.entries(opts.prefs ?? {}));
  let seq = 0;
  let seeded = 0;
  const user = userEvent.setup();
  const view = render(
    <App
      client={client}
      services={{
        content: runtime.content,
        shell,
        seedSample: () => {
          seeded++;
        },
        now: () => new Date(),
        newId: (p) => `${p}-t${++seq}`,
        prefs: { get: (k) => prefs.get(k) ?? null, set: (k, v) => void (v ? prefs.set(k, v) : prefs.delete(k)) },
      }}
    />,
  );
  return { runtime, opened, user, view, prefs, seeded: () => seeded, store: (t: string) => runtime.engine.list(t) };
}

export const waitLong = (fn: () => void) => waitFor(fn, { timeout: 4000 });
