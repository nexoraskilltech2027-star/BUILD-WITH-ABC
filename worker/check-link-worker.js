/**
 * Leak Aftermath — Cloudflare Worker for Google Safe Browsing API v4
 *
 * Deploy this file to Cloudflare Workers (Free Plan).
 * Add your Google Safe Browsing API key in Cloudflare Dashboard:
 *   Worker -> Settings -> Variables and Secrets -> Add "SAFE_BROWSING_API_KEY" (Secret)
 *
 * This worker NEVER opens, fetches, logs, or stores the submitted URL.
 */

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type"
};

export default {
  async fetch(request, env) {
    // Handle browser CORS preflight
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }

    if (request.method !== "POST") {
      return jsonResponse({ error: "Method not allowed" }, 405);
    }

    if (!env.SAFE_BROWSING_API_KEY) {
      return jsonResponse({ error: "Serverless API key is not configured" }, 500);
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return jsonResponse({ error: "Invalid JSON body" }, 400);
    }

    const rawUrl = typeof body.url === "string" ? body.url.trim() : "";
    let parsed;
    try {
      parsed = new URL(rawUrl);
    } catch {
      return jsonResponse({ error: "Invalid URL" }, 400);
    }

    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return jsonResponse({ error: "Only http and https URLs are supported" }, 400);
    }

    const safeBrowsingEndpoint =
      `https://safebrowsing.googleapis.com/v4/threatMatches:find?key=${encodeURIComponent(env.SAFE_BROWSING_API_KEY)}`;

    const payload = {
      client: {
        clientId: "leak-aftermath",
        clientVersion: "1.0.0"
      },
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
      const apiRes = await fetch(safeBrowsingEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!apiRes.ok) {
        return jsonResponse({ error: "Safe Browsing API request failed" }, 502);
      }

      const data = await apiRes.json();
      const matches = Array.isArray(data.matches) ? data.matches : [];

      if (matches.length > 0) {
        return jsonResponse({
          status: "dangerous",
          threatTypes: matches.map((m) => m.threatType)
        });
      }

      return jsonResponse({ status: "no_match", threatTypes: [] });
    } catch {
      return jsonResponse({ error: "Failed to contact Safe Browsing API" }, 502);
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
