// Ảnh hiện ra khi gửi đường dẫn qua Zalo, Facebook: 1200 x 630, chụp thẳng từ trang đã build.
// Build, chạy node kiem/chia-se.mjs, rồi build lại.
import sharp from "sharp";
import { chromium, phucVu } from "./phuc-vu.mjs";

const may = await phucVu();
const b = await chromium.launch({ channel: "chrome" });
const p = await b.newPage({ viewport: { width: 1500, height: 788 }, deviceScaleFactor: 1.6, reducedMotion: "reduce", bypassCSP: true });
await p.goto(may.goc + "/");
await p.addStyleTag({ content: ".ban-mau, .dau nav { display: none } .tuong { min-height: 720px }" });
await p.evaluate(() => document.fonts.ready);
await sharp(await p.screenshot()).resize(1200, 630).jpeg({ quality: 86, mozjpeg: true }).toFile(import.meta.dirname + "/../public/chia-se.jpg");
await b.close();
may.close();
console.log("Đã dựng public/chia-se.jpg");
