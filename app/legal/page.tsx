import { Container, Eyebrow, Card } from "@/components/ui";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

export const metadata = {
  title: "Legal",
  description: "Legal: MIT license, terms and attribution for KeyRouter.",
  alternates: { canonical: "https://router.keyzakyy.com/legal/" },
};

export default function LegalPage() {
  return (
    <>
      <Nav />
      <main>
        <Container className="py-16">
          <Eyebrow>Legal</Eyebrow>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-white md:text-4xl">
            Disclaimer & privacy
          </h1>

          <div className="mt-12 space-y-6">
            <Card className="p-6">
              <h2 className="text-lg font-semibold text-white">No affiliation</h2>
              <p className="mt-3 leading-relaxed text-slate-400">
                KeyRouter is an independent, open-source project. It is not affiliated with,
                endorsed by, or connected to any of the AI providers or coding tools it works
                with, including Anthropic, OpenAI, Google, Cursor, and others. Mentioned
                product names are trademarks of their respective owners and are used only for
                the purpose of describing compatibility.
              </p>
            </Card>

            <Card className="p-6">
              <h2 className="text-lg font-semibold text-white">Third-party terms of service</h2>
              <p className="mt-3 leading-relaxed text-slate-400">
                KeyRouter helps you route requests to AI providers you have accounts with. You
                are responsible for complying with each provider's terms of service when
                using your accounts through third-party tools. Terms differ by provider, review them before connecting paid subscriptions.
              </p>
            </Card>

            <Card className="p-6">
              <h2 className="text-lg font-semibold text-white">Privacy</h2>
              <p className="mt-3 leading-relaxed text-slate-400">
                KeyRouter itself stores your keys and request data locally, in a SQLite
                database on the machine where you run it. It is self-hosted by design, there
                is no KeyRouter cloud service.
              </p>
              <p className="mt-3 leading-relaxed text-slate-400">
                This website is a static site. It does not set tracking cookies or collect
                personal data. We may use a privacy-first analytics service (such as Umami or
                Plausible) that runs without cookies and logs no personal information, only
                aggregate page views and events like copying an install command. Our hosting
                provider's standard access logs may record IP addresses for security purposes.
              </p>
            </Card>

            <Card className="p-6">
              <h2 className="text-lg font-semibold text-white">No warranty</h2>
              <p className="mt-3 leading-relaxed text-slate-400">
                KeyRouter is provided "as is" under the MIT License, without warranty of any
                kind. Token savings and performance vary by workload. Verify behavior on your
                own workloads before relying on it in production.
              </p>
            </Card>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
