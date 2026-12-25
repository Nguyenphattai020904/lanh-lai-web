// Bài thử riêng của Lạnh Lại. Chạy sau khi build: node kiem/thu.mjs
// Các phần không dính nhau nên chạy cùng lúc, ba trang Chrome một lượt. Chỉ chạy một phần: node kiem/thu.mjs lcd
import fs from "node:fs";
import { BENH, giaBenh } from "../src/benh.mjs";
import { GIA, nghin } from "../src/gia.mjs";
import { THO } from "../src/tho.mjs";
import { chromium, phucVu } from "./phuc-vu.mjs";

let dat = 0;
const hong = [];
const xet = (dung, ten, them = "") => (dung ? dat++ : hong.push(`${ten}  ${typeof them === "string" ? them : JSON.stringify(them)}`.slice(0, 500)));
const may = await phucVu();
const b = await chromium.launch({ channel: "chrome" });
const mo = async (w, h, o = {}) => {
  const c = await b.newContext({ viewport: { width: w, height: h }, locale: "vi-VN", ...o });
  const p = await c.newPage();
  p.setDefaultTimeout(8000);
  p.loi = [];
  p.on("console", (m) => ["error", "warning"].includes(m.type()) && p.loi.push(m.text()));
  p.on("pageerror", (e) => p.loi.push(e.message));
  await p.goto((o.goc ?? may.goc) + "/");
  await p.evaluate(() => document.fonts.ready);
  return p;
};
const tien = ({ tu, toi }) => (tu === toi ? `${nghin(toi)}đ` : `${nghin(tu)} tới ${nghin(toi)}đ`);
const gon = (s) => s.replace(/\s+/g, " ").trim();
/** Mọi thứ đang hiện phải đúng một bệnh: tựa, màn LCD, lý do, giá, bước thử, hình máy, bảng giá, câu cuối trang, tin Zalo. */
const soi = async (p, benh, cach) => {
  const r = await p.evaluate(() => {
    const hien = (s) => [...document.querySelectorAll(s)].filter((e) => e.checkVisibility()).map((e) => e.innerText ?? e.textContent);
    return {
      chon: [...document.querySelectorAll("input:checked")].map((e) => e.value),
      bai: [...document.querySelectorAll(".benh")].filter((e) => e.checkVisibility()).map((e) => e.dataset.benh),
      tua: hien(".benh h2"), lcd: hien(".lcd [role=status] .chi"), lyDo: hien(".benh .ly-do li"), buoc: hien(".benh .thu li"),
      nguy: hien(".benh .nguy"), cuoi: hien(".cuoi .chi"),
      canh: [...document.querySelectorAll(".tuong .cot > .chi")].filter((e) => getComputedStyle(e).display !== "none").map((e) => e.className),
      bang: [...document.querySelectorAll(".bang li")].filter((e) => getComputedStyle(e).backgroundColor !== "rgba(0, 0, 0, 0)").map((e) => e.querySelector(".viec").textContent),
      tin: [...document.querySelectorAll(".tin .chi")].filter((e) => getComputedStyle(e).display !== "none").map((e) => e.textContent),
      tuong: getComputedStyle(document.documentElement).getPropertyValue("--tuong"),
    };
  });
  const ten = `${cach}, bệnh ${benh.id}`;
  xet(r.chon.join() === benh.id && r.bai.join() === benh.id, `${ten}: hiện đúng một bài`, r.bai);
  xet(r.tua.length === 1 && r.tua[0].toLowerCase() === benh.ten.toLowerCase(), `${ten}: đúng tựa`, r.tua);
  xet(r.lcd.length === 1 && gon(r.lcd[0]).includes(benh.hay) && gon(r.lcd[0]).includes(benh.id === "nguon" ? `0 tới ${nghin(giaBenh(benh).toi)}đ` : tien(giaBenh(benh))), `${ten}: màn LCD đúng lý do và giá`, r.lcd);
  xet(r.lyDo.length === 3 && benh.lyDo.every(([vi, k], i) => gon(r.lyDo[i]).includes(vi) && gon(r.lyDo[i]).includes(k ? tien(GIA[k]) : "0đ")), `${ten}: đủ ba lý do, đúng giá từng việc`, r.lyDo);
  xet(r.buoc.length === benh.thu.length && benh.thu.every(([, t], i) => gon(r.buoc[i]).includes(t)), `${ten}: đủ các bước tự thử`, r.buoc);
  xet(r.nguy.length === 1 && r.nguy[0].includes(benh.nguy), `${ten}: có lời dặn lúc nào phải gọi liền`, r.nguy);
  xet(r.canh.length === 1 && r.canh[0].includes(`chi-${benh.id}`), `${ten}: đúng món đồ dưới máy`, r.canh);
  xet(r.bang.sort().join() === benh.lyDo.filter(([, k]) => k).map(([, k]) => GIA[k].ten).sort().join(), `${ten}: bảng giá tô đúng dòng`, r.bang);
  xet(r.cuoi.length === 1 && r.cuoi[0].includes(benh.nut.toLowerCase()), `${ten}: cuối trang nhắc đúng bệnh`, r.cuoi);
  xet(r.tin.length === 1 && gon(r.tin[0]).includes(benh.tin), `${ten}: tin Zalo đúng bệnh`, r.tin);
  return r.tuong;
};

