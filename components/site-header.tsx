import Link from "next/link";
import { Logo, Wordmark } from "@/components/brand";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { MobileMenu } from "@/components/mobile-menu";
import type { Dictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n";
import { getPages } from "@/lib/i18n/pages";

export function SiteHeader({ locale, nav }: { locale: Locale; nav: Dictionary["nav"] }) {
  const pages = getPages(locale);

  const items = [
    { label: pages.mission.eyebrow, href: localePath(locale, "/mission") },
    { label: pages.howItWorks.eyebrow, href: localePath(locale, "/how-it-works") },
    { label: nav.ledger, href: localePath(locale, "/transparency") },
    { label: pages.news.navLabel, href: localePath(locale, "/news") },
    { label: pages.getInvolved.eyebrow, href: localePath(locale, "/get-involved") },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur-md">
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-6">
        <Link
          href={localePath(locale, "/")}
          className="flex items-center gap-3"
          aria-label="HEMS Chalkidiki — home"
        >
          <Logo className="h-8 w-8 text-navy" />
          <Wordmark />
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label={nav.menu}>
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[0.82rem] font-medium text-muted transition-colors hover:text-blue"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <LocaleSwitcher locale={locale} languageLabel={nav.language} />
          </div>
          <MobileMenu
            locale={locale}
            items={items}
            donateLabel={nav.donate}
            donateHref={localePath(locale, "/donate")}
            labels={{
              menu: nav.menu,
              open: nav.openMenu,
              close: nav.closeMenu,
              language: nav.language,
            }}
          />
          <Link
            href={localePath(locale, "/donate")}
            className="hidden items-center gap-2 rounded-[3px] bg-blue px-4 py-2.5 text-[0.82rem] font-semibold text-white transition-colors hover:bg-blue-deep sm:inline-flex"
          >
            {nav.donate}
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
