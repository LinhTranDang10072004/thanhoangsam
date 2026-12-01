"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Phone, Mail } from "lucide-react";
import { site } from "@/lib/site";
import { ZaloIcon, MessengerIcon, TikTokIcon, FacebookIcon } from "./SocialIcons";

type Item = {
  label: string;
  href: string;
  icon: React.ReactNode;
  internal?: boolean;
  /** Ẩn trên mobile vì thanh BottomNav đã có */
  desktopOnly?: boolean;
};

const items: Item[] = [
  { label: "Trang chủ", href: "/", icon: <Home size={11} strokeWidth={2.2} />, internal: true, desktopOnly: true },
  { label: "Hotline", href: `tel:${site.phoneTel}`, icon: <Phone size={11} strokeWidth={2.2} />, desktopOnly: true },
  { label: "Zalo", href: site.zalo, icon: <ZaloIcon size={14} /> },
  { label: "Messenger", href: site.messenger, icon: <MessengerIcon size={11} /> },
  { label: "Fanpage", href: site.facebook, icon: <FacebookIcon size={11} /> },
  { label: "TikTok", href: site.tiktok, icon: <TikTokIcon size={10} /> },
  { label: "Email", href: `mailto:${site.email}`, icon: <Mail size={11} strokeWidth={2.2} /> },
];

/**
 * Thanh liên hệ nhanh dạng dọc, đặt ngay phía trên nút "AI SÂM – Sâm tư vấn 24/7" ở góc phải dưới.
 * Giới hạn max-h theo viewport để không bị thanh header che khuất khi cuộn lên đầu trang trên màn hình thấp.
 */
export default function FloatingContact() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  return (
    <nav
      aria-label="Liên hệ nhanh"
      className="fixed right-3 bottom-[120px] z-40 max-h-[calc(100dvh-200px)] overflow-y-auto no-scrollbar rounded-xl border border-[var(--gold)]/50 bg-gradient-to-b from-[#3a0a10] via-[#2b0508] to-[#1e0205] shadow-[0_8px_24px_rgba(0,0,0,0.45)] sm:right-4 md:bottom-[62px] md:max-h-[calc(100dvh-145px)]"
    >
      <ul className="flex flex-col divide-y divide-[var(--gold)]/20">
        {items.map((item) => {
          const tile = (
            <>
              <span className="grid h-[20px] w-[20px] place-items-center rounded-[5px] border border-[var(--gold)]/60 text-[var(--gold)] transition-colors duration-200 group-hover:border-[#2b0508]/40 group-hover:bg-[#2b0508] group-hover:text-[var(--gold-light)]">
                {item.icon}
              </span>
              <span className="mt-[2px] hidden text-[7.5px] font-bold leading-none text-[var(--gold-light)] transition-colors group-hover:text-[#2b0508] md:block">
                {item.label}
              </span>
            </>
          );

          const cls =
            "group flex w-[34px] flex-col items-center justify-center py-[3.5px] transition-colors duration-200 hover:bg-gradient-to-b hover:from-[var(--gold-light)] hover:to-[var(--gold)] md:w-[44px]";

          return (
            <li key={item.label} className={item.desktopOnly ? "hidden md:block" : ""} title={item.label}>
              {item.internal ? (
                <Link href={item.href} className={cls} aria-label={item.label}>
                  {tile}
                </Link>
              ) : (
                <a
                  href={item.href}
                  className={cls}
                  aria-label={item.label}
                  {...(item.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {tile}
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
