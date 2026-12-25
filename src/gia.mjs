// Bảng giá, đơn vị nghìn đồng. Sửa ở đây thì giá từng bệnh, màn hình remote và bảng giá cùng đổi.
// Tất cả là giá giả định, đặt quanh các bảng giá tham khảo ghi trong README.md.
export const GIA = {
  rua: { ten: "Rửa máy, cả cục trong lẫn cục ngoài", tu: 200, toi: 200 },
  ruaKy: { ten: "Tháo lồng quạt, máng nước ra rửa kỹ", tu: 350, toi: 350 },
  ong: { ten: "Thông ống nước xả, súc máng", tu: 150, toi: 250 },
  tach: { ten: "Tách ống nước xả khỏi đường cống", tu: 150, toi: 300 },
  oc: { ten: "Siết ốc, thay đế cao su cục nóng", tu: 150, toi: 250 },
  cauDao: { ten: "Thay cầu dao riêng, nối lại dây nguồn", tu: 150, toi: 300 },
  treo: { ten: "Treo lại máy cho cân, thay máng nứt", tu: 250, toi: 450 },
  tu: { ten: "Thay tụ cục nóng", tu: 350, toi: 750 },
  quat: { ten: "Thay mô tơ quạt", tu: 550, toi: 1200 },
  gas: { ten: "Hàn chỗ xì rồi nạp gas", tu: 750, toi: 1500 },
  board: { ten: "Sửa hoặc thay board", tu: 450, toi: 2500 },
};

export const BLOCK = { tu: 1800, toi: 4500 };

export const TU_LANH = {
  ron: { tu: 250, toi: 500 },
  gio: { tu: 350, toi: 650 },
  nuoc: { tu: 150, toi: 300 },
  keu: { tu: 200, toi: 450 },
};

/** 1500 → "1.500.000" */
export const nghin = (n) => (n * 1000).toLocaleString("vi-VN");
export const dong = (n) => nghin(n) + "đ";
