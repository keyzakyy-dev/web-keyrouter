import { Logo } from "./Logo";


export function Footer() {
  return (
    <footer className="relative mt-auto overflow-hidden bg-[linear-gradient(to_bottom,transparent,color-mix(in_srgb,var(--color-ink-900)_40%,transparent)_18%,color-mix(in_srgb,var(--color-ink-900)_40%,transparent)_82%,transparent)]">
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 left-1/2 h-64 w-2/3 -translate-x-1/2 rounded-full bg-accent-500/[0.04] blur-3xl" />

      <div className="relative mx-auto max-w-[80rem] px-5 py-16">
        <div className="flex flex-col items-center text-center">
          <div className="flex items-center gap-3">
            <Logo showVersion={false} boxSize={14} />
            <span className="text-2xl font-display font-semibold tracking-tight text-white">
              KeyRouter Proxy
            </span>
          </div>
          <p className="mt-5 max-w-md text-[15px] leading-relaxed text-slate-400">
            One endpoint. Every AI you already pay for. Zero wasted tokens.
          </p>
          <a
            href="https://github.com/keyzakyy-dev/keyrouter"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-2 rounded-full border border-line/60 bg-ink-950/60 px-5 py-2.5 text-sm font-display font-semibold text-slate-300 backdrop-blur-md transition-colors hover:border-accent-500/40 hover:text-accent-300"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
            </svg>
            GitHub
          </a>
        </div>

        <div className="mt-16 flex flex-col items-center gap-4 border-t border-line/60 pt-7 md:flex-row md:items-center md:justify-between">
          <p className="max-w-2xl text-xs leading-relaxed text-slate-400">
            Derivative of{" "}
            <a
              href="https://github.com/decolua/9router"
              className="rounded text-slate-400 underline decoration-line underline-offset-2 transition-colors hover:text-accent-300"
            >
              9Router
            </a>{" "}
            (decolua), MIT licensed. Token-saving ideas build on{" "}
            <a href="https://github.com/rtk-ai/rtk" className="rounded text-slate-400 underline underline-offset-2 transition-colors hover:text-accent-300">RTK</a>{" "}
            and{" "}
            <a href="https://github.com/router-for-me/CLIProxyAPI" className="rounded text-slate-400 underline underline-offset-2 transition-colors hover:text-accent-300">CLIProxyAPI</a>.
          </p>
          <p className="shrink-0 rounded-full border border-line/60 bg-ink-950/60 px-3 py-1 text-xs text-slate-400 backdrop-blur-md">
            © {new Date().getFullYear()} KeyRouter
          </p>
        </div>
      </div>
    </footer>
  );
}
