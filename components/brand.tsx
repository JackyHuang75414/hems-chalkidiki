export function Logo({
  className = "",
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  const field = tone === "dark" ? "#ffffff" : "var(--color-navy)";
  const cross = tone === "dark" ? "var(--color-blue)" : "#ffffff";

  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className} fill="none">
      <rect width="32" height="32" rx="7" fill={field} />
      <path d="M4 16h24" stroke={cross} strokeOpacity=".25" strokeWidth="1.5" />
      <path d="M16 6v14" stroke={cross} strokeWidth="4" strokeLinecap="round" />
      <path d="M11 11.2h10" stroke={cross} strokeWidth="4" strokeLinecap="round" />
      <circle cx="16" cy="24.5" r="2.6" fill={cross} />
    </svg>
  );
}

export function Wordmark({ dark = false }: { dark?: boolean }) {
  return (
    <span className="flex items-baseline gap-2 leading-none">
      <span
        className={`text-[0.95rem] font-semibold tracking-[-0.01em] ${dark ? "text-white" : "text-navy"}`}
      >
        HEMS
      </span>
      <span className={`font-serif text-[1.05rem] italic ${dark ? "text-white/60" : "text-muted"}`}>
        Chalkidiki
      </span>
    </span>
  );
}
