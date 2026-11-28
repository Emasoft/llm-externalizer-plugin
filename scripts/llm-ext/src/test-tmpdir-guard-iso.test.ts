/**
 * TRDD-NL4MGJVA: the isolation dirs of test-hermetic-config.ts (cfgiso-, goviso-, scriso-, outiso-) carry no leak
 * marker, so the globalSetup in test-tmpdir-guard.ts reports them separately, with the isoowner- file that names the
 * process that made them. These tests run the guard helpers on real entries in a private temp root, and check that
 * the setup file wrote the owner file for this very test file.
 */
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { describeLeftover, isolationLeftovers, reportIsolationLeftovers } from "./test-tmpdir-guard.js";

let root = "";
beforeEach(() => {
  // Name must NOT match /llm[-_]?ext/i, the leak marker of test-tmpdir-guard.ts.
  root = mkdtempSync(join(tmpdir(), "isoguard-test-"));
});
afterEach(() => {
  rmSync(root, { recursive: true, force: true });
});

describe("isolationLeftovers (TRDD-NL4MGJVA)", () => {
  it("returns only the isolation dirs and owner files that are new since the snapshot, sorted", () => {
    const before = new Set(["cfgiso-old", "unrelated-old"]);
    const now = [
      "cfgiso-old",
      "unrelated-old",
      "outiso-b",
      "goviso-a",
      "scriso-c",
      "isoowner-12-34.json",
      "isoowner-x.json",
      "llm-ext-other",
      "cfgisoX",
      "unrelated-new",
    ];
    expect(isolationLeftovers(root, before, now)).toEqual([
      join(root, "goviso-a"),
      join(root, "isoowner-12-34.json"),
      join(root, "outiso-b"),
      join(root, "scriso-c"),
    ]);
  });
});

describe("describeLeftover (TRDD-NL4MGJVA)", () => {
  it("says a dir is empty, or names the files it holds", () => {
    const empty = join(root, "cfgiso-empty");
    mkdirSync(empty);
    const held = join(root, "goviso-held");
    mkdirSync(held);
    writeFileSync(join(held, "state-1.json"), "{}");
    expect(describeLeftover(empty)).toMatch(/cfgiso-empty: empty, modified \d{4}-\d\d-\d\dT/);
    expect(describeLeftover(held)).toMatch(/goviso-held: holds state-1\.json, modified \d{4}-/);
  });

  it("prints the JSON of an owner file", () => {
    const owner = join(root, "isoowner-1-2.json");
    writeFileSync(owner, JSON.stringify({ pid: 1 }));
    expect(describeLeftover(owner)).toBe(`${owner}: {"pid":1}`);
  });

  it("reports an entry that is gone instead of throwing", () => {
    expect(describeLeftover(join(root, "scriso-gone"))).toMatch(/scriso-gone: unreadable \(ENOENT/);
  });
});

describe("reportIsolationLeftovers (TRDD-NL4MGJVA)", () => {
  it("writes nothing and creates no log when nothing is left", () => {
    const written: string[] = [];
    const result = reportIsolationLeftovers([], join(root, "report.log"), (text) => {
      written.push(text);
    });
    expect(result).toBeNull();
    expect(written).toEqual([]);
    expect(readdirSync(root)).toEqual([]);
  });

  it("writes the report once and appends the same text to the log", () => {
    const dir = join(root, "outiso-x");
    mkdirSync(dir);
    const log = join(root, "report.log");
    const written: string[] = [];
    const text = reportIsolationLeftovers([dir], log, (t) => {
      written.push(t);
    });
    expect(text).toMatch(/^TRDD-NL4MGJVA: 1 isolation entry left by this run \(/);
    expect(text).toContain(`${dir}: empty, modified `);
    expect(written).toEqual([text]);
    expect(readFileSync(log, "utf8")).toBe(text);
  });

  // Windows has no POSIX permission bits (Node reports 0o666 or 0o444 there), so the mode is checked elsewhere only.
  it.skipIf(process.platform === "win32")("creates the log with mode 0600", () => {
    const log = join(root, "report.log");
    const written: string[] = [];
    reportIsolationLeftovers([join(root, "cfgiso-y")], log, (t) => {
      written.push(t);
    });
    expect(written).toHaveLength(1);
    expect(statSync(log).mode & 0o777).toBe(0o600);
  });

  // /tmp is shared: a log path that is a symlink planted by someone else must not be followed.
  it.skipIf(process.platform === "win32")("refuses to append through a symlink and writes nothing", () => {
    const target = join(root, "target.txt");
    writeFileSync(target, "");
    const log = join(root, "report.log");
    symlinkSync(target, log);
    const written: string[] = [];
    expect(() =>
      reportIsolationLeftovers([join(root, "cfgiso-x")], log, (t) => {
        written.push(t);
      }),
    ).toThrow(/ELOOP/);
    expect(readFileSync(target, "utf8")).toBe("");
    expect(written).toEqual([]);
  });
});

describe("test-hermetic-config.ts owner file (TRDD-NL4MGJVA)", () => {
  // The isolation dirs the setup file made for this test file: a variable the caller set itself has another name.
  const isoDirs = ["LLM_EXT_CONFIG_DIR", "LLM_EXT_GOVERNOR_DIR", "LLM_EXT_SCRATCH_DIR", "LLM_EXT_OUTPUT_DIR"]
    .map((key) => process.env[key])
    .filter((value): value is string => value !== undefined && /^\/tmp\/(cfgiso|goviso|scriso|outiso)-/.test(value));

  it.runIf(isoDirs.length > 0)("names this process, this test file and the dirs it made, with mode 0600", () => {
    // Matched by its dirs, not only by pid: an owner file left by an older process with a reused pid lists others.
    const files = readdirSync("/tmp")
      .filter((name) => name.startsWith(`isoowner-${process.pid}-`))
      .map((name) => join("/tmp", name))
      .filter((file) => {
        const { dirs } = JSON.parse(readFileSync(file, "utf8")) as { dirs: string[] };
        return isoDirs.every((d) => dirs.includes(d));
      });
    expect(files).toHaveLength(1);
    for (const file of files) {
      expect(statSync(file).mode & 0o777).toBe(0o600);
      const owner = JSON.parse(readFileSync(file, "utf8")) as { pid: number; testPath: string | null; dirs: string[] };
      expect(owner.pid).toBe(process.pid);
      expect(owner.testPath).toMatch(/test-tmpdir-guard-iso\.test\.ts$/);
      expect([...owner.dirs].sort()).toEqual([...isoDirs].sort());
    }
  });
});