const viec = [];
const phan = (ten, chay) => viec.push([ten, chay]);

// 1. Lời khuyên an toàn, soi ngay trên dữ liệu
phan("an-toan", async () => {
for (const x of BENH) {
  const viec = x.thu.map(([h]) => h);
  const cb = viec.indexOf("cb");
  xet(cb >= 0, `${x.id}: có bước gạt cầu dao`);
  for (const h of ["nap", "nong"]) xet(viec.indexOf(h) === -1 || viec.indexOf(h) > cb, `${x.id}: đụng tay vô máy (${h}) sau khi gạt cầu dao`, viec);
  const chu = x.thu.map(([, t]) => t).join(" ").replace(/không tháo con ốc nào|Không thò tay hay que vô lưới quạt/g, "");
  xet(!/tháo|mở hộp|mở máy|nạp gas|châm gas|bút thử điện|cầu chì|đấu dây|nối dây|thò tay/i.test(chu), `${x.id}: không xúi khách tháo máy, đụng gas, đụng dây điện`, chu);
}
xet(/khét/.test(BENH.find((x) => x.id === "nguon").thu[1][1]) && BENH.find((x) => x.id === "nguon").thu[2][0] === "cbLen", "nguon: coi mùi khét rồi mới gạt cầu dao lên");
xet(/Một lần thôi/.test(BENH.find((x) => x.id === "nguon").thu[2][1]), "nguon: chỉ gạt lên một lần");

});

