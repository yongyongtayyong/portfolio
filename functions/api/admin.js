// Everything only I can do. Every request needs the x-admin-key header (ADMIN_PASSWORD).
import { json, clean, id, list, save, isAdmin, needKV } from "../_lib.js";
const slug = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 50) || "video";

async function travel(env) { try { return JSON.parse((await env.KV.get("travel")) || "{}"); } catch { return {}; } }

export async function onRequestGet({ request, env }) {
  if (!isAdmin(request, env)) return json({ error: "Wrong password" }, 401);
  const miss = needKV(env); if (miss) return miss;
  return json({ pending: await list(env, "notes:pending"), approved: await list(env, "notes:approved"), performances: await list(env, "perf"), travel: await travel(env), uploads: !!env.MEDIA });
}

export async function onRequestPost({ request, env }) {
  if (!isAdmin(request, env)) return json({ error: "Wrong password" }, 401);
  const miss = needKV(env); if (miss) return miss;
  const type = request.headers.get("content-type") || "";

  if (type.startsWith("multipart/form-data")) {
    const form = await request.formData();

    // a travel photo (the admin page shrinks it before sending)
    if (form.get("kind") === "travel") {
      if (!env.MEDIA) return json({ error: "Photos need the R2 bucket (MEDIA binding)." }, 503);
      const sl = slug(clean(form.get("country"), 60)), file = form.get("file");
      if (!sl || !file || typeof file !== "object" || !file.size) return json({ error: "Pick a country and a photo." }, 400);
      if (file.size > 20 * 1024 * 1024) return json({ error: "That photo is over 20 MB." }, 413);
      const key = `travel/${sl}/${Date.now()}-${Math.random().toString(36).slice(2, 6)}.jpg`;
      await env.MEDIA.put(key, file.stream(), { httpMetadata: { contentType: file.type || "image/jpeg" } });
      const all = await travel(env);
      (all[sl] ||= []).push({ id: id(), url: "/media/" + key, key, caption: clean(form.get("caption"), 120) });
      await env.KV.put("travel", JSON.stringify(all));
      return json({ ok: true });
    }

    // a performance, with a video file or a link
    const title = clean(form.get("title"), 120);
    if (!title) return json({ error: "Give it a title." }, 400);
    const entry = { id: id(), title, instrument: form.get("instrument") === "keys" ? "keys" : "strings", piece: clean(form.get("piece"), 80), date: clean(form.get("date"), 7), where: clean(form.get("where"), 80), url: clean(form.get("url"), 400) };
    const file = form.get("file");
    if (file && typeof file === "object" && file.size) {
      if (!env.MEDIA) return json({ error: "Uploads need the R2 bucket (MEDIA binding). Paste a YouTube link instead." }, 503);
      if (file.size > 95 * 1024 * 1024) return json({ error: "That file is over 95 MB. Upload it to YouTube as Unlisted and paste the link." }, 413);
      const ext = (file.name.split(".").pop() || "mp4").toLowerCase().replace(/[^a-z0-9]/g, "");
      const key = `videos/${Date.now()}-${slug(title)}.${ext}`;
      await env.MEDIA.put(key, file.stream(), { httpMetadata: { contentType: file.type || "video/mp4" } });
      entry.url = "/media/" + key;
      entry.key = key;
    }
    if (!entry.url) return json({ error: "Add a video file or a link." }, 400);
    const perf = await list(env, "perf");
    perf.unshift(entry);
    await save(env, "perf", perf);
    return json({ ok: true, entry });
  }

  // note moderation + deleting performances
  let body;
  try { body = await request.json(); } catch { return json({ error: "Bad request" }, 400); }
  const pending = await list(env, "notes:pending"), approved = await list(env, "notes:approved");
  if (body.action === "approve") {
    const i = pending.findIndex((n) => n.id === body.id);
    if (i < 0) return json({ error: "Not found" }, 404);
    approved.unshift(pending.splice(i, 1)[0]);
    await save(env, "notes:pending", pending); await save(env, "notes:approved", approved);
    return json({ ok: true });
  }
  if (body.action === "delete-note") {
    await save(env, "notes:pending", pending.filter((n) => n.id !== body.id));
    await save(env, "notes:approved", approved.filter((n) => n.id !== body.id));
    return json({ ok: true });
  }
  if (body.action === "delete-photo") {
    const all = await travel(env), arr = all[body.country] || [], gone = arr.find((p) => p.id === body.id);
    if (gone?.key && env.MEDIA) await env.MEDIA.delete(gone.key);
    all[body.country] = arr.filter((p) => p.id !== body.id);
    if (!all[body.country].length) delete all[body.country];
    await env.KV.put("travel", JSON.stringify(all));
    return json({ ok: true });
  }
  if (body.action === "delete-perf") {
    const perf = await list(env, "perf"), gone = perf.find((p) => p.id === body.id);
    if (gone?.key && env.MEDIA) await env.MEDIA.delete(gone.key);
    await save(env, "perf", perf.filter((p) => p.id !== body.id));
    return json({ ok: true });
  }
  return json({ error: "Unknown action" }, 400);
}
