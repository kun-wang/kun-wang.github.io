#!/usr/bin/env node

import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import { spawn, spawnSync } from "node:child_process";

const hugoArgs = process.argv.slice(2);
const candidates = [];

function addCandidate(candidate) {
  if (!candidate) return;
  const normalized = path.resolve(candidate.trim());
  if (!candidates.some((item) => item.toLowerCase() === normalized.toLowerCase())) {
    candidates.push(normalized);
  }
}

addCandidate(process.env.HUGO_BIN);

if (process.platform === "win32") {
  const whereResult = spawnSync("where.exe", ["hugo"], {
    encoding: "utf8",
    windowsHide: true,
  });
  if (whereResult.status === 0) {
    for (const candidate of whereResult.stdout.split(/\r?\n/)) {
      addCandidate(candidate);
    }
  }

  const localAppData = process.env.LOCALAPPDATA;
  if (localAppData) {
    const wingetPackages = path.join(localAppData, "Microsoft", "WinGet", "Packages");
    if (existsSync(wingetPackages)) {
      for (const entry of readdirSync(wingetPackages)) {
        if (entry.startsWith("Hugo.Hugo.Extended_")) {
          const candidate = path.join(wingetPackages, entry, "hugo.exe");
          if (existsSync(candidate)) addCandidate(candidate);
        }
      }
    }
  }
} else {
  const whichResult = spawnSync("which", ["-a", "hugo"], { encoding: "utf8" });
  if (whichResult.status === 0) {
    for (const candidate of whichResult.stdout.split(/\r?\n/)) {
      addCandidate(candidate);
    }
  }
}

let hugoExecutable;
const detectedVersions = [];

for (const candidate of candidates) {
  const versionResult = spawnSync(candidate, ["version"], {
    encoding: "utf8",
    windowsHide: true,
  });
  const version = `${versionResult.stdout ?? ""}${versionResult.stderr ?? ""}`.trim();
  if (version) detectedVersions.push(`${candidate}: ${version}`);
  if (versionResult.status === 0 && /\+extended\b/i.test(version)) {
    hugoExecutable = candidate;
    break;
  }
}

if (!hugoExecutable) {
  console.error("Hugo Extended is required, but no Extended executable was found.");
  if (detectedVersions.length) {
    console.error("\nDetected Hugo installations:");
    for (const version of detectedVersions) console.error(`  ${version}`);
  }
  console.error(
    "\nInstall Hugo Extended, or set HUGO_BIN to the full path of the Extended executable.",
  );
  process.exit(1);
}

const hugo = spawn(hugoExecutable, hugoArgs, { stdio: "inherit" });

hugo.on("error", (error) => {
  console.error(`Failed to start Hugo Extended: ${error.message}`);
  process.exit(1);
});

hugo.on("exit", (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
  } else {
    process.exit(code ?? 1);
  }
});
