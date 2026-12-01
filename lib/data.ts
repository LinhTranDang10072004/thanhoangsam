export type Variant = { label: string; price: number };
export type ProductType =
  | "Củ sâm Báo"
  | "Rượu sâm"
  | "Trà hoa sâm"
  | "Sâm ngâm mật ong"
  | "Hộp quà biếu";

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
  "Củ sâm Báo",
  "Rượu sâm",
  "Trà hoa sâm",
  "Sâm ngâm mật ong",
  "Hộp quà biếu",
];

export const products: Product[] = [
  {
    slug: "cu-sam-bao",
    name: "Củ Sâm Báo",
    type: "Củ sâm Báo",
    audience: ["Người cao tuổi", "Nam", "Nữ", "Người tập thể thao"],
    needs: ["Tăng sức đề kháng", "Bồi bổ cơ thể"],
    age: "Sâm Báo Núi Báo",
    image: "/images/cusambao.jpg",
    summary: "Củ Sâm Báo tươi nguyên gốc trồng tại Núi Báo, Vĩnh Lộc, đóng hộp lụa sang trọng.",
    detail:
      "Củ Sâm Báo tuyển chọn thu hoạch chính vụ từ vùng trồng Núi Báo (Vĩnh Lộc, Thanh Hóa), rễ đẹp, giàu dưỡng chất và saponin tự nhiên. Phù hợp chế biến món ăn bồi bổ hằng ngày, ngâm rượu, ngâm mật ong hoặc làm quà biếu sức khỏe.",
    usage:
      "Rửa sạch, thái lát mỏng. Có thể hầm gà, hãm nước ấm, ngâm mật ong hoặc ngâm rượu. Không dùng thay thuốc.",
    variants: [{ label: "1kg", price: 1300000 }],
  },
  {
    slug: "ruou-sam-bao",
    name: "Rượu Sâm Báo",
    type: "Rượu sâm",
    audience: ["Nam", "Người tập thể thao"],
    needs: ["Tăng sức đề kháng", "Bồi bổ cơ thể"],
    age: "Ủ chuẩn truyền thống",
    image: "/images/ruousambao.jpg",
    summary: "Rượu ngâm củ Sâm Báo chính gốc cùng hộp quà đỏ sang trọng, dành cho người trưởng thành.",
    detail:
      "Rượu được ngâm ủ từ củ Sâm Báo tuyển chọn vùng Vĩnh Lộc, đóng chai thủy tinh cao cấp kèm hộp cứng sang trọng và mã lô truy xuất nguồn gốc. Hương thơm dịu, vị êm ấm, phù hợp tiếp khách và biếu tặng.",
    usage:
      "Chỉ dành cho người từ đủ 18 tuổi. Dùng một chén nhỏ sau bữa ăn. Không dùng khi lái xe, đang mang thai hoặc cho con bú.",
    variants: [{ label: "Chai tiêu chuẩn", price: 250000 }],
  },
  {
    slug: "tra-hoa-sam",
    name: "Trà Hoa Sâm Báo",
    type: "Trà hoa sâm",
    audience: ["Người cao tuổi", "Nữ", "Nam"],
    needs: ["Cải thiện giấc ngủ", "Bồi bổ cơ thể", "Tăng sức đề kháng"],
    age: "Thu hoạch chính vụ",
    image: "/images/trahaosambao.jpg",
    summary: "Trà Hoa Sâm Báo hương thơm thanh khiết, vị ngọt dịu, dễ pha mỗi ngày.",
    detail:
      "Chế biến từ hoa Sâm Báo thu hái tại vùng trồng Vĩnh Lộc, giữ trọn hương thơm tự nhiên và dưỡng chất quý. Nước trà vàng trong, hậu ngọt thanh mát, hỗ trợ thư giãn và dễ ngủ.",
    usage:
      "Hãm trà với nước nóng 85°C–90°C trong 5–7 phút và thưởng thức khi còn ấm. Có thể thêm chút mật ong tùy khẩu vị.",
    variants: [{ label: "Hộp tiêu chuẩn", price: 100000 }],
  },
  {
    slug: "sam-bao-mat-ong",
    name: "Sâm Báo Mật Ong",
    type: "Sâm ngâm mật ong",
    audience: ["Người cao tuổi", "Nữ", "Nam", "Người tập thể thao"],
    needs: ["Bồi bổ cơ thể", "Tăng sức đề kháng", "Cải thiện giấc ngủ"],
    age: "Củ 3 năm tuổi",
    image: "/images/sambaomatong.jpg",
    summary: "Lát củ sâm Báo (95%) ngâm cùng mật ong (5%), bồi bổ cho người suy nhược, kém ăn, mới ốm dậy.",
    detail:
      "Bồi bổ sức khỏe cho người sức khỏe yếu, người kém ăn, người mới ốm dậy, người suy nhược thần kinh, giúp tiêu hóa tốt, nâng cao thể lực, giúp giảm mệt mỏi; hỗ trợ điều trị táo bón; hỗ trợ chữa bệnh đau dạ dày.",
    usage:
      "Trẻ em từ 6 tuổi: sáng ăn 3–4 lát sâm. Người lớn: sáng ăn 4–6 lát sâm. Khi đã mở lọ nên cho vào ngăn mát tủ lạnh.",
    variants: [{ label: "Hũ thủy tinh", price: 550000 }],
  },
  {
    slug: "thanh-hoa-thinh-vuong",
    name: "Thanh Hoa Thịnh Vượng",
    type: "Hộp quà biếu",
    audience: ["Người cao tuổi", "Nam", "Nữ", "Người tập thể thao"],
    needs: ["Bồi bổ cơ thể", "Tăng sức đề kháng", "Cải thiện giấc ngủ"],
    age: "Bộ quà cao cấp",
    image: "/images/thanhhoathinhvuong.jpg",
    summary: "Bộ quà biếu thượng hạng gồm Rượu Sâm Báo, Trà Hoa Sâm Báo và Sâm Báo Mật Ong.",
    detail:
      "Thanh Hoa Thịnh Vượng là bộ hộp quà biếu cao cấp của Thanh Hoàng Sâm, thiết kế hộp đỏ phủ nhũ vàng sang trọng, quy tụ trọn bộ đặc sản Sâm Báo: Rượu Sâm Báo, Trà Hoa Sâm Báo và Sâm Báo Mật Ong.",
    usage:
      "Mỗi sản phẩm bên trong sử dụng theo hướng dẫn riêng trên nhãn hộp. Bảo quản nơi khô ráo, thoáng mát, tránh ánh nắng trực tiếp.",
    variants: [{ label: "Hộp quà đầy đủ", price: 1200000 }],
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
    product: "Củ Sâm Báo",
    place: "Núi Báo, xã Vĩnh Hùng, huyện Vĩnh Lộc, Thanh Hóa",
    harvest: "15/09/2026",
    packed: "16/09/2026",
    note: "Củ Sâm Báo tươi nguyên gốc đóng hộp lụa vàng, gắn mã lô truy xuất.",
  },
  {
    code: "RS-2026-0718",
    product: "Rượu Sâm Báo",
    place: "Hầm ngâm Vĩnh Lộc, Thanh Hóa",
    harvest: "18/07/2026",
    packed: "18/09/2026",
    note: "Chai rượu ngâm củ Sâm Báo chính gốc đã niêm phong.",
  },
  {
    code: "TH-2026-1001",
    product: "Trà Hoa Sâm Báo",
    place: "Vườn hoa Núi Báo, Vĩnh Lộc, Thanh Hóa",
    harvest: "20/09/2026",
    packed: "22/09/2026",
    note: "Trà Hoa Sâm Báo đóng hộp đỏ tiêu chuẩn, giữ trọn hương thơm tự nhiên.",
  },
  {
    code: "MO-2026-1002",
    product: "Sâm Báo Mật Ong",
    place: "Xưởng ngâm ủ truyền thống Vĩnh Lộc",
    harvest: "10/08/2026",
    packed: "25/09/2026",
    note: "Lát củ sâm Báo (95%) ngâm mật ong (5%). ATTP số 162/2022/ATTP-CNĐK.",
  },
  {
    code: "TV-2026-1201",
    product: "Thanh Hoa Thịnh Vượng",
    place: "Xưởng đóng gói Thanh Hoàng Sâm, Vĩnh Lộc, Thanh Hóa",
    harvest: "15/09/2026",
    packed: "28/09/2026",
    note: "Bộ hộp quà biếu gồm Rượu Sâm Báo, Trà Hoa Sâm Báo và Sâm Báo Mật Ong.",
  },
];

export function findLot(code: string) {
  const key = code.trim().toUpperCase();
  return lots.find((lot) => lot.code.toUpperCase() === key) ?? null;
}

export function getProduct(slug: string) {
  const normalizedSlug = slug === "sam-bao-tuoi" ? "cu-sam-bao" : slug;
  return products.find((product) => product.slug === normalizedSlug);
}

export function isLegacyCatalog(items: Product[]) {
  return (
    items.length === 0 ||
    items.some((p) => typeof p.image === "string" && p.image.includes("/images/1790")) ||
    !items.some((p) => p.slug === "thanh-hoa-thinh-vuong")
  );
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
