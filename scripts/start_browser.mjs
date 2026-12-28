import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { join } from "node:path";

const WINDOWS_FOLDERS = [
  process.env.PROGRAMFILES,
  process.env["PROGRAMFILES(X86)"],
  process.env.LOCALAPPDATA,
].filter(Boolean);

const CHROME = {
  win32: WINDOWS_FOLDERS.map((folder) => join(folder, "Google/Chrome/Application/chrome.exe")),
  darwin: ["/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"],
  linux: ["/opt/google/chrome/chrome"],
};
const EDGE = {
  win32: WINDOWS_FOLDERS.map((folder) => join(folder, "Microsoft/Edge/Application/msedge.exe")),
  darwin: ["/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge"],
  linux: ["/opt/microsoft/msedge/msedge"],
};

const installed = (paths) => (paths[process.platform] ?? []).some((path) => existsSync(path));
const browser = !installed(CHROME) && installed(EDGE) ? "msedge" : "chrome";

const server = spawn("npx", ["-y", "@playwright/mcp@latest", "--isolated", "--browser", browser], {
  stdio: "inherit",
  shell: process.platform === "win32",
});
server.on("exit", (code) => process.exit(code ?? 1));
