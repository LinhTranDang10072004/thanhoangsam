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
  { label: "Trang chủ", href: "/", icon: <Home size={15} strokeWidth={2.2} />, internal: true, desktopOnly: true },
  { label: "Hotline", href: `tel:${site.phoneTel}`, icon: <Phone size={14} strokeWidth={2.2} />, desktopOnly: true },
  { label: "Zalo", href: site.zalo, icon: <ZaloIcon size={19} /> },
  { label: "Messenger", href: site.messenger, icon: <MessengerIcon size={14} /> },
  { label: "Fanpage", href: site.facebook, icon: <FacebookIcon size={14} /> },
  { label: "TikTok", href: site.tiktok, icon: <TikTokIcon size={13} /> },
  { label: "Email", href: `mailto:${site.email}`, icon: <Mail size={14} strokeWidth={2.2} /> },
];

/**
 * Thanh liên hệ nhanh dạng dọc, đặt ngay phía trên nút "AI SÂM – Sâm tư vấn 24/7" ở góc phải dưới.
 * Nút AI: bottom-18 (mobile) / bottom-6 (desktop), cao ~64px → thanh này nằm cách thêm 12px phía trên.
 */
export default function FloatingContact() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  return (
    <nav
      aria-label="Liên hệ nhanh"
      className="fixed right-3 bottom-[148px] z-40 overflow-hidden rounded-2xl border border-[var(--gold)]/50 bg-gradient-to-b from-[#3a0a10] via-[#2b0508] to-[#1e0205] shadow-[0_8px_24px_rgba(0,0,0,0.45)] sm:right-4 md:bottom-[100px]"
    >
      <ul className="flex flex-col divide-y divide-[var(--gold)]/20">
        {items.map((item) => {
          const tile = (
            <>
              <span className="grid h-7 w-7 place-items-center rounded-md border border-[var(--gold)]/60 text-[var(--gold)] transition-colors duration-200 group-hover:border-[#2b0508]/40 group-hover:bg-[#2b0508] group-hover:text-[var(--gold-light)]">
                {item.icon}
              </span>
              <span className="mt-0.5 hidden text-[9px] font-bold leading-none text-[var(--gold-light)] transition-colors group-hover:text-[#2b0508] md:block">
                {item.label}
              </span>
            </>
          );

          const cls =
            "group flex w-10 flex-col items-center justify-center py-1.5 transition-colors duration-200 hover:bg-gradient-to-b hover:from-[var(--gold-light)] hover:to-[var(--gold)] md:w-[54px]";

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
