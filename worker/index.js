/**
 * Leak Aftermath — Unified Cloudflare Worker
 * Routes:
 *   POST /check-link   -> Google Safe Browsing API v4 (env.GOOGLE_SAFE_BROWSING_KEY)
 *   POST /check-image  -> Sightengine AI-generated image model only (env.SIGHTENGINE_API_USER, env.SIGHTENGINE_API_SECRET)
 *
 * Security:
 * - Secrets stored in Cloudflare Worker Secrets (never in code or GitHub).
 * - Origin check (env.ALLOWED_ORIGIN) allows only your website.
 * - Per-IP rate limit (20 requests per minute).
 * - 5 MB image size limit (JPG/PNG only).
 * - Never opens, logs, or stores any submitted links or images.
 */

const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB
const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minute
const RATE_LIMIT_MAX_REQUESTS = 20;

// In-memory per-IP rate limit map (resets automatically per window; stores no links or images)
const ipHits = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const entry = ipHits.get(ip);
  if (!entry || now - entry.windowStart > RATE_LIMIT_WINDOW_MS) {
    ipHits.set(ip, { windowStart: now, count: 1 });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_LIMIT_MAX_REQUESTS;
}

function getCorsHeaders(request, env) {
  const requestOrigin = request.headers.get("Origin") || "";
  const allowedList = (env.ALLOWED_ORIGIN || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  // If ALLOWED_ORIGIN is set, only echo it back if it matches
  let allowOrigin = "";
  if (allowedList.length === 0) {
    allowOrigin = "*";
  } else if (allowedList.includes(requestOrigin)) {
    allowOrigin = requestOrigin;
  }

  return {
    "Access-Control-Allow-Origin": allowOrigin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin"
  };
}

function isOriginAllowed(request, env) {
  const allowedList = (env.ALLOWED_ORIGIN || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  if (allowedList.length === 0) return true;
  const requestOrigin = request.headers.get("Origin") || "";
  return allowedList.includes(requestOrigin);
}

function jsonResponse(data, status, corsHeaders) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
      ...corsHeaders
    }
  });
}

async function handleCheckLink(request, env, corsHeaders) {
  if (!env.GOOGLE_SAFE_BROWSING_KEY) {
    return jsonResponse({ error: "Safe Browsing API key is not configured" }, 500, corsHeaders);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return jsonResponse({ error: "Invalid JSON body" }, 400, corsHeaders);
  }

  const rawUrl = typeof body.url === "string" ? body.url.trim() : "";
  let parsed;
  try {
    parsed = new URL(rawUrl);
  } catch {
    return jsonResponse({ error: "Invalid URL" }, 400, corsHeaders);
  }

  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    return jsonResponse({ error: "Only http and https URLs are supported" }, 400, corsHeaders);
  }

  const endpoint = `https://safebrowsing.googleapis.com/v4/threatMatches:find?key=${encodeURIComponent(
    env.GOOGLE_SAFE_BROWSING_KEY
  )}`;

  const payload = {
    client: { clientId: "leak-aftermath", clientVersion: "1.0.0" },
    threatInfo: {
      threatTypes: [
        "MALWARE",
        "SOCIAL_ENGINEERING",
        "UNWANTED_SOFTWARE",
        "POTENTIALLY_HARMFUL_APPLICATION"
      ],
      platformTypes: ["ANY_PLATFORM"],
      threatEntryTypes: ["URL"],
      threatEntries: [{ url: parsed.href }]
    }
  };

  try {
    const apiRes = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    if (!apiRes.ok) {
      return jsonResponse({ error: "Safe Browsing API request failed" }, 502, corsHeaders);
    }

    const data = await apiRes.json();
    const matches = Array.isArray(data.matches) ? data.matches : [];

    if (matches.length > 0) {
      return jsonResponse(
        { status: "dangerous", threatTypes: matches.map((m) => m.threatType) },
        200,
        corsHeaders
      );
    }
    return jsonResponse({ status: "no_match", threatTypes: [] }, 200, corsHeaders);
  } catch {
    return jsonResponse({ error: "Failed to contact Safe Browsing API" }, 502, corsHeaders);
  }
}

async function handleCheckImage(request, env, corsHeaders) {
  if (!env.SIGHTENGINE_API_USER || !env.SIGHTENGINE_API_SECRET) {
    return jsonResponse({ error: "Sightengine API credentials are not configured" }, 500, corsHeaders);
  }

  let incomingForm;
  try {
    incomingForm = await request.formData();
  } catch {
    return jsonResponse({ error: "Expected multipart form data" }, 400, corsHeaders);
  }

  const file = incomingForm.get("image");
  if (!file || typeof file === "string") {
    return jsonResponse({ error: "Missing image file" }, 400, corsHeaders);
  }

  if (file.type !== "image/jpeg" && file.type !== "image/png") {
    return jsonResponse({ error: "Only JPG and PNG images are allowed" }, 400, corsHeaders);
  }

  if (file.size > MAX_IMAGE_BYTES) {
    return jsonResponse({ error: "Image exceeds 5 MB limit" }, 400, corsHeaders);
  }

  const outForm = new FormData();
  outForm.append("media", file, file.name || "upload.jpg");
  outForm.append("models", "genai");
  outForm.append("api_user", env.SIGHTENGINE_API_USER);
  outForm.append("api_secret", env.SIGHTENGINE_API_SECRET);

  try {
    const apiRes = await fetch("https://api.sightengine.com/1.0/check.json", {
      method: "POST",
      body: outForm
    });

    if (!apiRes.ok) {
      return jsonResponse({ error: "Sightengine API request failed" }, 502, corsHeaders);
    }

    const data = await apiRes.json();
    const aiScore =
      data && data.type && typeof data.type.ai_generated === "number"
        ? data.type.ai_generated
        : null;

    if (aiScore === null) {
      return jsonResponse({ error: "Unexpected response from detection API" }, 502, corsHeaders);
    }

    return jsonResponse({ status: "ok", aiScore }, 200, corsHeaders);
  } catch {
    return jsonResponse({ error: "Failed to contact detection API" }, 502, corsHeaders);
  }
}

export default {
  async fetch(request, env) {
    const corsHeaders = getCorsHeaders(request, env);

    if (request.method === "OPTIONS") {
      if (!isOriginAllowed(request, env)) {
        return new Response(null, { status: 403 });
      }
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    if (!isOriginAllowed(request, env)) {
      return jsonResponse({ error: "Origin not allowed" }, 403, corsHeaders);
    }

    const clientIp = request.headers.get("CF-Connecting-IP") || "unknown";
    if (isRateLimited(clientIp)) {
      return jsonResponse({ error: "Too many requests. Please wait a minute." }, 429, corsHeaders);
    }

    if (request.method !== "POST") {
      return jsonResponse({ error: "Method not allowed" }, 405, corsHeaders);
    }

    const pathname = new URL(request.url).pathname;
    if (pathname === "/check-link") {
      return handleCheckLink(request, env, corsHeaders);
    }
    if (pathname === "/check-image") {
      return handleCheckImage(request, env, corsHeaders);
    }

    return jsonResponse({ error: "Not found" }, 404, corsHeaders);
  }
};
