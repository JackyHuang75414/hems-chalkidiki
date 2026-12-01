import { eur } from "@/lib/content";

type Item = { label: string; value: number };

export function BudgetBars({
  items,
  total,
  tone = "light",
}: {
  items: readonly Item[];
  total: number;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";

  return (
    <ul className="space-y-5">
      {items.map((item) => {
        const share = (item.value / total) * 100;
        return (
          <li key={item.label}>
            <div className="flex items-baseline justify-between gap-6">
              <span className={`text-[0.86rem] leading-snug ${dark ? "text-white/70" : "text-navy/80"}`}>
                {item.label}
              </span>
              <span className={`num shrink-0 text-[0.78rem] ${dark ? "text-white/60" : "text-muted"}`}>
                {eur(item.value)}
              </span>
            </div>
            <div className="mt-2.5 flex items-center gap-3">
              <div className={`h-[3px] flex-1 ${dark ? "bg-white/15" : "bg-navy/10"}`}>
                <div
                  className={dark ? "h-full bg-white" : "h-full bg-blue"}
                  style={{ width: `${Math.max(share, 1.2)}%` }}
                />
              </div>
              <span
                className={`num w-10 shrink-0 text-right text-[0.7rem] ${dark ? "text-white/40" : "text-muted/80"}`}
              >
                {share.toFixed(0)}%
              </span>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
