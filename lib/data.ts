export type Variant = { label: string; price: number };
export type ProductType = "Sâm tươi" | "Sâm khô" | "Cao sâm" | "Rượu sâm" | "Trà hoa sâm" | "Sâm ngâm mật ong";

export type Product = {
  slug: string;
  name: string;
  type: ProductType;
  audience: string[];
  needs: string[];
  age: string;
  image: string;
  summary: string;
  detail: string;
  usage: string;
  variants: Variant[];
};

export const audiences = ["Người cao tuổi", "Người tập thể thao", "Nam", "Nữ"] as const;
export const needs = ["Tăng sức đề kháng", "Cải thiện giấc ngủ", "Bồi bổ cơ thể"] as const;
export const productTypes: ProductType[] = [
  "Sâm tươi",
  "Sâm khô",
  "Cao sâm",
  "Rượu sâm",
  "Trà hoa sâm",
  "Sâm ngâm mật ong",
];

export const products: Product[] = [
  {
    slug: "sam-bao-tuoi",
    name: "Sâm Báo tươi (hoa vàng)",
    type: "Sâm tươi",
    audience: ["Người cao tuổi", "Nam", "Nữ"],
    needs: ["Tăng sức đề kháng", "Bồi bổ cơ thể"],
    age: "2 năm tuổi",
    image: "/images/1790868366520_2251207849705082306_2251207849705082306_12e9c0679cccb508ea80bd7c4771925b.jpg",
    summary: "Củ sâm hoa vàng thu hoạch tháng 9–12, tươi nguyên vị hoặc thái lát sấy khô.",
    detail:
      "Sâm mọc tự nhiên trên núi Báo nên người dân gọi là sâm Báo. Củ sâm hoa vàng thu hoạch tháng 9–12, giữ tươi nguyên vị hoặc thái lát sấy khô, thơm đặc trưng và giàu saponin quý. Phù hợp nhà có người lớn tuổi muốn bồi bổ bữa ăn hằng ngày.",
    usage:
      "Rửa sạch, thái lát mỏng. Có thể nấu với gà hoặc hãm nước ấm. Không dùng thay thuốc. Người đang điều trị bệnh nên hỏi bác sĩ trước khi dùng thường xuyên.",
    variants: [
      { label: "500g", price: 450000 },
      { label: "1kg", price: 850000 },
      { label: "3kg", price: 2400000 },
    ],
  },
  {
    slug: "sam-bao-kho",
    name: "Sâm Báo khô thái lát",
    type: "Sâm khô",
    audience: ["Người cao tuổi", "Nam", "Nữ"],
    needs: ["Bồi bổ cơ thể", "Cải thiện giấc ngủ"],
    age: "4 năm tuổi",
    image: "/images/1790868371239_2251207849705082306_2251207849705082306_833bcb60ad4056b1853e8e6988ea227b.jpg",
    summary: "Củ sâm hoa vàng thu hoạch tháng 9–12, thái lát sấy khô, dễ bảo quản và sắc nước dùng dần.",
    detail:
      "Lát sâm khô từ củ 4 năm tuổi thu hoạch tháng 9–12, sấy khô đóng túi kín. Phù hợp nhà xa muốn cất trữ vài tháng mà không phải dùng hết củ tươi ngay.",
    usage:
      "Lấy 3–5 lát hãm nước sôi để nguội bớt, uống trong ngày. Không sắc lại nhiều lần đến khi nhạt hẳn. Không dùng thay thuốc.",
    variants: [
      { label: "100g", price: 520000 },
      { label: "250g", price: 1200000 },
    ],
  },
  {
    slug: "cao-sam-bao",
    name: "Cao Sâm Báo",
    type: "Cao sâm",
    audience: ["Người cao tuổi", "Nữ"],
    needs: ["Cải thiện giấc ngủ", "Bồi bổ cơ thể"],
    age: "3 năm tuổi",
    image: "/images/1790868367584_2251207849705082306_2251207849705082306_7dfa8c645fdaf56adc9af0c64b6e245b.jpg",
    summary: "Cao cô đặc từ củ sâm Báo, tiện pha với nước ấm mỗi ngày.",
    detail:
      "Cao được nấu từ củ 3 năm tuổi, đóng hũ thủy tinh. Vị đậm, dễ chia liều hơn củ tươi, hợp người muốn dùng đều mà không phải chế biến lâu.",
    usage:
      "Pha khoảng một thìa cà phê với nước ấm. Phụ nữ mang thai, người đang dùng thuốc hoặc có bệnh nền nên hỏi bác sĩ trước. Không dùng thay thuốc.",
    variants: [
      { label: "Hũ 100g", price: 620000 },
      { label: "Hũ 250g", price: 1450000 },
    ],
  },
  {
    slug: "ruou-sam-bao",
    name: "Rượu Sâm Báo",
    type: "Rượu sâm",
    audience: ["Nam", "Người tập thể thao"],
    needs: ["Tăng sức đề kháng"],
    age: "3 năm tuổi",
    image: "/images/1790868361308_2251207849705082306_2251207849705082306_d3293c3e738aa15a56b43cc93588b4ec.jpg",
    summary: "Rượu ngâm củ sâm Báo, dành cho người trưởng thành.",
    detail:
      "Chai rượu ngâm từ củ sâm Báo 3 năm tuổi, niêm phong và gắn mã lô. Vị ấm, thường được dùng ít sau bữa tối.",
    usage:
      "Chỉ dành cho người từ đủ 18 tuổi. Dùng một chén nhỏ sau bữa ăn. Không dùng khi lái xe, đang mang thai, cho con bú hoặc đang dùng thuốc có tương tác với rượu.",
    variants: [
      { label: "500ml", price: 380000 },
      { label: "1 lít", price: 700000 },
    ],
  },
  {
    slug: "tra-hoa-sam",
    name: "Trà hoa Sâm Báo",
    type: "Trà hoa sâm",
    audience: ["Người cao tuổi", "Nữ", "Nam"],
    needs: ["Cải thiện giấc ngủ", "Bồi bổ cơ thể", "Tăng sức đề kháng"],
    age: "Thu hoạch chính vụ hoa",
    image: "/images/1790868362572_2251207849705082306_2251207849705082306_85576a3603bc20c732216a21831ea08e.jpg",
    summary: "Bông hoa sâm Báo vàng 5 cánh sấy thăng hoa giữ trọn hương thơm thanh khiết và dược chất quý.",
    detail:
      "Hoa sâm Báo nở vào mùa thu trên sườn núi Báo, được thu hái thủ công vào sáng sớm khi còn đọng sương mai. Trà hoa sâm mang hương thơm dịu nhẹ, vị ngọt thanh mát, giúp thư thái tinh thần và dưỡng nhan tuyệt hảo.",
    usage:
      "Lấy 3–5 bông hoa sâm cho vào tách hoặc ấm trà, rót nước sôi 85°C–90°C hãm trong 5–7 phút. Có thể thêm kỷ tử hoặc chút mật ong rừng để tăng vị thơm ngon.",
    variants: [
      { label: "Hộp 50g", price: 290000 },
      { label: "Hộp 100g", price: 550000 },
    ],
  },
  {
    slug: "sam-bao-mat-ong",
    name: "Sâm Báo Mật Ong",
    type: "Sâm ngâm mật ong",
    audience: ["Người cao tuổi", "Nữ", "Nam", "Người tập thể thao"],
    needs: ["Bồi bổ cơ thể", "Tăng sức đề kháng", "Cải thiện giấc ngủ"],
    age: "3 năm tuổi",
    image: "/images/1790868372636_2251207849705082306_2251207849705082306_056f7e2751b3cd096b51624cd760c1d3.jpg",
    summary: "Lát củ sâm Báo (95%) ngâm cùng mật ong (5%), bồi bổ cho người suy nhược, kém ăn, mới ốm dậy.",
    detail:
      "Bồi bổ sức khỏe cho người sức khỏe yếu, người kém ăn, người mới ốm dậy, người suy nhược thần kinh, giúp tiêu hóa tốt, nâng cao thể lực, giúp giảm mệt mỏi; hỗ trợ điều trị táo bón; hỗ trợ chữa bệnh đau dạ dày.",
    usage:
      "Trẻ em từ 6 tuổi: sáng ăn 3–4 lát sâm. Người lớn: sáng ăn 4–6 lát sâm. Khi đã mở lọ nên cho vào ngăn mát tủ lạnh.",
    variants: [
      { label: "Hũ 280ml", price: 420000 },
      { label: "Hũ 500ml", price: 750000 },
    ],
  },
];

