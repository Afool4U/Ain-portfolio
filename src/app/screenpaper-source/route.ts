import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const dynamic = "force-static";

export async function GET() {
  if (process.env.NODE_ENV === "development") {
    try {
      const bytes = await readFile(
        join(process.cwd(), "private", "screenpaper.html"),
      );
      return new Response(new Uint8Array(bytes), {
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "no-store",
          "X-Content-Type-Options": "nosniff",
          "Content-Security-Policy": "frame-ancestors 'self'",
        },
      });
    } catch {
      /* Fall through to an empty response until the author imports the document. */
    }
  }
  return new Response(null, { status: 404 });
}
