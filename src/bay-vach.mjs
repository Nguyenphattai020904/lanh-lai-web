// Số bảy vạch như trên màn hình máy lạnh. Trả về nét sáng và nét tắt (để vẽ mờ phía sau).
const NET = { a: "M3 0h14", b: "M20 3v12", c: "M20 21v12", d: "M3 36h14", e: "M0 21v12", f: "M0 3v12", g: "M3 18h14" };
const SO = { 0: "abcdef", 1: "bc", 2: "abged", 3: "abgcd", 4: "fgbc", 5: "afgcd", 6: "afgedc", 7: "abc", 8: "abcdefg", 9: "abcdfg", "-": "g" };

export const bayVach = (chuoi) => {
  const ra = { sang: "", tat: "" };
  [...chuoi].forEach((kt, i) => {
    for (const [ten, d] of Object.entries(NET)) {
      const [, x, y, duoi] = d.match(/M(\d+) (\d+)(.*)/);
      ra[SO[kt].includes(ten) ? "sang" : "tat"] += `M${+x + i * 32} ${y}${duoi}`;
    }
  });
  return ra;
};
