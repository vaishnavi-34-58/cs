import fs from "fs";
import { defineConfig } from "@playwright/test";

const candidateChromePaths = [
  process.env.PW_CHROMIUM_PATH,
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
].filter((p): p is string => Boolean(p && fs.existsSync(p)));

const msPlaywrightDir = process.env.LOCALAPPDATA
  ? `${process.env.LOCALAPPDATA}\\ms-playwright`
  : "";

let executablePath: string | undefined = candidateChromePaths[0];
if (!executablePath && msPlaywrightDir && fs.existsSync(msPlaywrightDir)) {
  const dirs = fs.readdirSync(msPlaywrightDir).filter((d) => d.startsWith("chromium-"));
  for (const d of dirs) {
    const exe = `${msPlaywrightDir}\\${d}\\chrome-win64\\chrome.exe`;
    if (fs.existsSync(exe)) {
      executablePath = exe;
      break;
    }
  }
}

export default defineConfig({
  testDir: "./tests/e2e",
  timeout: 45_000,
  retries: 0,
  reporter: [["list"]],
  use: {
    baseURL: "http://127.0.0.1:3100",
    headless: true,
    launchOptions: executablePath ? { executablePath } : undefined,
  },
  webServer: {
    command: "node node_modules/next/dist/bin/next start -H 127.0.0.1 -p 3100",
    url: "http://127.0.0.1:3100",
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
});

