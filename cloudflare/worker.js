// Deployed as Worker "flow-bolivia" → https://flow-bolivia.marvinmcv.workers.dev
// Serves the site from a pinned commit of this public repo, cached at Cloudflare's edge.
// To ship a new version: push, then set ORIGIN to the new commit SHA and redeploy.
const ORIGIN = "https://raw.githubusercontent.com/marvinmcv-svg/Flow/c22729f97a50eb222aba19daaf6540a2545bc6eb";
const TYPES = { html: "text/html; charset=utf-8", css: "text/css; charset=utf-8", js: "text/javascript; charset=utf-8",
  svg: "image/svg+xml", webp: "image/webp", png: "image/png", jpg: "image/jpeg", woff2: "font/woff2", mp4: "video/mp4",
  md: "text/plain; charset=utf-8", txt: "text/plain; charset=utf-8", ico: "image/x-icon" };
const BLOCK = /^\/(\.git|\.github)(\/|$)/;
export default {
  async fetch(request) {
    if (request.method !== "GET" && request.method !== "HEAD") return new Response("Method not allowed", { status: 405 });
    const url = new URL(request.url);
    let path = decodeURIComponent(url.pathname);
    if (path.includes("..") || BLOCK.test(path)) return new Response("Not found", { status: 404 });
    if (path.endsWith("/")) path += "index.html";
    const ext = (path.split(".").pop() || "").toLowerCase();
    if (!TYPES[ext]) path = "/index.html";
    const headers = {};
    const range = request.headers.get("Range"); if (range) headers.Range = range;
    const upstream = await fetch(ORIGIN + path, { headers, cf: { cacheEverything: true, cacheTtl: 31536000 } });
    if (upstream.status === 404) return new Response("Not found", { status: 404, headers: { "content-type": "text/plain" } });
    const type = TYPES[path.split(".").pop().toLowerCase()];
    const h = new Headers();
    h.set("content-type", type);
    for (const k of ["content-length", "content-range", "accept-ranges", "etag"]) { const v = upstream.headers.get(k); if (v) h.set(k, v); }
    h.set("cache-control", type.startsWith("text/html") ? "public, max-age=300" : "public, max-age=604800");
    h.set("x-content-type-options", "nosniff");
    h.set("referrer-policy", "strict-origin-when-cross-origin");
    h.set("permissions-policy", "camera=(), microphone=(), geolocation=()");
    return new Response(request.method === "HEAD" ? null : upstream.body, { status: upstream.status, headers: h });
  }
};
