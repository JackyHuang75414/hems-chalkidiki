import Link from "next/link";
import { Logo } from "@/components/brand";
import type { Dictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";
import { localePath } from "@/lib/i18n";
import { getPages } from "@/lib/i18n/pages";

export function SiteFooter({
  locale,
  footer,
}: {
  locale: Locale;
  footer: Dictionary["footer"];
}) {
  const pages = getPages(locale);
  const [serviceCol, transparencyCol, supportCol] = footer.columns;

  const columns = [
    {
      title: serviceCol.title,
      links: [
        { label: pages.mission.eyebrow, href: "/mission" },
        { label: pages.howItWorks.eyebrow, href: "/how-it-works" },
        { label: pages.fleet.eyebrow, href: "/fleet" },
        { label: pages.crypto.eyebrow, href: "/crypto" },
      ],
    },
    { title: transparencyCol.title, links: transparencyCol.links },
    { title: supportCol.title, links: supportCol.links },
  ];

  return (
    <footer className="bg-navy text-white">
      <div className="wrap py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link
              href={localePath(locale, "/")}
              className="flex items-center gap-3"
              aria-label="HEMS Chalkidiki — home"
            >
              <Logo className="h-9 w-9" tone="dark" />
              <span className="text-[1.05rem] font-semibold tracking-tight">HEMS Chalkidiki</span>
            </Link>
            <p className="mt-5 max-w-sm text-[0.92rem] leading-relaxed text-white/60">
              {footer.blurb}
            </p>
            <p className="eyebrow mt-8 text-white/35">{footer.note}</p>
          </div>

          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-8">
            {columns.map((col) => (
              <div key={col.title}>
                <h3 className="eyebrow text-white/40">{col.title}</h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={`${col.title}-${link.label}`}>
                      <Link
                        href={localePath(locale, link.href)}
                        className="text-[0.88rem] text-white/70 transition-colors hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/15 pt-7 text-[0.75rem] text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>{footer.copyright}</p>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <Link href={localePath(locale, "/legal#credits")} className="hover:text-white">
              {footer.credits}
            </Link>
            <span className="num">{footer.demo}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
