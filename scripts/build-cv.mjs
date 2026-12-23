// Prints the English and French CVs to public/ with Chrome. Run: npm run cv
import { execFile } from "node:child_process";
import { existsSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { promisify } from "node:util";

const chrome = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
].find((p) => p && existsSync(p));
if (!chrome) throw new Error("Chrome not found. Set CHROME_PATH.");

const files = [
  ["scripts/cv.html", "public/Oussama-Taright-CV.pdf"],
  ["scripts/cv.fr.html", "public/Oussama-Taright-CV-FR.pdf"],
];

await Promise.all(files.map(async ([src, dest]) => {
  await promisify(execFile)(chrome, [
    "--headless=new", "--disable-gpu", "--no-pdf-header-footer",
    `--user-data-dir=${mkdtempSync(join(tmpdir(), "cv-"))}`,
    `--print-to-pdf=${resolve(dest)}`, pathToFileURL(resolve(src)).href,
  ], { timeout: 50_000 });
  console.log("Wrote", dest);
}));
