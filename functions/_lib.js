// Shared helpers for the Cloudflare Pages Functions.
// Bindings (set in Cloudflare → your Pages project → Settings → Bindings):
//   KV    → a KV namespace (notes + performances)
//   MEDIA → an R2 bucket (uploaded videos)      [optional: links still work without it]
// Secret: ADMIN_PASSWORD (Settings → Variables and Secrets)
export const json = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" } });
export const clean = (s, max) => String(s || "").replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, max);
export const id = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
export async function list(env, key) { try { return JSON.parse((await env.KV.get(key)) || "[]"); } catch { return []; } }
export const save = (env, key, arr) => env.KV.put(key, JSON.stringify(arr));
export function isAdmin(request, env) {
  const got = request.headers.get("x-admin-key") || "", want = env.ADMIN_PASSWORD || "";
  if (!want || got.length !== want.length) return false;
  let diff = 0;
  for (let i = 0; i < want.length; i++) diff |= got.charCodeAt(i) ^ want.charCodeAt(i);
  return diff === 0;
}
export const needKV = (env) => (env.KV ? null : json({ error: "Storage isn't set up yet (KV binding missing)." }, 503));
