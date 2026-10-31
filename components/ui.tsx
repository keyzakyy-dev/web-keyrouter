export function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[80rem] px-5 ${className}`}>
      {children}
    </div>
  );
}

export function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full border border-line bg-ink-800/60 pl-2.5 pr-3.5 py-1 text-xs font-medium uppercase tracking-wider text-accent-300 ${className}`}>
      <span className="size-1.5 rounded-full bg-accent-500" />
      {children}
    </span>
  );
}

export function Card({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-2xl border border-line bg-ink-900/60 ${className}`}
    >
      {children}
    </div>
  );
}
