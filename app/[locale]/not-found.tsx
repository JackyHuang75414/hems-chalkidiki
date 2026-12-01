import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap flex min-h-[60vh] flex-col justify-center py-24">
      <p className="eyebrow text-blue">404</p>
      <h1 className="mt-4 font-serif text-[2.4rem] font-light leading-tight">
        This page does not exist.
      </h1>
      <p className="mt-4 max-w-md text-[0.95rem] leading-relaxed text-muted">
        The page you asked for is not part of the site. Start from the mission page instead.
      </p>
      <Link
        href="/en"
        className="mt-8 inline-flex w-fit items-center gap-2 rounded-[3px] bg-blue px-5 py-3 text-[0.88rem] font-semibold text-white hover:bg-blue-deep"
      >
        Back to the mission
      </Link>
    </div>
  );
}
