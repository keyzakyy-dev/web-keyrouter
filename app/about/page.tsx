import { pageMeta } from "@/lib/seo";
import { Container, Eyebrow, Card } from "@/components/ui";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

export const metadata = pageMeta(
  "About KeyRouter – Open-source Self-hosted AI Router",
  "Learn about KeyRouter, the self-hosted AI gateway that unifies 40+ providers behind one OpenAI/Claude-compatible endpoint.",
  "/about/",
);

export default function AboutPage() {
  return (
    <>
      <Nav />
      <main>
        <Container className="py-16">
          <Eyebrow>About</Eyebrow>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-white md:text-4xl">
            KeyRouter is a small, self-hosted project
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-400">
            It is free, open source, and designed for developers who'd rather spend money on
            AI they actually use than on plumbing.
          </p>

          <div className="mt-12 space-y-6">
            <Card className="p-6">
              <h2 className="text-lg font-semibold text-white">What it is</h2>
              <p className="mt-3 leading-relaxed text-slate-400">
                KeyRouter is a router for AI coding tools. It sits between tools like Claude
                Code, Codex and Cursor and the AI providers you subscribe to, giving you one
                endpoint, automatic fallback, and token savings. The dashboard runs on your
                own machine or server; there is no cloud account.
              </p>
            </Card>

            <Card className="p-6">
              <h2 className="text-lg font-semibold text-white">License</h2>
              <p className="mt-3 leading-relaxed text-slate-400">
                KeyRouter is released under the{" "}
                <a href="https://github.com/keyzakyy-dev/keyrouter/blob/master/LICENSE" className="text-accent-300 underline underline-offset-2">
                  MIT License
                </a>
                . You can use it, modify it, and redistribute it freely.
              </p>
            </Card>

            <Card className="p-6">
              <h2 className="text-lg font-semibold text-white">Acknowledgments & attribution</h2>
              <p className="mt-3 leading-relaxed text-slate-400">
                KeyRouter is a derivative and rebrand of{" "}
                <a href="https://github.com/decolua/9router" className="text-accent-300 underline underline-offset-2">9Router</a>{" "}
                by{" "}
                <a href="https://github.com/decolua" className="text-accent-300 underline underline-offset-2">decolua</a>
                , with ideas from{" "}
                <a href="https://github.com/giienew/9router-pro" className="text-accent-300 underline underline-offset-2">9Router Pro</a>{" "}
                by{" "}
                <a href="https://github.com/giienew" className="text-accent-300 underline underline-offset-2">Gienetic</a>
                . Both are released under the MIT license. The original copyright notice and license
                terms are preserved in the project's LICENSE file.
              </p>
              <p className="mt-3 leading-relaxed text-slate-400">
                The token-saving pipeline builds on ideas from several open-source projects:
              </p>
              <ul className="mt-3 space-y-2 text-slate-400">
                <li>
                  <a href="https://github.com/rtk-ai/rtk" className="text-accent-300 underline underline-offset-2">RTK</a>{" "}
, a Rust token saver whose compression approach inspired the JavaScript
                  implementation in KeyRouter.
                </li>
                <li>
                  <a href="https://github.com/router-for-me/CLIProxyAPI" className="text-accent-300 underline underline-offset-2">CLIProxyAPI</a>{" "}
, the original Go implementation that inspired this JavaScript port.
                </li>
              </ul>
              <p className="mt-4 text-sm text-slate-500">
                Many thanks to their authors.
              </p>
            </Card>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
