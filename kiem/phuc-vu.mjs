// Phục vụ dist như Cloudflare: đọc _headers (CSP thật), nén gzip, đếm số byte đã gửi.
import fs from "node:fs";
import http from "node:http";
import path from "node:path";
import { createRequire } from "node:module";
import { gzipSync } from "node:zlib";

export const { chromium } = createRequire("D:/TAI/de-web/mau-3d/package.json")("playwright-core");
const root = path.resolve(import.meta.dirname, "../dist");
const KIEU = { ".html": "text/html; charset=utf-8", ".css": "text/css", ".svg": "image/svg+xml", ".woff2": "font/woff2", ".jpg": "image/jpeg", ".txt": "text/plain" };

/** suaCss: đổi CSS trước khi gửi, để giả máy cũ. */
export const phucVu = async ({ suaCss = (s) => s } = {}) => {
  const dau = Object.fromEntries(
    fs.readFileSync(root + "/_headers", "utf8").split(/\r?\n/).filter((l) => /^\s+[\w-]+:/.test(l)).map((l) => [l.slice(0, l.indexOf(":")).trim(), l.slice(l.indexOf(":") + 1).trim()]),
  );
  const may = http.createServer((q, s) => {
    let f = path.join(root, decodeURIComponent(q.url.split("?")[0]));
    if (q.url.split("?")[0].endsWith("/")) f = path.join(f, "index.html");
    const co = f.startsWith(root) && fs.existsSync(f) && fs.statSync(f).isFile();
    if (!co) f = root + "/404.html";
    const kieu = KIEU[path.extname(f)] ?? "application/octet-stream";
    let than = fs.readFileSync(f);
    if (kieu === "text/css") than = Buffer.from(suaCss(than.toString()));
    const nen = /html|css|svg|plain/.test(kieu);
    if (nen) than = gzipSync(than);
    may.guiDi.push([path.basename(f), than.length]);
    s.writeHead(co ? 200 : 404, { ...dau, "Content-Type": kieu, "Content-Length": than.length, ...(nen ? { "Content-Encoding": "gzip" } : {}) }).end(than);
  });
  may.guiDi = [];
  await new Promise((r) => may.listen(0, r));
  may.goc = `http://localhost:${may.address().port}`;
  return may;
};