/** Thông tin công bố chính thức trên nhãn sản phẩm (tra theo slug) */
export type ProductSpec = {
  ingredients?: { name: string; percent: string }[];
  benefits?: string;
  targetUsers?: string;
  dosage?: { who: string; amount: string }[];
  warnings?: string[];
  storage?: string;
  notes?: string[];
  legal?: { label: string; value: string }[];
};

export const productSpecs: Record<string, ProductSpec> = {
  "sam-bao-mat-ong": {
    ingredients: [
      { name: "Củ sâm Báo", percent: "95%" },
      { name: "Mật ong", percent: "5%" },
    ],
    benefits:
      "Bồi bổ sức khỏe cho người sức khỏe yếu, người kém ăn, người mới ốm dậy, người suy nhược thần kinh, giúp tiêu hóa tốt, nâng cao thể lực, giúp giảm mệt mỏi; hỗ trợ điều trị táo bón; hỗ trợ chữa bệnh đau dạ dày.",
    targetUsers:
      "Sản phẩm dùng cho trẻ từ 6 tuổi trở lên, người lớn bị suy nhược cơ thể, người kém ăn, mới ốm dậy cần phục hồi sức khỏe.",
    dosage: [
      { who: "Trẻ em từ 6 tuổi", amount: "Sáng ăn 3–4 lát sâm" },
      { who: "Người lớn", amount: "Sáng ăn 4–6 lát sâm" },
    ],
    warnings: [
      "Không sử dụng sản phẩm khi đã hết hạn, có hiện tượng mốc, mùi lạ, không mua sản phẩm khi vỏ bao bì và tem nhãn không còn nguyên vẹn.",
      "Không dùng cho trẻ em dưới 6 tuổi, phụ nữ mang thai.",
    ],
    storage: "Bảo quản nơi khô ráo, thoáng mát, tránh ánh sáng trực tiếp.",
    notes: ["Khi đã mở lọ nên cho vào ngăn mát tủ lạnh."],
    legal: [
      { label: "Giấy chứng nhận ATTP số", value: "162/2022/ATTP-CNĐK" },
      { label: "Số công bố", value: "10/2022/DKSP" },
    ],
  },
};