// 2. Chọn bằng chuột, ngón tay, bàn phím
phan("chuot", async () => {
const pChuot = await mo(1440, 900);
const mau = [];
for (const x of [...BENH].reverse()) {
  await pChuot.locator(`#b-${x.id}`).hover();
  const h = await pChuot.locator(`#b-${x.id}`).boundingBox();
  await pChuot.mouse.click(h.x + h.width / 2, h.y + h.height / 2);
  mau.push(await soi(pChuot, x, "chuột"));
}
xet(new Set(mau).size === 5, "mỗi bệnh một màu tường", mau);
xet(!pChuot.loi.length, "chuột: console sạch", pChuot.loi);
// Tương phản chữ trên năm màu tường
const sang = (h) => { const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const ti = (a, c) => { const [x, y] = [sang(a), sang(c)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
mau.reverse().forEach((m, i) => { const t = ti(m.trim(), BENH[i].id === "nguon" ? "#ffffff" : "#1b252a"); xet(t >= 7, `chữ trên tường ${BENH[i].id} đủ rõ`, t.toFixed(1)); });
await pChuot.context().close();
});

phan("ngon-tay", async () => {
const pTay = await mo(390, 800, { hasTouch: true, isMobile: true });
for (const x of BENH) {
  const h = await pTay.locator(`#b-${x.id}`).boundingBox();
  xet(h.height >= 44 && h.width >= 44, `ngón tay: phím ${x.id} đủ to`, h);
  await pTay.touchscreen.tap(h.x + 12, h.y + h.height / 2);
  await soi(pTay, x, "ngón tay");
  xet((await pTay.evaluate(() => scrollY)) === 0, `ngón tay: chọn ${x.id} không làm trang nhảy`);
}

// 3. Nút gọi, tin Zalo
xet((await pTay.locator(`a[href="tel:${THO.so}"]`).count()) >= 4, "có link gọi đúng số");
await pTay.locator("#b-nuoc").tap();
await pTay.locator(".thanh .nut-zalo").tap();
xet(await pTay.locator("#tin-zalo").isVisible(), "bấm Zalo hiện tin mẫu");
xet(/chảy nước/.test(await pTay.locator("#tin-zalo").innerText()) && /không gửi đi đâu/.test(await pTay.locator("#tin-zalo").innerText()), "tin mẫu đúng bệnh, nói rõ là bản mẫu");
await pTay.locator("#tin-zalo button").tap();
xet(!(await pTay.locator("#tin-zalo").isVisible()), "bấm Đóng thì tin đóng lại");
await pTay.locator(".lcd a").tap();
await pTay.waitForTimeout(900);
xet(await pTay.evaluate(() => { const y = document.querySelector("#tra-loi").getBoundingClientRect().top; return y >= -2 && y < 200; }), "bấm Tự thử thì xuống đúng phần tự thử");
await pTay.context().close();
});

phan("ban-phim", async () => {
const pPhim = await mo(1440, 900);
await pPhim.locator("#b-lanh").focus();
for (const x of [...BENH.slice(1), BENH[0]]) {
  await pPhim.keyboard.press("ArrowDown");
  await soi(pPhim, x, "bàn phím");
  xet(await pPhim.evaluate(() => { const l = document.activeElement.nextElementSibling; return document.activeElement.type === "radio" && getComputedStyle(l).outlineStyle === "solid"; }), `bàn phím: phím ${x.id} có viền sáng`);
}
await pPhim.keyboard.press("Enter");
xet(!pPhim.loi.length && new URL(pPhim.url()).search === "", "bàn phím: bấm Enter trên phím không gửi form", pPhim.loi);

await pPhim.locator(".to-goi .nut-zalo").focus();
await pPhim.keyboard.press("Enter");
xet(await pPhim.locator("#tin-zalo").isVisible(), "bàn phím mở được tin mẫu");
await pPhim.keyboard.press("Escape");
xet(!(await pPhim.locator("#tin-zalo").isVisible()), "Esc đóng tin mẫu");
await pPhim.context().close();
});

// 4. Thanh gọi không che chữ, ở nhiều cỡ điện thoại, đứng và nằm ngang
for (const [w, h] of [[320, 568], [344, 882], [360, 640], [360, 800], [375, 667], [390, 844], [412, 915], [430, 932], [568, 320], [844, 390]])
  phan(`thanh-goi-${w}x${h}`, async () => {
  const p = await mo(w, h, { hasTouch: true, isMobile: true });
  const co = `${w}x${h}`;
  const dau = await p.evaluate(() => {
    const t = document.querySelector(".thanh"), r = t.getBoundingClientRect(), g = t.querySelector("a"), gr = g.getBoundingClientRect();
    return { hien: t.checkVisibility(), dinh: getComputedStyle(t).position, day: Math.round(r.bottom), cao: r.height, goi: gr.height, dong: g.getClientRects().length && Math.round((gr.height - 18) / 21.6), tran: g.scrollWidth > g.clientWidth };
  });
  const thap = h <= 416;
  xet(thap ? dau.dinh === "static" : dau.dinh === "sticky" && dau.day === h && dau.cao <= h * 0.14, `${co}: thanh gọi nằm sát đáy, thấp gọn`, dau);
  xet(!dau.tran && dau.goi < 60, `${co}: số điện thoại một dòng, không bị cắt`, dau);
  const lan = await p.evaluate(async () => {
    document.documentElement.style.scrollBehavior = "auto";
    scrollTo(0, document.documentElement.scrollHeight);
    await new Promise((r) => setTimeout(r, 80));
    const t = document.querySelector(".thanh").getBoundingClientRect(), c = document.querySelector(".chan").getBoundingClientRect();
    return { chan: Math.round(c.bottom), thanh: Math.round(t.top) };
  });
  xet(lan.chan <= lan.thanh + 1, `${co}: cuối trang không bị thanh gọi đè`, lan);
  // Đi hết các link, nút bằng Tab: cái đang chọn không được nằm dưới thanh gọi
  if (!thap) {
    await p.evaluate(() => scrollTo(0, 0));
    const che = [];
    for (let i = 0; i < 24; i++) {
      await p.keyboard.press("Tab");
      const x = await p.evaluate(() => {
        const e = document.activeElement, t = document.querySelector(".thanh");
        if (e === document.body || t.contains(e)) return null;
        const r = e.getBoundingClientRect();
        return r.bottom > t.getBoundingClientRect().top + 1 && r.top < innerHeight ? e.outerHTML.slice(0, 60) : null;
      });
      if (x) che.push(x);
    }
    xet(!che.length, `${co}: đi bằng Tab không có gì nằm khuất dưới thanh gọi`, che);
  }
  // Chữ trong màn LCD không đè nhau, ở cả năm bệnh
  for (const x of BENH) {
    await p.locator(`#b-${x.id}`).tap();
    const de = await p.evaluate(() => {
      const chu = (e) => {
        const ra = [], di = document.createTreeWalker(e, NodeFilter.SHOW_TEXT), r = document.createRange();
        while (di.nextNode()) if (di.currentNode.data.trim()) r.selectNodeContents(di.currentNode), ra.push(...r.getClientRects());
        return ra;
      };
      const l = [...document.querySelectorAll(".lcd [role=status] .chi")].find((e) => e.checkVisibility()), link = chu(document.querySelector(".lcd a"));
      const khac = [...chu(l), l.querySelector(".so").getBoundingClientRect()];
      return khac.some((r) => link.some((k) => r.right > k.left && r.left < k.right && r.bottom > k.top + 3 && r.top < k.bottom - 3));
    });
    xet(!de, `${co}: màn LCD không đè chữ, bệnh ${x.id}`);
  }
  if (w === 390 || w === 412 || w === 430) {
    await p.evaluate(() => scrollTo(0, 0));
    const y = await p.evaluate(() => Math.max(...[...document.querySelectorAll(".o label")].map((e) => e.getBoundingClientRect().bottom)) - document.querySelector(".thanh").getBoundingClientRect().top);
    xet(y <= 0, `${co}: đủ năm phím trong màn đầu, phía trên thanh gọi`, String(y));
  }
  await p.context().close();
});

// Món đồ dưới máy không đè lên tựa và câu giới thiệu
for (const [w, h] of [[320, 568], [360, 640], [390, 844], [600, 900], [768, 1024], [960, 720], [1024, 768], [1180, 820], [1280, 720], [1440, 900], [1920, 1000]])
  phan(`mon-do-${w}`, async () => {
    const p = await mo(w, h, { reducedMotion: "reduce" });
    for (const x of BENH) {
      await p.locator(`#b-${x.id}`).check();
      const de = await p.evaluate(() => {
        const chu = [], di = document.createTreeWalker(document.querySelector(".loi"), NodeFilter.SHOW_TEXT), r = document.createRange();
        while (di.nextNode()) if (di.currentNode.data.trim()) r.selectNodeContents(di.currentNode), chu.push(...r.getClientRects());
        const c = [...document.querySelectorAll(".cot > .chi")].find((e) => getComputedStyle(e).display !== "none");
        const do_ = [...c.querySelectorAll("svg, .giot b, .day")].concat(c.matches(".cot-keu") ? [...c.children] : []).map((e) => e.getBoundingClientRect());
        // Tựa to có khung dòng cao hơn nét chữ, bớt 12% trên dưới
        const cham = do_.filter((k) => chu.some((t) => k.right > t.left + 1 && k.left < t.right - 1 && k.bottom > t.top + t.height * 0.12 && k.top < t.bottom - t.height * 0.12));
        const remote = document.querySelector(".remote").getBoundingClientRect(), day = document.querySelector(".tuong").getBoundingClientRect();
        const day_ = c.querySelector(".day")?.getBoundingClientRect(), hop = c.querySelector("svg")?.getBoundingClientRect(), may = document.querySelector(".tuong .may-than").getBoundingClientRect();
        const noi = !day_ || (day_.bottom >= hop.top && day_.top <= may.bottom);
        return { noi, cham: cham.length, co: do_.length, traiRemote: innerWidth < 960 || do_.every((k) => k.right <= remote.left), trongTuong: do_.every((k) => k.bottom <= day.bottom + 1 && k.right <= innerWidth) };
      });
      xet(de.co > 0 && de.noi && !de.cham && de.traiRemote && de.trongTuong, `${w}: món đồ bệnh ${x.id} không đè chữ`, de);
    }
    await p.context().close();
  });

// 5. Không JavaScript, dưới 100 KB, không gọi ra ngoài
phan("nang", async () => {
const html = fs.readFileSync(import.meta.dirname + "/../dist/index.html", "utf8");
xet(!/<script|javascript:|\son\w+=/i.test(html), "không một dòng JavaScript trong trang");
xet(!fs.readdirSync(import.meta.dirname + "/../dist", { recursive: true }).some((f) => /\.m?js$/.test(f)), "không có file JavaScript nào trong dist");
xet(!/ style=/.test(html), "không có style viết thẳng trong HTML");
for (const [w, h] of [[390, 844], [1440, 900]]) {
  const rieng = await phucVu();
  const ngoai = [];
  const c = await b.newContext({ viewport: { width: w, height: h } });
  const q = await c.newPage();
  q.on("request", (r) => r.url().startsWith(rieng.goc) || ngoai.push(r.url()));
  await q.goto(rieng.goc + "/");
  await q.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 400) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 30)); } });
  await q.waitForTimeout(300);
  const tong = rieng.guiDi.reduce((t, [, n]) => t + n, 0);
  xet(tong < 100 * 1024, `${w}: cả trang dưới 100 KB`, `${(tong / 1024).toFixed(1)} KB`);
  console.log(`${w}: ${(tong / 1024).toFixed(1)} KB, gồm ${rieng.guiDi.map(([t, n]) => `${t.replace(/\.[\w-]{8}\./, ".")} ${(n / 1024).toFixed(1)}`).join(", ")}`);
  xet(!ngoai.length, `${w}: không gọi ra ngoài`, ngoai);
  await c.close();
  rieng.close();
}

});

