// Travel photos added from the admin page, grouped by country slug.
import { json, needKV } from "../_lib.js";
export async function onRequestGet({ env }) {
  if (needKV(env)) return json({ photos: {} });
  try { return json({ photos: JSON.parse((await env.KV.get("travel")) || "{}") }); } catch { return json({ photos: {} }); }
}
