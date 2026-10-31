import { CopyButton } from "./CopyButton";

export function CodeBlock({
  code,
  lang,
  title,
}: {
  code: string;
  lang?: string;
  title?: string;
}) {
  return (
    <figure className="group overflow-hidden rounded-xl border border-line bg-ink-900">
      {(title || lang) && (
        <figcaption className="flex items-center justify-between border-b border-line bg-ink-800/60 px-4 py-2">
          <span className="text-xs text-slate-400">{title ?? lang}</span>
          <CopyButton text={code} label={`Copy ${title ?? lang ?? "code"}`} />
        </figcaption>
      )}
      <pre className="scroll-thin overflow-x-auto p-4 text-[13px] leading-relaxed text-slate-300">
        <code className="font-mono">{code}</code>
      </pre>
      {!title && !lang && (
        <div className="absolute right-3 top-3 opacity-0 transition-opacity group-hover:opacity-100">
          <CopyButton text={code} />
        </div>
      )}
    </figure>
  );
}