// 6. Hoạt cảnh ngắn rồi dừng; máy đặt giảm chuyển động thì không có hoạt cảnh nào
for (const [giam, ten] of [["no-preference", "thường"], ["reduce", "giảm chuyển động"]])
  phan(`hoat-canh-${giam}`, async () => {
  const p = await mo(1440, 900, { reducedMotion: giam });
  for (const x of BENH) {
    await p.locator(`#b-${x.id}`).click();
    const a = await p.evaluate(() => document.getAnimations().map((k) => k.effect.getComputedTiming()).map((t) => t.endTime));
    if (giam === "reduce") xet(!a.length, `${ten}: chọn ${x.id} thì hình đứng yên`, String(a.length));
    else xet(a.length > 0 && Math.max(...a) <= 5000, `${ten}: hoạt cảnh ${x.id} dưới 5 giây`, a.map(Math.round).join());
  }
  await p.context().close();
});

// 7. Máy cũ không hiểu :has() và popover: vẫn đọc đủ năm bệnh
phan("may-cu", async () => {
const mayCu = await phucVu({ suaCss: (s) => s.replaceAll(":has(", ":co-khong-hieu(").replaceAll(":popover-open", ":khong-hieu") });
const pCu = await mo(390, 800, { goc: mayCu.goc });
const cu = await pCu.evaluate(() => ({ bai: [...document.querySelectorAll(".benh")].filter((e) => e.checkVisibility()).length, rong: document.documentElement.scrollWidth, lcd: document.querySelector(".lcd").innerText, phim: document.querySelector("fieldset").checkVisibility() }));
xet(cu.bai === 5 && cu.rong <= 390, "máy cũ: bày cả năm bệnh, không tràn", cu);
xet(!cu.lcd.includes("Hay gặp") && !cu.phim, "máy cũ: giấu phím và câu trả lời của một bệnh", cu);
mayCu.close();
});

const loc = process.argv[2] ?? "";
const cho = viec.filter(([ten]) => ten.includes(loc));
await Promise.all(
  Array.from({ length: 3 }, async () => {
    for (let v; (v = cho.shift()); ) await v[1]().catch((e) => hong.push(`ĐỨT GIỮA CHỪNG ${v[0]}: ${e.message.slice(0, 300)}`));
  }),
);

await b.close();
may.close();
for (const h of hong) console.log("HỎNG  " + h);
console.log(`${dat} đạt, ${hong.length} hỏng`);
process.exitCode = hong.length ? 1 : 0;
