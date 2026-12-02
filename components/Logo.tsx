import Link from "next/link";
import { KEYROUTER_VERSION } from "@/lib/version";

// Brand glyph = Material "route" path, copied verbatim from the
// keyrouter repo's public/favicon.svg + public/icons/icon-192.svg.
const ROUTE_PATH =
  "M19 15.18V7c0-2.21-1.79-4-4-4s-4 1.79-4 4v10c0 1.1-.9 2-2 2s-2-.9-2-2V8.82C8.16 8.4 9 7.3 9 6c0-1.66-1.34-3-3-3S3 4.34 3 6c0 1.3.84 2.4 2 2.82V17c0 2.21 1.79 4 4 4s4-1.79 4-4V7c0-1.1.9-2 2-2s2 .9 2 2v8.18A2.996 2.996 0 0 0 18 21c1.66 0 3-1.34 3-3 0-1.3-.84-2.4-2-2.82zM6 7c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1zm12 12c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z";

export function Logo({
  className = "",
  showVersion = true,
  showIcon = true,
  showBox = true,
  showText = true,
  boxSize = 9,
}: {
  className?: string;
  showVersion?: boolean;
  showIcon?: boolean;
  showBox?: boolean;
  showText?: boolean;
  boxSize?: number;
}) {
  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-2.5 ${className}`}
      aria-label="KeyRouter home"
    >
      {showIcon &&
        (showBox ? (
          <span
            className="kr-logo-box grid shrink-0 place-items-center rounded-[10px] shadow-[var(--shadow-warm)] transition-transform duration-150 group-hover:scale-[1.04]"
            style={{ width: boxSize * 4, height: boxSize * 4 }}
          >
            <svg width={boxSize * 2.6} height={boxSize * 2.6} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="kr-logo-glyph">
              <path d={ROUTE_PATH} />
            </svg>
          </span>
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="shrink-0 text-accent-300">
            <path d={ROUTE_PATH} />
          </svg>
        ))}
      {showText && (
        <span className="flex flex-col leading-tight">
          {showVersion && (
            <span className="font-mono text-[10px] uppercase tracking-wider text-slate-500">
              {KEYROUTER_VERSION}
            </span>
          )}
        </span>
      )}
    </Link>
  );
}
