import { pageMeta } from "@/lib/seo";
const FAQS = [
  {
    q: "Do I need an account or cloud service?",
    a: "No. KeyRouter is self-hosted and free. No signup, no cloud lock-in. Your keys and traffic stay on the machine where you run it.",
  },
  {
    q: "Which tools does it work with?",
    a: "Any tool that speaks the OpenAI or Claude API: Claude Code, Codex, Cursor, Gemini CLI, OpenCode, Cline, and more.",
  },
  {
    q: "How much can I save?",
    a: "RTK Token Saver typically cuts input tokens by 20–40% per request by compressing tool output. Actual savings depend on your workload.",
  },
  {
    q: "Does it use my existing subscriptions?",
    a: "Yes. Connect the providers you already pay for, and KeyRouter uses them first, then falls back to cheaper and free tiers when quota runs out.",
  },
  {
    q: "What is the default port?",
    a: "The server listens on port 20131 by default (configurable via PORT). The dev server runs on 20127.",
  },
  {
    q: "Is the default password safe?",
    a: "No, change the initial password at first login and set a strong JWT_SECRET before exposing the service beyond localhost.",
  },
  {
    q: "Where is my data stored?",
    a: "In a local SQLite database under ~/.keyrouter (or your DATA_DIR). There is no KeyRouter cloud.",
  },
  {
    q: "Can I share it with my team?",
    a: "Yes. Run it on a server and use `npx keyrouter connect` to configure each teammate's tools. Per-key limits let you share access safely.",
  },
];

export const metadata = pageMeta(
  "FAQ – Pricing, Providers, Privacy & Self-hosting",
  "Frequently asked questions about KeyRouter: pricing, self-hosting, providers and privacy.",
  "/docs/faq/",
);

const FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a },
  })),
};

export default function FaqPage() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSON_LD) }}
      />
      <h1 className="text-3xl font-bold tracking-tight text-white">FAQ</h1>
      <p className="mt-4 text-lg text-slate-400">
        Common questions, answered directly.
      </p>

      <div className="mt-8 divide-y divide-line border-y border-line">
        {FAQS.map((f) => (
          <details key={f.q} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-[15px] font-medium text-slate-200">
              {f.q}
              <span className="text-slate-500 transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
