import { randomUUID } from "node:crypto";
import { realpath, readFile } from "node:fs/promises";
import { isAbsolute, relative, resolve, sep } from "node:path";
import { execFileSync } from "node:child_process";
import { runGeminiSpecialistReview } from "../src/ai-orchestration/gemini-review.js";

function required(name: string): string {
  const value = process.env[name]?.trim();
  if (!value) throw new Error("Required configuration is missing: " + name);
  return value;
}

function enabled(name: string): boolean {
  return process.env[name] === "true";
}

async function main() {
  const objective = required("REVIEW_OBJECTIVE").slice(0, 1000);
  const requestedPath = required("REVIEW_PATH");
  if (isAbsolute(requestedPath) || requestedPath.includes("\\") || requestedPath.split("/").includes("..")) {
    throw new Error("Review path must be a relative repository path.");
  }

  const repoRoot = await realpath(resolve(process.cwd(), "../.."));
  const target = await realpath(resolve(repoRoot, requestedPath));
  const rel = relative(repoRoot, target);
  const allowed = ["platform/api/src/", "platform/app/src/", "docs/"].some((prefix) => rel.startsWith(prefix));
  if (!allowed || rel.startsWith("..") || isAbsolute(rel)) {
    throw new Error("Only public source files under platform/api/src, platform/app/src or docs may be reviewed.");
  }

  const context = await readFile(target, "utf8");
  if (context.length > 20000) throw new Error("Selected file exceeds the 20,000-character review limit.");
  const baseCommit = execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8" }).trim();
  const result = await runGeminiSpecialistReview({
    taskInput: {
      taskId: randomUUID(),
      objective,
      baseCommit,
      scope: [rel],
      acceptanceCriteria: [
        "Findings must be evidence-based and refer only to the supplied file.",
        "Do not invent tests, file contents, citations or repository facts.",
        "Identify security, correctness and maintainability risks."
      ],
      dataClass: "public",
      maxAgents: 3,
      maxOutputCharacters: 5000,
      requestedRoles: ["engineering-reviewer", "security-reviewer", "red-team-critic"]
    },
    context: "Repository file: " + rel + "\n\n" + context,
    ownerApprovedProviderIds: ["google-gemini"],
    timeoutMs: 25000
  });

  if (result.status !== "completed") {
    throw new Error("Gemini review was blocked: " + JSON.stringify(result.denials));
  }
  for (const finding of result.findings) {
    console.log("\n=== " + finding.role + " (" + finding.model + ") ===\n");
    console.log(finding.text);
  }
}

main().catch((error: unknown) => {
  const key = process.env.GEMINI_API_KEY ?? "";
  let message = error instanceof Error ? error.message : "Unknown review failure.";
  if (key) message = message.replaceAll(key, "[redacted]");
  console.error(message.slice(0, 1000));
  process.exitCode = 1;
});
