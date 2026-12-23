import { copyFile, mkdir, rename, lstat, constants } from "node:fs/promises";
import { extname, join } from "node:path";
import { randomUUID } from "node:crypto";

const file = process.argv[2];
if (
  !file ||
  process.argv.length !== 3 ||
  extname(file).toLowerCase() !== ".html"
) {
  throw new Error('Usage: npm run import:screenpaper -- "屏纸-261223.html"');
}
const meta = await lstat(file);
if (!meta.isFile() || !meta.size || meta.size > 64 * 1024 * 1024)
  throw new Error("Expected a non-empty, regular HTML file up to 64 MiB.");

const dir = "private";
await mkdir(dir, { recursive: true, mode: 0o700 });
if (!(await lstat(dir)).isDirectory())
  throw new Error("Invalid private directory");
const backup = join(dir, `screenpaper-${randomUUID()}.html`);
await copyFile(file, backup, constants.COPYFILE_EXCL);
const pending = backup + ".tmp";
await copyFile(backup, pending, constants.COPYFILE_EXCL);
await rename(pending, join(dir, "screenpaper.html"));
console.log("Local copy saved. Refresh the ScreenPaper page in development.");