export type Lot = {
  code: string;
  product: string;
  place: string;
  harvest: string;
  packed: string;
  note: string;
};

export const lots: Lot[] = [
  {
    code: "SB-2026-0915",
    product: "Sâm Báo tươi (hoa vàng)",
    place: "Núi Báo, xã Vĩnh Hùng, huyện Vĩnh Lộc, Thanh Hóa",
    harvest: "15/09/2026",
    packed: "16/09/2026",
    note: "Lô củ tươi, gắn mã trên túi lưới. Dữ liệu minh họa để thử tra cứu.",
  },
  {
    code: "SK-2026-0601",
    product: "Sâm Báo khô thái lát",
    place: "Xưởng sấy Vĩnh Lộc",
    harvest: "01/06/2026",
    packed: "08/06/2026",
    note: "Lát khô đóng túi hút chân không. Dữ liệu minh họa để thử tra cứu.",
  },
  {
    code: "CS-2026-0802",
    product: "Cao Sâm Báo",
    place: "Xưởng chế biến Vĩnh Lộc",
    harvest: "02/08/2026",
    packed: "20/08/2026",
    note: "Hũ cao từ củ 3 năm tuổi. Dữ liệu minh họa để thử tra cứu.",
  },
  {
    code: "RS-2026-0718",
    product: "Rượu Sâm Báo",
    place: "Hầm ngâm Vĩnh Lộc",
    harvest: "18/07/2026",
    packed: "18/09/2026",
    note: "Chai đã niêm phong. Dữ liệu minh họa để thử tra cứu.",
  },
  {
    code: "TH-2026-1001",
    product: "Trà hoa Sâm Báo",
    place: "Vườn hoa Núi Báo, Vĩnh Lộc, Thanh Hóa",
    harvest: "20/09/2026",
    packed: "22/09/2026",
    note: "Hoa sâm sấy thăng hoa nguyên bông. Dữ liệu minh họa để thử tra cứu.",
  },
  {
    code: "MO-2026-1002",
    product: "Sâm Báo Mật Ong",
    place: "Xưởng ngâm ủ truyền thống Vĩnh Lộc",
    harvest: "10/08/2026",
    packed: "25/09/2026",
    note: "Lát củ sâm Báo (95%) ngâm mật ong (5%). ATTP số 162/2022/ATTP-CNĐK.",
  },
];

export function findLot(code: string) {
  const key = code.trim().toUpperCase();
  return lots.find((lot) => lot.code.toUpperCase() === key) ?? null;
}

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function minPrice(product: Product) {
  return Math.min(...product.variants.map((variant) => variant.price));
}

export function priceQuote(unit: number, qty: number) {
  const rate = qty >= 5 ? 0.1 : qty >= 3 ? 0.05 : 0;
  const subtotal = unit * qty;
  const total = Math.round(subtotal * (1 - rate));
  return { rate, subtotal, total, save: subtotal - total };
}

export const vnd = (n: number) =>
  new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" }).format(n);
