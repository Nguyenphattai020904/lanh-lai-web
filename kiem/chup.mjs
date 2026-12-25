// Chụp để xem bằng mắt, hình ra kiem/hinh/. Ba trang Chrome một lượt.
//   node kiem/chup.mjs 390x800:lanh,nuoc 1440x900:nguon:full     rộng x cao : bệnh : full là cả trang
import fs from "node:fs";
import { chromium, phucVu } from "./phuc-vu.mjs";

const ra = import.meta.dirname + "/hinh/";
fs.mkdirSync(ra, { recursive: true });
const viec = process.argv.slice(2).flatMap((x) => {
  const [co, benh = "lanh", full] = x.split(":");
  return benh.split(",").map((b) => ({ rong: +co.split("x")[0], cao: +co.split("x")[1], benh: b, full: !!full }));
});
const may = await phucVu();
const b = await chromium.launch({ channel: "chrome" });
await Promise.all(
  Array.from({ length: 3 }, async () => {
    for (let v; (v = viec.shift()); ) {
      const p = await b.newPage({ viewport: { width: v.rong, height: v.cao }, reducedMotion: "reduce" });
      await p.goto(may.goc + "/");
      await p.locator("#b-" + v.benh).check();
      await p.evaluate(() => (scrollTo(0, 0), document.fonts.ready));
      await p.screenshot({ path: `${ra}${v.benh}-${v.rong}${v.full ? "-ca-trang" : ""}.png`, fullPage: v.full });
      await p.close();
    }
  }),
);
await b.close();
may.close();
