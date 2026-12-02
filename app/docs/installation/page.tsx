import { pageMeta } from "@/lib/seo";
import { Code, FolderGit2, Layers } from "lucide-react";
import { CodeBlock } from "@/components/CodeBlock";

export const metadata = pageMeta(
  "Install KeyRouter – npx, npm, Docker or Source",
  "Install KeyRouter: npx, npm global, Docker, or prebuilt binaries.",
  "/docs/installation/",
);

export default function InstallationPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold tracking-tight text-white">Installation</h1>
      <p className="mt-4 text-lg text-slate-400">
        Three ways to run KeyRouter. The dashboard serves on port{" "}
        <code className="font-mono text-accent-300">20131</code> by default.
      </p>

      <div className="mt-10 space-y-14">
        <section>
          <h2 className="flex items-center gap-2.5 text-xl font-semibold text-white">
            <Code size={20} strokeWidth={1.75} aria-hidden="true" className="shrink-0 text-accent-300" />
            npm (recommended for desktop)
          </h2>
          <p className="mt-2 leading-relaxed text-slate-400">
            Install the global CLI and run it. Or run directly without installing anything.
          </p>
          <div className="mt-4 space-y-3">
            <CodeBlock code={`npm install -g keyrouter\nkeyrouter`} lang="bash" title="Install and run" />
            <CodeBlock code={`npx keyrouter`} lang="bash" title="Run directly" />
          </div>
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            The dashboard opens at <code className="font-mono text-accent-300">http://localhost:20131</code>.
            Add <code className="font-mono text-slate-300">--port 8080</code> for a custom port, or{" "}
            <code className="font-mono text-slate-300">--no-browser</code> to skip opening the browser.
          </p>
        </section>

        <section>
          <h2 className="flex items-center gap-2.5 text-xl font-semibold text-white">
            <Layers size={20} strokeWidth={1.75} aria-hidden="true" className="shrink-0 text-accent-300" />
            Docker (server / VPS)
          </h2>
          <p className="mt-2 leading-relaxed text-slate-400">
            Published images are available on Docker Hub and GHCR for amd64 and arm64.
            Mount <code className="font-mono text-slate-300">$HOME/.keyrouter</code> to persist data.
          </p>
          <div className="mt-4">
            <CodeBlock
              code={`docker run -d --name keyrouter \\
  -p 20131:20131 \\
  -v "$HOME/.keyrouter:/app/data" \\
  -e DATA_DIR=/app/data \\
  keyzakyy/keyrouter:latest`}
              lang="bash"
              title="docker run"
            />
          </div>
        </section>

        <section>
          <h2 className="flex items-center gap-2.5 text-xl font-semibold text-white">
            <FolderGit2 size={20} strokeWidth={1.75} aria-hidden="true" className="shrink-0 text-accent-300" />
            From source
          </h2>
          <div className="mt-4">
            <CodeBlock
              code={`git clone https://github.com/keyzakyy-dev/keyrouter.git
cd keyrouter
cp .env.example .env
npm install
npm run build
npm run start`}
              lang="bash"
              title="build from source"
            />
          </div>
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            The dev server runs on port <code className="font-mono text-accent-300">20127</code>; the
            production server runs on the configured <code className="font-mono text-slate-300">PORT</code>{" "}
            (<code className="font-mono text-slate-300">20131</code> by default).
          </p>
        </section>
      </div>
    </div>
  );
}
