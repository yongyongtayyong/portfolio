// Streams uploaded videos from R2, with range requests so the video can seek.
export async function onRequestGet({ params, request, env }) {
  if (!env.MEDIA) return new Response("Not found", { status: 404 });
  const key = [].concat(params.path || []).join("/");
  const range = request.headers.get("range");
  let opts = {};
  if (range) {
    const m = range.match(/bytes=(\d*)-(\d*)/);
    if (m) {
      const start = m[1] ? +m[1] : undefined, end = m[2] ? +m[2] : undefined;
      opts.range = start !== undefined ? (end !== undefined ? { offset: start, length: end - start + 1 } : { offset: start }) : { suffix: end };
    }
  }
  const obj = await env.MEDIA.get(key, opts);
  if (!obj) return new Response("Not found", { status: 404 });
  const headers = new Headers();
  obj.writeHttpMetadata(headers);
  headers.set("accept-ranges", "bytes");
  headers.set("cache-control", "public, max-age=31536000, immutable");
  if (opts.range && obj.range) {
    const { offset = 0, length = obj.size - offset } = obj.range;
    headers.set("content-range", `bytes ${offset}-${offset + length - 1}/${obj.size}`);
    headers.set("content-length", String(length));
    return new Response(obj.body, { status: 206, headers });
  }
  headers.set("content-length", String(obj.size));
  return new Response(obj.body, { headers });
}
