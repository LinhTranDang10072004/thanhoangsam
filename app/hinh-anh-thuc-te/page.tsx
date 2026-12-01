"use client";

import { useState } from "react";
import Link from "next/link";
import { Camera, Eye, X, Sparkles, MapPin, CheckCircle, ArrowRight } from "lucide-react";

interface GalleryItem {
  id: number;
  src: string;
  title: string;
  category: "cu-sam" | "san-pham";
  desc: string;
  tag: string;
}

const galleryItems: GalleryItem[] = [
  // Củ Sâm Báo & Vườn trồng thực tế
  {
    id: 1,
    src: "/images/cusambao2.jpg",
    title: "Củ Sâm Báo tươi chính vụ tại vườn Núi Báo",
    category: "cu-sam",
    desc: "Củ Sâm Báo trồng tự nhiên tại vùng đất Núi Báo, Vĩnh Lộc, Thanh Hóa — rễ đẹp, thân chắc mẩy.",
    tag: "Vườn Sâm Báo",
  },
  {
    id: 2,
    src: "/images/cusambao3.jpg",
    title: "Thu hoạch & tuyển chọn Củ Sâm Báo",
    category: "cu-sam",
    desc: "Từng củ Sâm Báo được thu hái cẩn thận và phân loại kỹ trước khi đóng hộp giao tận tay khách hàng.",
    tag: "Thu Hoạch Sâm",
  },
  {
    id: 3,
    src: "/images/cusambao.jpg",
    title: "Hộp Củ Sâm Báo tươi lót lụa vàng",
    category: "cu-sam",
    desc: "Củ Sâm Báo tuyển chọn nguyên rễ đóng hộp sang trọng, phù hợp chế biến bồi bổ hoặc làm quà biếu.",
    tag: "Củ Sâm Báo",
  },

  // Thành phẩm & Hộp quà biếu
  {
    id: 4,
    src: "/images/thanhhoathinhvuong.jpg",
    title: "Bộ quà biếu Thanh Hoa Thịnh Vượng",
    category: "san-pham",
    desc: "Hộp quà đỏ nhũ vàng cao cấp gồm trọn bộ Rượu Sâm Báo, Trà Hoa Sâm Báo và Sâm Báo Mật Ong.",
    tag: "Thanh Hoa Thịnh Vượng",
  },
  {
    id: 5,
    src: "/images/thanhhoathinhvuong2.jpg",
    title: "Chi tiết hộp quà Thanh Hoa Thịnh Vượng",
    category: "san-pham",
    desc: "Thiết kế hộp đứng sang trọng, trưng bày gọn gàng bộ 3 cực phẩm Sâm Báo Xứ Thanh.",
    tag: "Hộp Quà Cao Cấp",
  },
  {
    id: 6,
    src: "/images/ruousambao.jpg",
    title: "Rượu Sâm Báo đóng chai & hộp đỏ",
    category: "san-pham",
    desc: "Chai thủy tinh Rượu Sâm Báo ủ chuẩn vị truyền thống cùng hộp quà sang trọng.",
    tag: "Rượu Sâm Báo",
  },
  {
    id: 7,
    src: "/images/trahaosambao.jpg",
    title: "Trà Hoa Sâm Báo nguyên hộp",
    category: "san-pham",
    desc: "Hộp Trà Hoa Sâm Báo giữ trọn hương thơm thanh khiết, dễ pha thưởng thức mỗi ngày.",
    tag: "Trà Hoa Sâm Báo",
  },
  {
    id: 8,
    src: "/images/sambaomatong.jpg",
    title: "Sâm Báo Mật Ong hũ thủy tinh",
    category: "san-pham",
    desc: "Lát củ Sâm Báo ngâm mật ong nguyên chất, đạt chứng nhận ATTP số 162/2022/ATTP-CNĐK.",
    tag: "Sâm Báo Mật Ong",
  },
];

