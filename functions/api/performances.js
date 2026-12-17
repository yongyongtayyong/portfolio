// Performances added from the admin page (the ones in performances.json are built into the site).
import { json, list, needKV } from "../_lib.js";
export async function onRequestGet({ env }) {
  const miss = needKV(env); if (miss) return json({ performances: [] });
  return json({ performances: await list(env, "perf") });
}
