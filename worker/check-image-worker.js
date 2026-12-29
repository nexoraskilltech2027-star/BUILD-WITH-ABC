/**
 * Leak Aftermath — Cloudflare Worker for Sightengine AI-Generated Image Detection
 *
 * Deploy this file to Cloudflare Workers (Free Plan).
 * Add your Sightengine API credentials in Cloudflare Dashboard:
 *   Worker -> Settings -> Variables and Secrets -> Add:
 *     - SIGHTENGINE_API_USER (Secret)
 *     - SIGHTENGINE_API_SECRET (Secret)
 *
 * This worker NEVER stores or logs the uploaded image.
 */

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type"
};

const MAX_BYTES = 5 * 1024 * 1024; // 5 MB

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    if (request.method !== "POST") {
      return jsonResponse({ error: "Method not allowed" }, 405);
    }

    if (!env.SIGHTENGINE_API_USER || !env.SIGHTENGINE_API_SECRET) {
      return jsonResponse({ error: "Sightengine API credentials are not configured" }, 500);
    }

    let incomingForm;
    try {
      incomingForm = await request.formData();
    } catch {
      return jsonResponse({ error: "Expected multipart form data" }, 400);
    }

    const file = incomingForm.get("image");
    if (!file || typeof file === "string") {
      return jsonResponse({ error: "Missing image file" }, 400);
    }

    if (file.type !== "image/jpeg" && file.type !== "image/png") {
      return jsonResponse({ error: "Only JPG and PNG images are allowed" }, 400);
    }

    if (file.size > MAX_BYTES) {
      return jsonResponse({ error: "Image exceeds 5 MB limit" }, 400);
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
        return jsonResponse({ error: "Sightengine API request failed" }, 502);
      }

      const data = await apiRes.json();
      const aiScore = data && data.type && typeof data.type.ai_generated === "number"
        ? data.type.ai_generated
        : null;

      if (aiScore === null) {
        return jsonResponse({ error: "Unexpected response from detection API" }, 502);
      }

      return jsonResponse({ status: "ok", aiScore });
    } catch {
      return jsonResponse({ error: "Failed to contact detection API" }, 502);
    }
  }
};

function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
      ...CORS_HEADERS
    }
  });
}