export default function RealPhotoGalleryPage() {
  const [filter, setFilter] = useState<"all" | "cu-sam" | "san-pham">("all");
  const [activePhoto, setActivePhoto] = useState<GalleryItem | null>(null);

  const filtered = filter === "all" ? galleryItems : galleryItems.filter((i) => i.category === filter);

  return (
    <div className="min-h-screen bg-[var(--cream)] pb-24">
      {/* Banner đầu trang */}
      <section className="bg-luxury text-white py-14 sm:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent pointer-events-none" />
        <div className="mx-auto max-w-6xl px-4 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[var(--gold)]/40 bg-black/50 px-4 py-1 text-xs font-bold text-[var(--gold-light)] mb-4 backdrop-blur-md">
            <Camera size={14} className="text-[var(--gold)]" />
            <span>KHO TƯ LIỆU HÌNH ẢNH THẬT 100%</span>
          </div>

          <h1 className="font-heading text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white">
            Hình Ảnh Thực Tế <span className="text-[var(--gold)]">Vườn SÂM Báo</span>
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base text-stone-300 leading-relaxed">
            Mọi hình ảnh được chụp trực tiếp tại cánh đồng sâm Báo Núi Báo, xã Vĩnh Hùng, huyện Vĩnh Lộc, Thanh Hóa.
            Minh chứng xác thực cho nguồn gốc đệ nhất danh sâm tiến vua.
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3 text-xs text-[var(--gold-light)]">
            <span className="flex items-center gap-1.5 rounded-lg bg-black/40 px-3 py-1.5 border border-[var(--gold)]/20">
              <MapPin size={13} className="text-[var(--gold)]" /> Núi Báo, Vĩnh Lộc, Thanh Hóa
            </span>
            <span className="flex items-center gap-1.5 rounded-lg bg-black/40 px-3 py-1.5 border border-[var(--gold)]/20">
              <CheckCircle size={13} className="text-emerald-400" /> Chuẩn VietGAP & OCOP
            </span>
            <span className="flex items-center gap-1.5 rounded-lg bg-black/40 px-3 py-1.5 border border-[var(--gold)]/20">
              <Sparkles size={13} className="text-[var(--gold)]" /> Không ảnh ảo, không can thiệp AI
            </span>
          </div>
        </div>
      </section>

      {/* Bộ lọc Tab */}
      <section className="mx-auto max-w-6xl px-4 pt-8">
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {[
            { key: "all", label: "Tất cả hình ảnh" },
            { key: "cu-sam", label: "🌱 Củ Sâm & Thu Hoạch" },
            { key: "san-pham", label: "🏺 Sản Phẩm & Hộp Quà" },
          ].map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setFilter(tab.key as any)}
              className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition shadow-sm ${
                filter === tab.key
                  ? "bg-[var(--red)] text-white shadow-md border-b-2 border-[var(--gold)] scale-105"
                  : "bg-white text-stone-700 hover:bg-stone-100 border border-stone-200"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* Danh sách ảnh lưới Masonry / Grid */}
      <section className="mx-auto max-w-6xl px-4 pt-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <div
              key={item.id}
              onClick={() => setActivePhoto(item)}
              className="group cursor-pointer rounded-2xl overflow-hidden bg-white border border-[var(--gold-light)] shadow-md hover:shadow-xl hover:border-[var(--gold)] transition-all duration-300 flex flex-col"
            >
              {/* Khung ảnh */}
              <div className="relative aspect-[4/3] sm:aspect-[4/3] overflow-hidden bg-stone-100">
                <img
                  src={item.src}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-black/60 px-3 py-1.5 rounded-full backdrop-blur-sm border border-[var(--gold)]/50">
                    <Eye size={14} className="text-[var(--gold)]" /> Bấm xem ảnh gốc
                  </span>
                </div>
                <div className="absolute top-3 left-3">
                  <span className="rounded-full bg-black/75 px-2.5 py-1 text-[11px] font-bold text-[var(--gold-light)] border border-[var(--gold)]/40 shadow backdrop-blur-sm">
                    {item.tag}
                  </span>
                </div>
              </div>

              {/* Thông tin mô tả */}
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-heading text-base font-bold text-[#3a0a10] group-hover:text-[var(--red)] transition">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs text-stone-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Khung liên hệ & Đặt mua */}
        <div className="mt-16 rounded-3xl bg-luxury p-8 sm:p-12 text-center text-white relative overflow-hidden border border-[var(--gold)]/40 shadow-2xl">
          <div className="relative z-10 max-w-2xl mx-auto space-y-4">
            <span className="text-xs font-bold text-[var(--gold)] uppercase tracking-widest">
              THANH HOÀNG SÂM · TINH HOA SÂM BÁO XỨ THANH
            </span>
            <h2 className="font-heading text-2xl sm:text-4xl font-bold text-white">
              Trải Nghiệm Hương Vị SÂM Báo Thực Tế
            </h2>
            <p className="text-sm text-stone-300">
              Quý khách có nhu cầu mua sâm tươi nguyên củ, trà hoa sâm hay tham quan vườn sâm tại Vĩnh Lộc, vui lòng liên hệ ngay với chúng tôi.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
              <Link href="/san-pham" className="btn-gold !py-3">
                Xem sản phẩm sâm Báo <ArrowRight size={16} />
              </Link>
              <Link
                href="/lien-he"
                className="rounded-xl border border-[var(--gold)] px-6 py-3 font-bold text-[var(--gold)] text-center transition hover:bg-[var(--gold)] hover:text-[#3a0a10]"
              >
                Liên hệ thăm quan vườn
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal phóng to ảnh */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setActivePhoto(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-md animate-fadeIn"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] max-w-4xl w-full overflow-hidden rounded-2xl bg-stone-900 border border-[var(--gold)]/60 shadow-2xl flex flex-col"
          >
            {/* Nút đóng */}
            <button
              type="button"
              onClick={() => setActivePhoto(null)}
              className="absolute top-3 right-3 z-20 rounded-full bg-black/80 p-2 text-white hover:text-[var(--gold)] transition border border-[var(--gold)]/40"
              aria-label="Đóng cửa sổ"
            >
              <X size={20} />
            </button>

            {/* Ảnh lớn */}
            <div className="relative flex-1 bg-black flex items-center justify-center max-h-[70vh] overflow-hidden">
              <img
                src={activePhoto.src}
                alt={activePhoto.title}
                className="h-full w-full object-contain max-h-[70vh]"
              />
            </div>

            {/* Chi tiết ảnh bên dưới */}
            <div className="bg-[#1c0205] p-4 sm:p-5 border-t border-[var(--gold)]/40 text-white">
              <div className="flex items-center gap-2 mb-1">
                <span className="rounded-full bg-[var(--gold)]/20 px-2.5 py-0.5 text-[10px] font-bold text-[var(--gold-light)] border border-[var(--gold)]/30">
                  {activePhoto.tag}
                </span>
                <span className="text-[11px] text-stone-400">Hình ảnh chụp thực tế tại Núi Báo</span>
              </div>
              <h3 className="font-heading text-lg sm:text-xl font-bold text-[var(--gold-light)]">
                {activePhoto.title}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-stone-300">
                {activePhoto.desc}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
