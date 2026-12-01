import { execFileSync } from "node:child_process";
import { readFile, writeFile, rename } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";
import { format } from "prettier";

const root = fileURLToPath(new URL("../", import.meta.url));
const cli = resolve(root, "node_modules/supabase/dist/supabase.js");

function run(args) {
  try {
    return execFileSync(process.execPath, [cli, ...args], {
      cwd: root,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
      maxBuffer: 10 * 1024 * 1024,
    });
  } catch {
    // Status output can include server credentials; never echo captured output.
    throw new Error(
      `Supabase ${args[0]} failed. Start Docker and run npm run db:start first.`,
    );
  }
}

async function writeTypes() {
  const generated = run(["gen", "types", "--schema", "public"]);
  if (
    !generated.includes("export type Database =") ||
    !/"?inquiries"?:\s*\{/.test(generated)
  ) {
    throw new Error(
      "Database types were not generated; the existing file was preserved.",
    );
  }
  const target = resolve(root, "src/types/database.ts");
  const formatted = await format(generated, { parser: "typescript" });
  await writeFile(`${target}.tmp`, formatted);
  await rename(`${target}.tmp`, target);
  console.log("Updated src/types/database.ts from the local database.");
}

async function writeEnv() {
  const status = JSON.parse(run(["status", "--output", "json"]));
  const url = new URL(status.API_URL);
  if (!["localhost", "127.0.0.1", "[::1]"].includes(url.hostname)) {
    throw new Error("db:env only accepts a local Supabase URL.");
  }
  const key = status.PUBLISHABLE_KEY;
  if (typeof key !== "string" || !key.startsWith("sb_publishable_")) {
    throw new Error(
      "Local publishable key unavailable; .env.local was preserved.",
    );
  }
  const target = resolve(root, ".env.local");
  let contents = "";
  try {
    contents = await readFile(target, "utf8");
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
  const current = contents
    .match(
      /^[ \t]*(?:export[ \t]+)?NEXT_PUBLIC_SUPABASE_URL[ \t]*=[ \t]*(.*?)[ \t]*$/m,
    )?.[1]
    ?.replace(/\s+#.*$/, "")
    .replace(/^['"]|['"]$/g, "");
  if (current && current !== status.API_URL) {
    throw new Error(
      ".env.local already points to another project. Its values were preserved; configure it manually.",
    );
  }
  const values = {
    NEXT_PUBLIC_SUPABASE_URL: status.API_URL,
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: key,
  };
  for (const [name, value] of Object.entries(values)) {
    const pattern = new RegExp(
      `^[ \\t]*(?:export[ \\t]+)?${name}[ \\t]*=.*$`,
      "m",
    );
    contents = pattern.test(contents)
      ? contents.replace(pattern, `${name}=${value}`)
      : `${contents.trimEnd()}${contents.trim() ? "\n" : ""}${name}=${value}\n`;
  }
  await writeFile(target, `${contents.trimEnd()}\n`, { mode: 0o600 });
  console.log(
    "Configured .env.local with the local URL and public publishable key only.",
  );
}

try {
  if (process.argv[2] === "types") await writeTypes();
  else if (process.argv[2] === "env") await writeEnv();
  else throw new Error("Usage: node scripts/supabase-local.mjs types|env");
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
