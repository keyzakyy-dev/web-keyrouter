import { Container, Eyebrow } from "@/components/ui";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { parseChangelog, type Entry } from "@/lib/changelog";

function inline(text: string): string {
  return text
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/`([^`]+)`/g, "<code>$1</code>");
}

function EntryBody({ lines }: { lines: string[] }) {
  const body: React.ReactNode[] = [];
  let sub: React.ReactNode | null = null;
  lines.forEach((line, i) => {
    const trim = line.trim();
    if (!trim) return;
    if (trim.startsWith("## ")) {
      sub = (
        <h4 key={`h${i}`} className="mt-4 text-xs font-semibold uppercase tracking-wider text-accent-300">
          {trim.replace(/^##\s+/, "")}
        </h4>
      );
      body.push(sub);
      return;
    }
    body.push(
      <p
        key={i}
        className="text-sm leading-relaxed text-slate-400"
        dangerouslySetInnerHTML={{ __html: inline(trim.replace(/^-\s+/, "")) }}
      />
    );
  });
  return <div className="mt-3 space-y-1.5">{body}</div>;
}

export const metadata = {
  title: "Changelog",
  description: "Release notes and version history for KeyRouter.",
  alternates: { canonical: "https://router.keyzakyy.com/changelog/" },
};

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
