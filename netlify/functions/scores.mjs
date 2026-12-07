import { getStore } from "@netlify/blobs";

const STORE_NAME = "cozy-desk-scores";
const SCORE_PREFIX = "s/";

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    }
  });
}

function sanitizeName(raw) {
  const cleaned = String(raw || "")
    .replace(/[\r\n\t<>]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 18);
  return cleaned || "Joueur cozy";
}

function computeScore(ms, accuracy, hints) {
  const sec = ms / 1000;
  const timeBonus = Math.max(0, Math.round(620 - sec * 8.5));
  const accBonus = Math.round(accuracy * 3.8);
  const hintPen = hints * 45;
  return Math.max(100, timeBonus + accBonus - hintPen);
}

async function readAllScores(store) {
  const { blobs } = await store.list({ prefix: SCORE_PREFIX });
  const recent = blobs.slice(-200);
  const loaded = await Promise.all(
    recent.map(async (b) => {
      try {
        return await store.get(b.key, { type: "json" });
      } catch {
        return null;
      }
    })
  );

  const valid = loaded.filter(
    (item) =>
      item &&
      typeof item.score === "number" &&
      typeof item.ms === "number" &&
      typeof item.accuracy === "number"
  );

  valid.sort((a, b) => b.score - a.score || a.ms - b.ms);
  return {
    total: blobs.length,
    top: valid.slice(0, 20)
  };
}

export default async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 204 });
  }

  let store;
  try {
    store = getStore(STORE_NAME);
  } catch (err) {
    return jsonResponse({ ok: false, error: "Blobs unavailable" }, 503);
  }

  if (req.method === "GET") {
    try {
      const { total, top } = await readAllScores(store);
      return jsonResponse({ ok: true, total, top });
    } catch {
      return jsonResponse({ ok: false, error: "Unable to load scores" }, 500);
    }
  }

  if (req.method === "POST") {
    try {
      const body = await req.json();
      const name = sanitizeName(body?.name);
      const ms = Math.max(1500, Math.min(600000, Math.round(Number(body?.ms) || 30000)));
      const accuracy = Math.max(10, Math.min(100, Math.round(Number(body?.accuracy) || 100)));
      const hints = Math.max(0, Math.min(20, Math.round(Number(body?.hints) || 0)));
      const score = computeScore(ms, accuracy, hints);

      const id = `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
      const entry = {
        id,
        name,
        ms,
        accuracy,
        score,
        ts: Date.now()
      };

      // Immutable key per submission (avoids concurrent overwrite races)
      await store.setJSON(`${SCORE_PREFIX}${id}`, entry);

      const { total, top } = await readAllScores(store);
      return jsonResponse({ ok: true, id, entry, total, top }, 201);
    } catch {
      return jsonResponse({ ok: false, error: "Invalid score payload" }, 400);
    }
  }

  return jsonResponse({ ok: false, error: "Method not allowed" }, 405);
};

export const config = {
  path: "/api/scores"
};
