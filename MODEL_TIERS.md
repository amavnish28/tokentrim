# Model Tier Classifications & Quality Evidence

This document defines TokenTrim's three catalog tiers (`flagship`, `mid-tier`, and `budget`), explains why **price tier is not automatically a quality ranking**, and separates **verified provider evidence** from **author classification judgment**.

---

## Tier Definitions

| Tier | Intended Role | Typical Workload Fit |
| :--- | :--- | :--- |
| **`flagship`** | Highest capability ceiling within a provider's active lineup | Complex multi-step reasoning, long-horizon agentic coding, research synthesis, high-stakes accuracy |
| **`mid-tier`** | Balanced capability, latency, and unit cost | Everyday production chat, RAG/Q&A, code generation, structured extraction, moderate agentic workflows |
| **`budget`** | Lowest-cost and/or lowest-latency option for high-volume tasks | Classification, routing, triage, short summarization, latency-sensitive real-time UX |

---

## Why Price Tier Is Not Automatically a Quality Ranking

1. **Cross-provider price compression & architectural efficiency:** Mixture-of-Experts (MoE) routing and hardware/quantization optimization allow some models to achieve high benchmark scores at much lower per-token prices than older or dense models.
   - *Verified example:* **Mistral Large 4** is Mistral's flagship 1T-parameter MoE model (52B active parameters) priced at **$0.70 / $2.10** per 1M tokens — lower than several mid-tier proprietary models (e.g., Anthropic's `claude-sonnet-5-5` at $2.00 / $10.00 or OpenAI's `gpt-6.2-sol` at $2.00 / $10.00), yet it is Mistral's top capability tier.
   - *Verified example:* **DeepSeek-V4-Pro** ($1.32 / $3.96 Peak) is priced below Western flagship tiers ($4.00–$8.00 input) while achieving **80.6% on SWE-bench Verified** in reported evaluations.
   - *Verified example:* **OpenAI GPT-OSS 20B** on Groq ($0.17 / $0.36 per 1M tokens) is classified as `budget` by unit cost and parameter size, yet achieves **98.7% on AIME 2025 (with tools)** and **85.3% on MMLU** per Groq's model documentation.
