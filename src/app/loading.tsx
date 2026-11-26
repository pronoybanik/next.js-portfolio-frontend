const LoadingPage = () => {
  return (
    <main
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0d0e11] px-5 py-20 text-[#e3e2e6]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "radial-gradient(ellipse at 50% 40%, rgba(200, 242, 82, 0.1), transparent 55%), linear-gradient(rgba(200, 242, 82, 0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(200, 242, 82, 0.025) 1px, transparent 1px)",
          backgroundSize: "auto, 48px 48px, 48px 48px",
          maskImage:
            "radial-gradient(ellipse at center, black, transparent 78%)",
        }}
      />

      <section className="relative w-full max-w-[440px] rounded-[28px] border border-white/[0.08] bg-[#141519]/90 p-7 shadow-[0_24px_100px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-10">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#c8f252]/25 bg-[#c8f252]/[0.08] font-semibold tracking-tight text-[#c8f252]">
              PB
            </div>
            <div>
              <p className="text-sm font-semibold tracking-wide text-white">
                PRONOY BANIK
              </p>
              <p className="mt-0.5 text-[10px] uppercase tracking-[0.2em] text-[#85877c]">
                Portfolio
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-white/[0.07] bg-white/[0.03] px-3 py-1.5">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#c8f252]" />
            <span className="text-[9px] font-medium uppercase tracking-[0.16em] text-[#c5c9b0]">
              Loading
            </span>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="relative mx-auto my-12 flex h-28 w-28 items-center justify-center"
        >
          <div className="absolute inset-0 rounded-full border border-[#c8f252]/10" />
          <div className="absolute inset-[7px] animate-spin rounded-full border border-dashed border-[#c8f252]/25 [animation-duration:14s]" />
          <div className="absolute inset-[17px] animate-spin rounded-full border-2 border-[#343538] border-t-[#c8f252] [animation-duration:1.6s]" />
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#c8f252]/[0.08] text-sm font-semibold tracking-tight text-[#c8f252]">
            PB
          </div>
          <span className="absolute right-[12px] top-[15px] h-2 w-2 animate-pulse rounded-full bg-[#c8f252] shadow-[0_0_14px_rgba(200,242,82,0.8)]" />
        </div>

        <div className="text-center">
          <p className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#c8f252]">
            Just a moment
          </p>
          <h1 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-[28px]">
            Preparing your experience
          </h1>
          <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-[#a2a497]">
            Bringing the details together. The portfolio will be ready shortly.
          </p>
        </div>

        <div className="mt-9 flex items-center justify-between border-t border-white/[0.07] pt-5">
          <span className="text-[10px] uppercase tracking-[0.16em] text-[#85877c]">
            Building something thoughtful
          </span>
          <div aria-hidden="true" className="flex items-center gap-1">
            <span className="h-1 w-1 animate-pulse rounded-full bg-[#c8f252]" />
            <span className="h-1 w-1 animate-pulse rounded-full bg-[#c8f252]/70 [animation-delay:150ms]" />
            <span className="h-1 w-1 animate-pulse rounded-full bg-[#c8f252]/40 [animation-delay:300ms]" />
          </div>
        </div>
      </section>
    </main>
  );
};

export default LoadingPage;
