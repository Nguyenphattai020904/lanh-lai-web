// Năm bệnh của máy lạnh. Nguồn của từng lời khuyên ghi trong README.md.
// Luật khi sửa: việc nào đụng tay vô máy (hinh: nap, nong) phải đứng SAU bước gạt cầu dao (hinh: cb).
// Không chỉ khách tháo ốc, mở hộp điện, đụng ống đồng hay gas. kiem/thu.mjs có canh luật này.
import { GIA } from "./gia.mjs";

export const BENH = [
  {
    id: "lanh",
    nut: "Không lạnh",
    ten: "Chạy hoài mà không lạnh",
    so: "32",
    hay: "Bụi bít lưới lọc",
    lyDo: [
      ["Lưới lọc và dàn lạnh đóng bụi, gió qua không nổi", "rua"],
      ["Cục nóng quay yếu hoặc đứng im vì hư tụ", "tu"],
      ["Xì gas. Gas không tự hao, thiếu là có chỗ xì, phải hàn rồi mới nạp", "gas"],
    ],
    thu: [
      ["remote", "Coi remote trước, chưa đụng tới máy. Để hình bông tuyết, 25 độ, quạt mạnh, đóng hết cửa."],
      ["cb", "Vẫn không lạnh thì tắt máy, gạt cầu dao của máy xuống."],
      ["nap", "Lật nắp trước, rút lưới lọc ra rửa nước, phơi trong mát cho khô hẳn. Chỉ lật nắp thôi, không tháo con ốc nào."],
      ["nong", "Ngó ra cục nóng, đồ chất hay áo quần phơi chặn gió thì dẹp. Phải leo hay với ra ngoài lan can thì để thợ."],
    ],
    binhThuong: "Vừa tắt mà bật lại liền thì máy nghỉ chừng ba phút mới chạy.",
    nguy: "Ống đồng hay dàn lạnh đóng tuyết trắng. Hoặc nghe mùi hắc lạ, lúc đó mở hết cửa cho thoáng.",
    tin: "máy lạnh nhà mình chạy mà không lạnh. Mình rửa lưới lọc rồi vẫn vậy.",
  },
  {
    id: "nuoc",
    nut: "Chảy nước",
    ten: "Nước rớt trong nhà",
    so: "25",
    hay: "Nghẹt ống nước xả",
    lyDo: [
      ["Ống nước xả nghẹt rêu, nghẹt bụi, nước dội ngược vô nhà", "ong"],
      ["Lưới lọc dơ làm dàn lạnh đóng tuyết, tuyết tan thì tràn máng", "rua"],
      ["Máy treo lệch, hoặc máng hứng bị nứt", "treo"],
    ],
    thu: [
      ["cb", "Tắt máy, tay khô, gạt cầu dao của máy xuống. Nước rớt gần ổ điện thì gạt luôn cầu dao tổng."],
      ["thau", "Dời đồ điện với nệm ra chỗ khác, lót thau hứng, lau khô sàn."],
      ["nap", "Lật nắp trước, rút lưới lọc ra rửa nước, phơi trong mát cho khô hẳn rồi gắn lại."],
      ["ong", "Ra ngoài coi đầu ống nước xả. Bị gập, bị đè hay chúi trong vũng nước thì sửa lại cho xuôi."],
    ],
    binhThuong: "Ngoài trời, ống ở cục nóng nhỏ vài giọt là hơi ẩm đọng lại.",
    nguy: "Rửa lưới rồi mà nước vẫn rớt trong nhà. Để cầu dao tắt luôn, đừng ráng chạy thêm một đêm.",
    tin: "máy lạnh nhà mình chảy nước trong phòng. Mình gạt cầu dao rồi, đang hứng thau.",
  },
  {
    id: "keu",
    nut: "Kêu to",
    ten: "Kêu to, rung cả vách",
    so: "25",
    hay: "Ốc lỏng, quạt dính bụi",
    lyDo: [
      ["Ốc lỏng hoặc đế cao su cục nóng chai, máy rung theo", "oc"],
      ["Lồng quạt dính bụi một bên nên quay lệch", "ruaKy"],
      ["Mô tơ quạt mòn, kêu hú hoặc ken két", "quat"],
    ],
    thu: [
      ["phim", "Nghe coi cục trong hay cục ngoài kêu, kêu rè, cạch cạch hay hú. Quay một đoạn phim để thợ nghe trước."],
      ["cb", "Tắt máy, gạt cầu dao xuống, chờ quạt đứng hẳn."],
      ["nap", "Lật nắp trước coi lưới lọc vô đúng khớp chưa, rồi ấn hai bên và chính giữa nắp cho khít. Nắp hở là kêu rè."],
      ["nong", "Lá, dây hay cây chổi dựa vô cục nóng thì lấy ra, chỗ nào khỏi leo mới làm. Không thò tay hay que vô lưới quạt."],
    ],
    binhThuong: "Tắt máy rồi mà quạt cục nóng còn quay chừng một phút.",
    nguy: "Đang êm tự nhiên kêu lớn, rung mạnh, hoặc kêu mà có mùi khét.",
    tin: "máy lạnh nhà mình kêu to. Mình có quay phim, gửi bạn nghe thử.",
  },
  {
    id: "hoi",
    nut: "Có mùi hôi",
    ten: "Bật lên là nghe hôi",
    so: "25",
    hay: "Dàn lạnh ẩm, lên mốc",
    lyDo: [
      ["Dàn lạnh, lồng quạt ẩm lâu ngày nên lên mốc", "ruaKy"],
      ["Ống nước xả cắm chung đường cống, mùi cống đi ngược vô phòng", "tach"],
      ["Gián, thằn lằn chết trong máy", "rua"],
    ],
    thu: [
      ["quat", "Bữa nào trời khô, mở cửa sổ, để remote hình cánh quạt cho máy thổi vài tiếng. Trong máy khô thì mùi mốc bớt."],
      ["cb", "Tắt máy, gạt cầu dao của máy xuống."],
      ["nap", "Lật nắp trước, rút lưới lọc ra rửa nước, phơi trong mát. Khô hẳn mới gắn, gắn lúc còn ướt là mốc lại."],
      ["ngui", "Bật lại rồi ngửi coi mùi mốc hay mùi cống. Nói trước để thợ đem đúng đồ nghề."],
    ],
    binhThuong: "Phòng vừa nấu ăn, hút thuốc thì máy hút mùi đó rồi phả lại.",
    nguy: "Mùi khét. Còn mùi hắc lạ, nghi xì gas, thì tắt máy, mở hết cửa cho thoáng.",
    tin: "máy lạnh nhà mình bật lên là hôi. Mình rửa lưới lọc rồi vẫn còn mùi.",
  },
  {
    id: "nguon",
    nut: "Không lên nguồn",
    ten: "Bấm remote mà máy im ru",
    so: "--",
    hay: "Hết pin, cầu dao rớt",
    lyDo: [
      ["Remote hết pin, hoặc cầu dao rớt mà không ai để ý", null],
      ["Cầu dao cũ, dây nguồn lỏng", "cauDao"],
      ["Board bị ẩm, hoặc gián, thằn lằn chui vô làm chạm điện", "board"],
    ],
    thu: [
      ["pin", "Bật thử đèn coi nhà có cúp điện không. Có điện thì thay pin remote, coi đúng đầu cộng trừ."],
      ["khet", "Nhìn và ngửi chỗ cầu dao, dây nguồn. Cháy sém, nóng hay có mùi khét thì dừng ở đây, gọi thợ."],
      ["cbLen", "Cầu dao đang rớt thì tay khô, gạt xuống hết cỡ rồi gạt lên. Một lần thôi."],
      ["cb", "Nhảy nữa, hoặc máy vẫn im, thì gạt xuống rồi để yên đó cho thợ coi."],
    ],
    binhThuong: "Cúp điện mới có lại, nhiều máy chờ chừng ba phút rồi tự chạy.",
    nguy: "Cầu dao gạt lên là nhảy, dây nguồn nóng, hoặc có mùi khét. Đừng gạt lên lần thứ hai.",
    tin: "máy lạnh nhà mình bấm remote không lên. Mình thay pin remote rồi, máy vẫn im.",
  },
];

/** Khoảng giá gom từ các lý do. Lý do không có giá là khách tự làm được, tính 0đ. */
export const giaBenh = (b) => {
  const g = b.lyDo.map(([, k]) => (k ? GIA[k] : { tu: 0, toi: 0 }));
  return { tu: Math.min(...g.map((x) => x.tu)), toi: Math.max(...g.map((x) => x.toi)) };
};
