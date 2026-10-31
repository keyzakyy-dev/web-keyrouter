"use client";

import { useState } from "react";
import { CodeBlock } from "./CodeBlock";

type ToolId = "claude-code" | "codex" | "cursor" | "cline" | "gemini" | "opencode";

const ENDPOINT = "http://localhost:20131/v1";
const KEY_PLACEHOLDER = "<your-keyrouter-api-key>";
const MODEL = "kr/claude-sonnet-4.5";

const TOOLS: { id: ToolId; name: string; code: string }[] = [
  {
    id: "claude-code",
    name: "Claude Code",
    code: `ANTHROPIC_BASE_URL=${ENDPOINT}
ANTHROPIC_AUTH_TOKEN=${KEY_PLACEHOLDER}
ANTHROPIC_MODEL=${MODEL}`,
  },
  {
    id: "codex",
    name: "Codex",
    code: `CODEX_API_BASE=${ENDPOINT}
CODEX_API_KEY=${KEY_PLACEHOLDER}
CODEX_MODEL=${MODEL}`,
  },
  {
    id: "cursor",
    name: "Cursor",
    code: `{
  "apiBase": "${ENDPOINT}",
  "apiKey": "${KEY_PLACEHOLDER}",
  "model": "${MODEL}"
}`,
  },
  {
    id: "cline",
    name: "Cline",
    code: `CLINE_API_PROVIDER=openai
CLINE_OPENAI_BASE_URL=${ENDPOINT}
CLINE_OPENAI_API_KEY=${KEY_PLACEHOLDER}`,
  },
  {
    id: "gemini",
    name: "Gemini CLI",
    code: `GEMINI_API_KEY=${KEY_PLACEHOLDER}
GEMINI_BASE_URL=${ENDPOINT}`,
  },
  {
    id: "opencode",
    name: "OpenCode",
    code: `{
  "provider": {
    "keyrouter": {
      "options": {
        "baseURL": "${ENDPOINT}",
        "apiKey": "${KEY_PLACEHOLDER}"
      }
    }
  }
}`,
  },
];

export function ToolConfigurator() {
  const [toolId, setToolId] = useState<ToolId>("claude-code");
  const tool = TOOLS.find((t) => t.id === toolId)!;

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Choose your tool">
        {TOOLS.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setToolId(t.id)}
            aria-pressed={toolId === t.id}
            className={`rounded-full border px-4 py-1.5 text-sm font-medium transition-colors ${
              toolId === t.id
                ? "border-accent-500/60 bg-ink-800 text-accent-300"
                : "border-line text-slate-400 hover:text-slate-200"
            }`}
          >
            {t.name}
          </button>
        ))}
      </div>
      <div className="mt-4">
        <CodeBlock code={tool.code} lang="bash" title={`${tool.name} config`} />
      </div>
      <p className="mt-3 text-xs text-slate-500">
        Exact field names vary by tool version, these are the common ones. Replace{" "}
        <code className="font-mono text-slate-400">{KEY_PLACEHOLDER}</code> with the API key
        from your dashboard.
      </p>
    </div>
  );
}
