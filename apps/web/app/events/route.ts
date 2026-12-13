import { env } from "cloudflare:workers";
import { validEvent } from "../events";

export async function POST(request: Request) {
  const headers = request.headers;
  if (headers.get("origin") !== new URL(request.url).origin ||
      !headers.get("content-type")?.startsWith("text/plain") ||
      !request.body || Number(headers.get("content-length")) > 80) {
    return new Response(null, { status: 400 });
  }
  // Some clients stream without a Content-Length header.
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let text = "";
  let bytes = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    bytes += value.length;
    if (bytes > 80) {
      await reader.cancel();
      return new Response(null, { status: 400 });
    }
    text += decoder.decode(value, { stream: true });
  }
  const event = validEvent(text + decoder.decode());
  if (!event) return new Response(null, { status: 400 });
  if (headers.get("dnt") !== "1" && headers.get("sec-gpc") !== "1") {
    env.ADOPTION?.writeDataPoint({ indexes: [event.project], blobs: [event.action] });
  }
  return new Response(null, { status: 204 });
}
