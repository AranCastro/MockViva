import { beforeEach, describe, expect, it, vi } from "vitest";
import { packs } from "@/content";
import { readSaved } from "@/lib/saved";
import { newSession } from "@/lib/session";
import type { Session } from "@/lib/types";

const KEY = "viva-ready:v1";
const viva = (o: Partial<Session> = {}): Session => ({
  ...newSession("viva", { level: "pg", style: "normal", askLang: "en" }),
  ...o,
});

/** One browser: shared storage, and "storage" events that reach only the other tabs. */
function browser() {
  const data = new Map<string, string>();
  const tabs: Map<string, (() => void)[]>[] = [];
  let quiet = false;
  let blocked = false;
  const open = async () => {
    const on = new Map<string, (() => void)[]>();
    const listen = (type: string, f: () => void) => on.set(type, [...(on.get(type) ?? []), f]);
    const win = {
      addEventListener: listen,
      localStorage: {
        getItem: (k: string) => data.get(k) ?? null,
        setItem: (k: string, v: string) => {
          if (blocked) throw new Error("full");
          data.set(k, v);
          if (!quiet) tabs.filter((t) => t !== on).forEach((t) => t.get("storage")?.forEach((f) => f()));
        },
      },
    };
    tabs.push(on);
    vi.resetModules();
    vi.stubGlobal("window", win);
    vi.stubGlobal("document", { addEventListener: listen });
    const store = await import("@/lib/store");
    store.getState();
    return new Proxy(store, {
      get(target, name) {
        vi.stubGlobal("window", win);
        return Reflect.get(target, name);
      },
    });
  };
  return { open, data, saved: () => JSON.parse(data.get(KEY)!), miss: () => (quiet = true), block: () => (blocked = true) };
}

beforeEach(() => vi.unstubAllGlobals());

describe("two tabs", () => {
  it.each([false, true])("keep each other's answers (event missed: %s)", async (missed) => {
    const b = browser();
    const one = await b.open();
    one.saveSession(viva());
    const two = await b.open();
    if (missed) b.miss();
    one.saveSession(viva({ index: 7 }));
    two.setUi("ta");
    expect(b.saved()).toMatchObject({ ui: "ta", sessions: { viva: { index: 7 } } });
  });

  it("do not bring deleted answers back", async () => {
    const b = browser();
    const one = await b.open();
    one.saveSession(viva({ index: 7 }));
    const two = await b.open();
    two.deleteAnswers();
    expect(one.getState().sessions).toEqual({});
    one.setUi("ta");
    expect(b.saved().sessions).toEqual({});
  });

  it("keeps working in memory when storage is full", async () => {
    const b = browser();
    const one = await b.open();
    one.saveSession(viva({ index: 1 }));
    b.block();
    one.saveSession(viva({ index: 2 }));
    one.setUi("ta");
    expect(one.getState().sessions.viva?.index).toBe(2);
  });
});

describe("damaged saved data", () => {
  const read = (v: unknown) => readSaved(JSON.stringify(v));
  it("starts fresh when nothing can be used", () => {
    const fresh = { ui: "en", sessions: {} };
    for (const raw of [null, "", "{bad", "null", '"x"', "[]", '{"ui":"fr"}', '{"ui":"en","sessions":null}'])
      expect(readSaved(raw), String(raw)).toEqual(fresh);
  });

  it("keeps a good session and leaves out a damaged one", () => {
    const good = viva({ index: 3 });
    expect(read({ ui: "ta", sessions: { viva: good, interview: { mode: "interview", index: 99 } } })).toEqual({
      ui: "ta",
      sessions: { viva: good },
    });
  });

  it("fills in what an older version did not save", () => {
    const old = { ...viva({ index: 2 }) } as Partial<Session>;
    delete old.seconds;
    delete old.again;
    expect(read({ ui: "en", sessions: { viva: old } }).sessions.viva).toEqual(viva({ index: 2 }));
  });

  it.each([
    { index: 99 },
    { index: "2" },
    { askLang: "hi" },
    { style: "zzz" },
    { prompt: "x" },
    { turns: null },
    { turns: { opening: {} } },
    { turns: { opening: { answers: [1], followedUp: null, hinted: false, outcome: "answered" } } },
    { again: { id: "nope" } },
    { mode: "interview" },
  ])("leaves out a session with %o", (bad) => {
    expect(read({ ui: "en", sessions: { viva: { ...viva(), ...bad } } }).sessions).toEqual({});
  });

  it("reads back every pack's own sessions", () => {
    for (const mode of ["viva", "interview"] as const) {
      const s = newSession(mode, { level: packs[mode].defaultLevel, style: "strict", askLang: "ta" });
      expect(read({ ui: "en", sessions: { [mode]: s } }).sessions[mode]).toEqual(s);
    }
  });
});
