import assert from "node:assert/strict";
import { test } from "node:test";
import { mkdtemp, writeFile, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import openerModule from "../src/backend/openApp.ts";
const { openApp } = openerModule;

test("system opener receives one HTTP URL argument and propagates failures", { skip: process.platform === "win32" }, async () => {
  const directory = await mkdtemp(path.join(tmpdir(), "devrun-opener-"));
  const previousPath = process.env.PATH;
  const output = path.join(directory, "arguments.json");
  const opener = path.join(directory, process.platform === "darwin" ? "open" : "xdg-open");
  try {
    await writeFile(opener, `#!${process.execPath}\nrequire("node:fs").writeFileSync(${JSON.stringify(output)}, JSON.stringify(process.argv.slice(2)));\n`, { mode: 0o755 });
    process.env.PATH = `${directory}${path.delimiter}${previousPath}`;
    const url = "http://localhost:3000/a?first=1&second=%22quoted%22";
    await openApp(url);
    assert.deepEqual(JSON.parse(await readFile(output, "utf8")), [url]);
    await assert.rejects(openApp("file:///tmp/example"), /HTTP or HTTPS/);
    await assert.rejects(openApp("javascript:alert(1)"), /HTTP or HTTPS/);
    await writeFile(opener, `#!${process.execPath}\nprocess.exit(1);\n`);
    await assert.rejects(openApp(url), /Command failed/);
    await rm(opener);
    process.env.PATH = directory;
    await assert.rejects(openApp(url), /ENOENT/);
  } finally {
    process.env.PATH = previousPath;
    await rm(directory, { recursive: true, force: true });
  }
});
