import { readdir, readFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

// Only inspect public build artifacts, never read or print environment values.
const serverOnly = /\b(?:RESEND_API_KEY|CONTACT_TO_EMAIL|CONTACT_FROM_EMAIL|OPENROUTER_API_KEY|PORTFOLIO_PAID_AI|CONTACT_DELIVERY|CONTACT_ADMISSION|CONTACT_REDIS_URL|CONTACT_REDIS_TOKEN|CONTACT_RATE_SECRET)\b|https:\/\/(?:api\.resend\.com\/emails|openrouter\.ai\/api\/v1\/chat\/completions)/;
const credentialShape = /\b(?:sk-or-v1-[a-z0-9]{32,}|gh[pousr]_[a-z0-9]{30,}|github_pat_[a-z0-9_]{40,}|re_[a-z0-9]{32,})\b|-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/i;
const textArtifact = /\.(?:html|js|mjs|css|json|map|svg|txt|xml|md|ya?ml|toml|csv)$/i;
const privateDirectory = /^(?:\.git|\.vercel|node_modules|portfolio-docs)$/i;

export function publicArtifactIssue(name, contents) {
  if (/^(?:\.env(?:\.|$)|.*\.(?:pem|key|p12|pfx)$)/i.test(name)) return "private-file";
  if (!textArtifact.test(name)) return;
  if (serverOnly.test(contents)) return "server-only-reference";
  if (credentialShape.test(contents)) return "credential-shaped-content";
}

export async function verifyPublicBuild(directory) {
  const failures = [];
  let files = 0;
  async function walk(folder) {
    for (const entry of await readdir(folder, { withFileTypes: true })) {
      const path = join(folder, entry.name);
      if (entry.isDirectory()) {
        if (privateDirectory.test(entry.name)) failures.push({ path, issue: "private-directory" });
        else await walk(path);
      }
      else if (entry.isFile()) {
        files++;
        const issue = publicArtifactIssue(entry.name, textArtifact.test(entry.name) ? await readFile(path, "utf8") : "");
        if (issue) failures.push({ path, issue });
      } else failures.push({ path, issue: "unexpected-artifact-type" });
    }
  }
  await walk(directory);
  if (!files) throw new Error("Public build contains no files");
  return { files, failures };
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const directories = process.argv.slice(2);
  if (!directories.length) throw new Error("Specify public build directories");
  for (const directory of directories) {
    const result = await verifyPublicBuild(directory);
    console.log(`${directory}: ${result.files} files checked; ${result.failures.length} boundary violations`);
    for (const { path, issue } of result.failures) console.error(`${path}: ${issue}`);
    if (result.failures.length) process.exitCode = 1;
  }
}
