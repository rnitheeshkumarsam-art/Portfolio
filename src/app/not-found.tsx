import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#211710] px-6 text-center text-[#F5EFE3]">
      <div className="glass-panel max-w-md rounded-3xl border border-[#D4AF37]/30 p-8 sm:p-10">
        <p className="font-mono text-xs tracking-[0.25em] text-[#D4AF37] uppercase">
          404 // Route Not Found
        </p>
        <h1 className="mt-3 font-[family-name:var(--font-space)] text-3xl font-bold text-[#F5EFE3]">
          Page Not Available
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#BDB09C]">
          The requested page does not exist. Return to R. Nitheesh Kumar&apos;s
          AI &amp; ML Engineering portfolio.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#D4AF37] px-6 py-3 text-sm font-semibold text-[#211710] transition hover:bg-[#E8D5A3]"
        >
          Back to Portfolio
        </Link>
      </div>
    </main>
  );
}
