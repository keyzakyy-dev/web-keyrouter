import { pageMeta } from "@/lib/seo";
import { Container, Eyebrow } from "@/components/ui";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { parseChangelog, type Entry } from "@/lib/changelog";

function inline(text: string): string {
  return text
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/`([^`]+)`/g, "<code>$1</code>");
}

type Block =
  | { type: "h4"; text: string }
  | { type: "p"; html: string }
  | { type: "ul"; items: string[] };

function EntryBody({ lines }: { lines: string[] }) {
  const blocks: Block[] = [];
  let curList: string[] | null = null;
  const flushList = () => {
    if (curList) {
      blocks.push({ type: "ul", items: curList });
      curList = null;
    }
  };

  lines.forEach((line) => {
    const trim = line.trim();
    if (!trim) return;
    if (trim.startsWith("## ")) {
      flushList();
      blocks.push({ type: "h4", text: trim.replace(/^##\s+/, "") });
      return;
    }
    if (trim.startsWith("- ")) {
      const body = trim.slice(2);
      const m = body.match(/^\*\*([^*]+)\*\*:\s*(.*)$/);
      const html = m
        ? `<span class="kr-chg-cat">${m[1]}</span> ${inline(m[2])}`
        : inline(body);
      (curList ??= []).push(html);
      return;
    }
    flushList();
    blocks.push({ type: "p", html: inline(trim) });
  });
  flushList();

  return (
    <div className="mt-4 space-y-4">
      {blocks.map((b, i) => {
        if (b.type === "h4") {
          return (
            <h4
              key={i}
              className="flex items-center gap-2 pt-1 text-xs font-semibold uppercase tracking-wider text-accent-300 first:pt-0"
            >
              <span className="h-px flex-1 bg-line" />
              {b.text}
            </h4>
          );
        }
        if (b.type === "ul") {
          return (
            <div key={i} className="space-y-2.5">
              {b.items.map((html, j) => (
                <div key={j} className="flex gap-2.5">
                  <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-slate-500" />
                  <p
                    className="min-w-0 flex-1 text-sm leading-relaxed text-slate-400"
                    dangerouslySetInnerHTML={{ __html: html }}
                  />
                </div>
              ))}
            </div>
          );
        }
        return (
          <p
            key={i}
            className="text-sm leading-relaxed text-slate-400"
            dangerouslySetInnerHTML={{ __html: b.html }}
          />
        );
      })}
    </div>
  );
}

export const metadata = pageMeta(
  "Changelog – Release Notes & Version History",
  "Release notes and version history for KeyRouter.",
  "/changelog/",
);

export default function ChangelogPage() {
  const entries = parseChangelog();
  return (
    <>
      <Nav />
      <main>
        <Container className="py-16">
          <Eyebrow>Changelog</Eyebrow>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-white md:text-4xl">
            What's new in KeyRouter
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-400">
            Generated from the repository's <code className="font-mono text-accent-300">CHANGELOG.md</code> at build time.
          </p>

          <div className="mt-10 max-w-3xl space-y-4">
            {entries.slice(0, 12).map((e) => (
              <details
                key={e.version}
                open={entries[0] === e}
                className="group rounded-2xl border border-line bg-ink-900/60"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-4">
                  <span className="flex items-baseline gap-3">
                    <span className="font-mono text-[15px] font-semibold text-white">{e.version}</span>
                    <span className="text-sm text-slate-500">{e.date}</span>
                  </span>
                  <span className="text-slate-500 transition-transform group-open:rotate-45">+</span>
                </summary>
                <div className="border-t border-line px-6 py-4">
                  <EntryBody lines={e.lines} />
                </div>
              </details>
            ))}
          </div>

          <p className="mt-8 text-sm text-slate-500">
            Showing the most recent releases. The full history lives in the{" "}
            <a
              href="https://github.com/keyzakyy-dev/keyrouter/blob/master/CHANGELOG.md"
              className="text-accent-300 underline underline-offset-2"
            >
              repository's CHANGELOG.md
            </a>
            .
          </p>
        </Container>
      </main>
      <Footer />
    </>
  );
}
