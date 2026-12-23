// Zero-dependency static server for layouts.io (Brotli/Gzip + immutable font/image caching + no-cache HTML/CSS/JS + branded 404)
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 8090);
const HOST = process.env.HOST || "127.0.0.1";

const MIME = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8", ".mjs": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8", ".svg": "image/svg+xml",
  ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp",
  ".ttf": "font/ttf", ".xml": "application/xml; charset=utf-8",
  ".txt": "text/plain; charset=utf-8", ".webmanifest": "application/manifest+json; charset=utf-8"
};
const COMPRESS = new Set([".html", ".css", ".js", ".json", ".svg", ".xml", ".txt", ".webmanifest"]);

function send(req, res, status, filePath, ext) {
  const raw = fs.readFileSync(filePath);
  const headers = {
    "Content-Type": MIME[ext] || "application/octet-stream",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "X-Frame-Options": "SAMEORIGIN",
    "Cache-Control": [".html", ".css", ".js"].includes(ext) ? "no-cache" : "public, max-age=31536000, immutable"
  };
  const ae = String(req.headers["accept-encoding"] || "");
  if (COMPRESS.has(ext) && raw.length > 512) {
    if (ae.includes("br")) { headers["Content-Encoding"] = "br"; res.writeHead(status, headers); return res.end(zlib.brotliCompressSync(raw)); }
    if (ae.includes("gzip")) { headers["Content-Encoding"] = "gzip"; res.writeHead(status, headers); return res.end(zlib.gzipSync(raw)); }
  }
  res.writeHead(status, headers);
  res.end(raw);
}

http.createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || "/").split("?")[0]);
  const full = path.normalize(path.join(ROOT, urlPath === "/" ? "/index.html" : urlPath));
  if (!full.startsWith(ROOT)) { res.writeHead(403); return res.end("Forbidden"); }
  if (fs.existsSync(full) && fs.statSync(full).isFile()) return send(req, res, 200, full, path.extname(full).toLowerCase());
  const nf = path.join(ROOT, "404.html");
  if (fs.existsSync(nf)) return send(req, res, 404, nf, ".html");
  res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
  res.end("Not found");
}).listen(PORT, HOST, () => console.log(`layouts.io live at http://${HOST}:${PORT}`));
