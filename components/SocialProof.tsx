// Server component: fetches live stats at build time (static export).
async function getGitHubStars(): Promise<number | null> {
  try {
    const res = await fetch("https://api.github.com/repos/keyzakyy-dev/keyrouter", {
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!res.ok) return null;
    const data = await res.json();
    return typeof data.stargazers_count === "number" ? data.stargazers_count : null;
  } catch {
    return null;
  }
}

export async function SocialProof() {
  const stars = await getGitHubStars();

  // ponytail: npm package "keyrouter" is not published yet, so weekly
  // downloads are omitted until the package exists. Add here when it does.
  return (
    <div className="flex animate-appear flex-wrap items-center justify-center gap-2 text-sm" style={{ animationDelay: "500ms" }}>
      <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-ink-800/60 px-3.5 py-1.5 text-slate-300">
        <span className="material-symbols-outlined text-[15px] leading-none text-accent-300">verified_user</span>
        <span>
          <span className="font-medium text-accent-300">MIT</span> licensed
        </span>
      </span>
      {stars !== null && (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-ink-800/60 px-3.5 py-1.5 text-slate-300">
          <span className="material-symbols-outlined text-[15px] leading-none text-accent-300">star</span>
          <span>
            <span className="font-medium text-white">{stars}</span> GitHub stars
          </span>
        </span>
      )}
      <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-ink-800/60 px-3.5 py-1.5 text-slate-300">
        <span className="material-symbols-outlined text-[15px] leading-none text-accent-300">cloud_off</span>
        <span>
          <span className="font-medium text-accent-300">No account</span> · self-hosted
        </span>
      </span>
    </div>
  );
}
