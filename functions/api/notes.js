// The wall. GET: notes I've approved. POST: leave a note (it waits for me to read it first).
import { json, clean, id, list, save, needKV } from "../_lib.js";
const COLORS = ["yellow", "pink", "green", "blue"];

export async function onRequestGet({ env }) {
  const miss = needKV(env); if (miss) return miss;
  return json({ notes: (await list(env, "notes:approved")).slice(0, 300) });
}

export async function onRequestPost({ request, env }) {
  const miss = needKV(env); if (miss) return miss;
  let body;
  try { body = await request.json(); } catch { return json({ error: "Bad request" }, 400); }
  if (body.website) return json({ ok: true }); // bots fill the hidden field
  const text = clean(body.text, 280), name = clean(body.name, 40) || "Anonymous";
  const color = COLORS.includes(body.color) ? body.color : "yellow";
  if (text.length < 2) return json({ error: "Write a little more." }, 400);
  const ip = request.headers.get("cf-connecting-ip") || "x";
  if (await env.KV.get("rl:" + ip)) return json({ error: "One note a minute, please." }, 429);
  await env.KV.put("rl:" + ip, "1", { expirationTtl: 60 });
  const pending = await list(env, "notes:pending");
  if (pending.length > 500) return json({ error: "The wall is full for now. Try again later." }, 503);
  const note = { id: id(), name, text, color, at: new Date().toISOString() };
  pending.unshift(note);
  await save(env, "notes:pending", pending);
  return json({ ok: true, note });
}