2. **Task-specific suitability matters more than price:** A `budget` or `mid-tier` model can match a `flagship` model on well-scoped classification, extraction, or bounded coding tasks while reducing token spend and latency. Conversely, higher price does not guarantee better performance on a specific domain (e.g., multimodal vision vs. text-only reasoning, or strict latency constraints).
3. **Enterprise pricing visibility:** Models listed as "Contact Sales" (such as Groq's `llama-3.3-70b-versatile`) lack a public per-token price entirely, making it impossible to infer quality from price.

---

## Provider-by-Provider Breakdown: Verified Evidence vs. Judgment

### 1. OpenAI
- **Documentation & System Cards:**
  - Pricing & specs: <https://developers.openai.com/api/docs/pricing>
  - OpenAI announcements / system cards: <https://openai.com> (GPT-6.3 Astra, GPT-6.2 Sol, GPT-6 Luna)
- **Verified Evidence:**
  - `gpt-6.3-astra`: Positioned as OpenAI's flagship reasoning model with 1,050,000 context window; OpenAI reports higher scores than Gemini 4 Neon and Claude Fable 5.2 on *Terminal-Bench 4.1*, and strong results on *Vals Index v2.3*, *AA Intelligence Index v5.0.2*, *FrontierCode-AA 2.0*, and *Terminal-Bench-Science 0.1*.
  - `gpt-6.2-sol`: OpenAI reports *OSWorld 2.0 (Offline)* scores competitive with Claude Opus 5 at medium effort, tuned for everyday multi-step workflows and coding.
  - `gpt-6.1-terra`: Positioned between `gpt-6.2-sol` and `gpt-6-luna` at $1.00/$5.00 per 1M tokens.
  - `gpt-6-luna`: Designed for high-volume, real-time applications (including GPT-Live voice infrastructure) and evaluated on production safety and HealthBench clinician standards.
- **Author Judgment:**
  - Assigned `gpt-6.3-astra` to `flagship`, `gpt-6.2-sol` and `gpt-6.1-terra` to `mid-tier`, and `gpt-6-luna` to `budget` based on OpenAI's stated positioning and capability-to-cost hierarchy within the GPT-6 family.

### 2. Anthropic
- **Documentation & Release Notes:**
  - Models & pricing: <https://platform.claude.com/docs/en/about-claude/pricing> and <https://platform.claude.com/docs/en/about-claude/models/overview>
  - Anthropic model announcements: <https://www.anthropic.com>
- **Verified Evidence:**
  - `claude-fable-5-2` (released Nov 9, 2026): Anthropic states it outperforms Opus 5.5 on nearly all tested evaluations (including **49.1%** on *FrontierCode 2.0* at Xhigh effort) and is built for long-horizon technical work and orchestrating large subagent fleets.
  - `claude-opus-5-5` (released Sept 22, 2026): Anthropic positions Opus 5.5 as its strongest daily-driver model for complex coding and knowledge work, leading automated behavioral safety audits against prompt injection.
  - `claude-sonnet-5-5` (released Sept 28, 2026): Anthropic reports **70.6%** on *Terminal-Bench 4.0* and two points below Opus 5.5 on *GDPval-AA*, with 30%+ faster generation than Sonnet 5.
  - `claude-haiku-5-5` (released Oct 7, 2026): Anthropic describes Haiku 5.5 as its fastest, lowest-cost small model for high-volume, latency-sensitive routing, classification, and support tasks.
- **Author Judgment:**
  - Both `claude-fable-5-2` and `claude-opus-5-5` are placed in `flagship` because both serve top-tier frontier/agentic workloads; `claude-sonnet-5-5` is placed in `mid-tier` as the everyday speed/intelligence balance; `claude-haiku-5-5` is placed in `budget`.

### 3. Google Gemini
- **Documentation & Announcements:**
  - Pricing & models: <https://ai.google.dev/gemini-api/docs/pricing>
  - Google & DeepMind model publications: <https://blog.google> and <https://deepmind.google>
- **Verified Evidence:**
  - `gemini-4-carbon`: Described by Google as its highest-reasoning flagship for complex long-horizon projects, deep research, and cybersecurity/coding.
  - `gemini-4-neon`: Described as a balanced model adapted from Carbon for complex engineering and science workflows with lean token usage.
  - `gemini-4-hydrogen`: Described as a fast, cost-efficient model tuned for everyday tasks and routine agentic workflows.
  - `gemini-3.5-flash-lite`: Positioned in Gemini API pricing docs as the lowest-cost lightweight Flash-Lite tier ($0.30 / $2.50 per 1M).
- **Author Judgment:**
  - Assigned `gemini-4-carbon` to `flagship`, `gemini-4-neon` and `gemini-4-hydrogen` to `mid-tier`, and `gemini-3.5-flash-lite` to `budget`. Note that within `mid-tier`, `gemini-4-neon` targets heavier engineering tasks while `gemini-4-hydrogen` targets faster everyday workflows.

### 4. Mistral
- **Documentation & Releases:**
  - Pricing & model docs: <https://docs.mistral.ai/inference/pricing> and <https://docs.mistral.ai/getting-started/models/>
  - Model announcements: <https://mistral.ai>
- **Verified Evidence:**
  - `mistral-large-latest` (**Mistral Large 4**): 1T-parameter natively multimodal MoE (~52B active parameters, 1M context). Mistral reports top/matching open-weight performance on *FrontierCode*, *Terminal-Bench*, *Artificial Analysis Coding Agent Index*, *Harvey's Legal Agent*, and *FinWorkBench*.
  - `mistral-small-latest` (**Mistral Small 4**): 119B total / 6.5B active MoE (256K context) unifying instruct, reasoning, and coding. Mistral reports ~0.72 on *Artificial Analysis LCR* with 3–4x fewer output characters than comparable open models, plus *LiveCodeBench* gains with ~20% fewer output tokens.
  - **Ministral 3 (8B & 3B)** (`ministral-8b-latest`, `ministral-3b-latest`): Dense compact models with native image understanding for edge/low-latency deployments. (Mistral also notes the 14B reasoning variant reaches ~85% on AIME '25.)
- **Author Judgment:**
  - Assigned `mistral-large-latest` to `flagship`, `mistral-small-latest` to `mid-tier`, and `ministral-8b-latest` / `ministral-3b-latest` to `budget`. Mistral Large 4's low unit price ($0.70/$2.10) is a prime example of why price alone does not indicate a lower capability tier.

### 5. DeepSeek
- **Documentation & Releases:**
  - Models & pricing: <https://api-docs.deepseek.com/quick_start/pricing>
  - Release changelog: <https://api-docs.deepseek.com/news>
- **Verified Evidence:**
  - `deepseek-v4-pro` (`DeepSeek-V4-Pro-0813`): MoE architecture (~1.6T total / 49B active parameters), 1M context window, thinking & non-thinking modes, text-only (no vision). Reported evaluations include **80.6% on SWE-bench Verified** and strong open-weight performance on *MMLU-Pro*.
  - `deepseek-flash` (`DeepSeek-V4.1-Flash-1214`): Smaller MoE footprint (V4-Flash baseline: 284B total / 13B active parameters), 1M context window, native vision/multimodal support, parallel tool calls, and Computer Use improvements.
  - Only two active canonical API models are published on `api-docs.deepseek.com/quick_start/pricing` as of `2026-12-16` (legacy `deepseek-chat` and `deepseek-reasoner` were retired July 24, 2026).
- **Author Judgment:**
  - Assigned `deepseek-v4-pro` to `flagship` and `deepseek-flash` to `budget`. Notably, `deepseek-flash` also handles mid-tier multimodal/vision workloads because DeepSeek does not publish a separate mid-tier model, and vision is currently supported on `deepseek-flash` rather than `deepseek-v4-pro`.

### 6. Groq
- **Documentation:**
  - Models & specs: <https://console.groq.com/docs/models>
- **Verified Evidence:**
  - `qwen/qwen3.8-27b`: 27B multimodal (vision + text) model with thinking/instruct modes, 131,072 context window, and ~450 tokens/sec throughput reported on Groq.
  - `openai/gpt-oss-120b`: 120B total / 5.1B active MoE model running at ~500 tokens/sec on Groq; Groq's model card reports **90.0% on MMLU**, **62.4% on SWE-Bench Verified**, **57.6% on HealthBench Realistic**, and **81.3% on MMMLU**.
  - `llama-3.3-70b-versatile`: 70B dense production model running at ~280 tokens/sec (131,072 context window), listed as Enterprise / Contact Sales.
  - `openai/gpt-oss-20b`: 20B open-weight model running at ~1,000 tokens/sec on Groq; Groq's model card reports **85.3% on MMLU**, **60.7% on SWE-Bench Verified**, **98.7% on AIME 2025 (with tools)**, and **75.7% on MMMLU**.
  - `llama-3.1-8b-instant`: 8B production model running at ~560 tokens/sec (131,072 context window), listed as Enterprise / Contact Sales.
- **Author Judgment:**
  - Assigned `qwen/qwen3.8-27b` to `flagship` within Groq's publicly priced catalog (highest per-token price and multimodal reasoning capabilities), `openai/gpt-oss-120b` and `llama-3.3-70b-versatile` to `mid-tier`, and `openai/gpt-oss-20b` and `llama-3.1-8b-instant` to `budget`. Because Groq hosts open-weight models from multiple upstream labs (Alibaba Qwen, OpenAI GPT-OSS, Meta Llama), capability profiles do not strictly correlate with parameter count or price (e.g., `openai/gpt-oss-20b` posts higher AIME 2025 math scores with tools than many larger dense models, while `qwen/qwen3.8-27b` provides multimodal vision that `gpt-oss-120b` lacks).
