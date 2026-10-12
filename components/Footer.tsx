import Link from "next/link";
import { nav, site } from "@/lib/site";
import { ZaloIcon, MessengerIcon, FacebookIcon, TikTokIcon } from "./SocialIcons";

export default function Footer() {
  return (
    <footer className="mt-16 bg-[var(--red-dark)] py-10 text-[var(--gold-light)]">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <img
              src="/images/logo.png"
              alt="Thanh Hoàng Sâm Logo"
              className="h-12 w-12 rounded-full border border-[var(--gold)]/50 shadow-md object-contain"
            />
            <p className="font-heading text-2xl font-black text-[var(--gold)] uppercase tracking-wider">
              {site.name}
            </p>
          </div>
          <p className="mt-3 font-semibold text-[var(--gold-light)]">Thanh Hoàng Sâm – Tinh Hoa SÂM Báo Xứ Thanh</p>
          <p className="mt-3 text-sm leading-relaxed opacity-90">{site.disclaimer}</p>
        </div>
        <div>
          <p className="font-bold text-[var(--gold)]">Trang</p>
          <ul className="mt-2 space-y-1">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/gio-hang" className="hover:text-white">
                Giỏ hàng
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="font-bold text-[var(--gold)]">Thông tin liên hệ</p>
          <p className="mt-2">{site.address}</p>
          <p>
            Hotline / Zalo:{" "}
            <a href={`tel:${site.phoneTel}`} className="font-bold hover:text-white">
              {site.phoneDisplay}
            </a>
          </p>
          <p>
            Email:{" "}
            <a href={`mailto:${site.email}`} className="hover:text-white">
              {site.email}
            </a>
          </p>
          <p>{site.hours}</p>
          <div className="mt-4 flex gap-2.5">
            {[
              { label: "Zalo", href: site.zalo, icon: <ZaloIcon size={22} /> },
              { label: "Messenger", href: site.messenger, icon: <MessengerIcon size={17} /> },
              { label: "Fanpage", href: site.facebook, icon: <FacebookIcon size={17} /> },
              { label: "TikTok", href: site.tiktok, icon: <TikTokIcon size={16} /> },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                title={s.label}
                className="grid h-10 w-10 place-items-center rounded-xl border border-[var(--gold)]/60 text-[var(--gold)] transition hover:bg-[var(--gold)] hover:text-[var(--red-dark)]"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
      <p className="mt-8 text-center text-sm opacity-80">© 2026 thanhoangsam.com</p>
    </footer>
  );
}
