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
  { label: "Trang chủ", href: "/", icon: <Home size={20} strokeWidth={2.2} />, internal: true, desktopOnly: true },
  { label: "Hotline", href: `tel:${site.phoneTel}`, icon: <Phone size={19} strokeWidth={2.2} />, desktopOnly: true },
  { label: "Zalo", href: site.zalo, icon: <ZaloIcon size={24} /> },
  { label: "Messenger", href: site.messenger, icon: <MessengerIcon size={19} /> },
  { label: "Fanpage", href: site.facebook, icon: <FacebookIcon size={19} /> },
  { label: "TikTok", href: site.tiktok, icon: <TikTokIcon size={18} /> },
  { label: "Email", href: `mailto:${site.email}`, icon: <Mail size={19} strokeWidth={2.2} /> },
];

export default function FloatingContact() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  return (
    <nav
      aria-label="Liên hệ nhanh"
      className="fixed left-0 top-1/2 z-40 -translate-y-1/2 overflow-hidden rounded-r-2xl border border-l-0 border-[var(--gold)]/50 bg-gradient-to-b from-[#3a0a10] via-[#2b0508] to-[#1e0205] shadow-[4px_0_24px_rgba(0,0,0,0.45)]"
    >
      <ul className="flex flex-col divide-y divide-[var(--gold)]/20">
        {items.map((item) => {
          const tile = (
            <>
              <span className="grid h-8 w-8 place-items-center rounded-lg border border-[var(--gold)]/60 text-[var(--gold)] transition-colors duration-200 group-hover:border-[#2b0508]/40 group-hover:bg-[#2b0508] group-hover:text-[var(--gold-light)] md:h-9 md:w-9">
                {item.icon}
              </span>
              <span className="mt-1 hidden text-[10px] font-bold leading-none text-[var(--gold-light)] transition-colors group-hover:text-[#2b0508] md:block">
                {item.label}
              </span>
            </>
          );

          const cls =
            "group flex w-11 flex-col items-center justify-center py-2 transition-colors duration-200 hover:bg-gradient-to-b hover:from-[var(--gold-light)] hover:to-[var(--gold)] md:w-[68px] md:py-2.5";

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
