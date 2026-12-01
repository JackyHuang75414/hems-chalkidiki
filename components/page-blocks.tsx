import Image from "next/image";
import Link from "next/link";
import type { StandardPage } from "@/lib/i18n/pages";

export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  imageAlt,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  image?: string;
  imageAlt?: string;
}) {
  return (
    <section className="border-b border-line bg-tint">
      <div className="wrap grid gap-10 py-14 lg:grid-cols-12 lg:py-20">
        <div className={image ? "lg:col-span-7" : "lg:col-span-9"}>
          <p className="eyebrow text-blue">{eyebrow}</p>
          <h1 className="mt-5 max-w-3xl font-serif text-[clamp(2.1rem,4.2vw,3.4rem)] font-light leading-[1.04] tracking-[-0.025em]">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-[0.98rem] leading-[1.75] text-muted">{intro}</p>
        </div>
        {image && (
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[4px] bg-paper-2">
              <Image
                src={image}
                alt={imageAlt ?? ""}
                fill
                sizes="(max-width: 1024px) 100vw, 32rem"
                className="photo object-cover"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

export function StatsStrip({ stats }: { stats: { value: string; label: string }[] }) {
  return (
    <section className="border-b border-line">
      <div className="wrap grid grid-cols-2 gap-8 py-8 sm:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label}>
            <p className="num text-[1.5rem] leading-none">{stat.value}</p>
            <p className="mt-2 text-[0.74rem] leading-snug text-muted">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function StepList({ steps }: { steps: { n: string; title: string; body: string }[] }) {
  return (
    <ol className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step) => (
        <li key={step.n} className="bg-paper p-6 lg:p-7">
          <span className="num text-[0.72rem] text-blue">{step.n}</span>
          <h2 className="mt-3 text-[1.05rem] font-medium">{step.title}</h2>
          <p className="mt-2 text-[0.84rem] leading-relaxed text-muted">{step.body}</p>
        </li>
      ))}
    </ol>
  );
}

export function ProseSection({ section }: { section: { title: string; body: string[] } }) {
  return (
    <div className="grid gap-8 border-t border-line pt-8 lg:grid-cols-12">
      <h2 className="font-serif text-[1.6rem] font-light leading-tight lg:col-span-4">
        {section.title}
      </h2>
      <div className="space-y-4 text-[0.95rem] leading-[1.8] text-muted lg:col-span-7 lg:col-start-6">
        {section.body.map((paragraph) => (
          <p key={paragraph.slice(0, 32)}>{paragraph}</p>
        ))}
      </div>
    </div>
  );
}

export function CardGrid({
  title,
  cards,
}: {
  title?: string;
  cards: { title: string; body: string }[];
}) {
  return (
    <div>
      {title && <h2 className="eyebrow text-blue">{title}</h2>}
      <div className={`grid gap-px bg-line sm:grid-cols-3 ${title ? "mt-4" : ""}`}>
        {cards.map((card) => (
          <div key={card.title} className="bg-paper p-6 lg:p-7">
            <h3 className="text-[0.98rem] font-semibold tracking-[-0.01em]">{card.title}</h3>
            <p className="mt-2 text-[0.85rem] leading-relaxed text-muted">{card.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CtaBand({
  title,
  body,
  primary,
  secondary,
  locale,
}: {
  title: string;
  body: string;
  primary: { label: string; href: string };
  secondary?: { label: string; href: string };
  locale: string;
}) {
  const p = (href: string) => `/${locale}${href === "/" ? "" : href}`;
  return (
    <section className="relative overflow-hidden rounded-[4px] bg-navy px-7 py-12 text-white lg:px-14 lg:py-16">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid-field opacity-60" />
      <div className="relative max-w-2xl">
        <h2 className="font-serif text-[clamp(1.7rem,3vw,2.5rem)] font-light leading-[1.08] tracking-[-0.02em]">
          {title}
        </h2>
        <p className="mt-4 text-[0.95rem] leading-[1.7] text-white/65">{body}</p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <Link
            href={p(primary.href)}
            className="inline-flex items-center gap-2 rounded-[3px] bg-white px-5 py-3 text-[0.87rem] font-semibold text-navy transition-colors hover:bg-tint"
          >
            {primary.label}
            <span aria-hidden="true">→</span>
          </Link>
          {secondary && (
            <Link
              href={p(secondary.href)}
              className="inline-flex items-center gap-2 rounded-[3px] border border-white/35 px-5 py-3 text-[0.87rem] font-medium text-white transition-colors hover:border-white hover:bg-white/10"
            >
              {secondary.label}
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

export function StandardPageView({ page, locale }: { page: StandardPage; locale: string }) {
  return (
    <main>
      <PageHero
        eyebrow={page.eyebrow}
        title={page.title}
        intro={page.intro}
        image={page.image}
        imageAlt={page.imageAlt}
      />

      {page.stats && <StatsStrip stats={page.stats} />}

      <div className="wrap space-y-16 py-16 lg:space-y-20 lg:py-24">
        {page.steps && <StepList steps={page.steps} />}
        {page.sections.map((section) => (
          <ProseSection key={section.title} section={section} />
        ))}
        {page.cards && <CardGrid title={page.cardsTitle} cards={page.cards} />}
      </div>

      <div className="wrap pb-20 lg:pb-24">
        <CtaBand
          title={page.cta.title}
          body={page.cta.body}
          primary={page.cta.primary}
          secondary={page.cta.secondary}
          locale={locale}
        />
      </div>
    </main>
  );
}
