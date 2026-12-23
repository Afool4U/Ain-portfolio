import { lstat, unlink } from "node:fs/promises";

// The static exporter can materialize a 404 route as an empty, publicly
// addressable file. Remove only that stub and fail closed on any content.
const source = "out/screenpaper-source";
try {
  const entry = await lstat(source);
  if (!entry.isFile() || entry.size !== 0)
    throw new Error(
      "Unexpected ScreenPaper output. Do not publish this build.",
    );
  await unlink(source);
} catch (error) {
  if (error.code !== "ENOENT") throw error;
}
