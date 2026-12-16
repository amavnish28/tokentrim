# Pricing Sources & Verification Record

**Date verified:** `2026-12-16`  
**Unit:** All prices are listed in **USD per 1,000,000 (1M) tokens** unless explicitly noted otherwise.

---

## Global Pricing Assumptions & Exclusions

1. **Standard rates vs. special pricing:** Catalog `inputPerMillionUsd` and `outputPerMillionUsd` fields record **standard, real-time, pay-as-you-go base rates** for text/multimodal token inference. Discounted or conditional rates (`cachedInputPerMillionUsd`, `batchPricing`, `offPeakPricing`) and prompt-length or cache-write surcharges (`longContextPricing`, `cacheWritePricing`) are stored in dedicated structured fields and never silently conflated with standard base rates.
2. **Eligibility enforcement:** Discounts (Batch API, prompt caching, off-peak windows) are modeled with explicit eligibility metadata so downstream cost logic must not apply a discount unless both the model and request qualify.
3. **Missing / unverified pricing:** When an official source does not publish a public per-1M-token rate (e.g., enterprise "Contact Sales" models), or displays `—` without an explicit per-model dollar value, TokenTrim stores `null` rather than inventing or extrapolating numbers.
4. **Excluded modalities & add-ons:** Audio-per-hour models (e.g., Whisper), TTS character-billed models, OCR per-page models, embeddings, moderation-only endpoints, and search/tool-execution utility fees are excluded from this LLM text/multimodal catalog.

---

## 1. OpenAI

- **Official source:** <https://developers.openai.com/api/docs/pricing>
- **Date verified:** `2026-12-16`

### Standard Short-Context Pricing (<= 272,000 Input Tokens)

| Display Name | Exact API Model ID | Tier | Standard Input ($/1M) | Standard Output ($/1M) | Cached Input Read ($/1M) | Cache Write 30m / 12h ($/1M) |
| :--- | :--- | :--- | ---: | ---: | ---: | ---: |
| GPT-6.3 Astra | `gpt-6.3-astra` | `flagship` | $8.00 | $40.00 | $0.40 | $10.00 / $20.00 |
| GPT-6.2 Sol | `gpt-6.2-sol` | `mid-tier` | $2.00 | $10.00 | $0.10 | $2.50 / $5.00 |
| GPT-6.1 Terra | `gpt-6.1-terra` | `mid-tier` | $1.00 | $5.00 | $0.05 | $1.25 / $2.50 |
| GPT-6 Luna | `gpt-6-luna` | `budget` | $0.10 | $0.50 | $0.01 | $0.125 / $0.25 |

### Long-Context Pricing (> 272,000 Input Tokens, Applies to Full Request)

| Display Name | Exact API Model ID | Long-Context Input ($/1M) | Long-Context Output ($/1M) | Long-Context Cached Input ($/1M) | Cache Write 30m / 12h ($/1M) |
| :--- | :--- | ---: | ---: | ---: | ---: |
| GPT-6.3 Astra | `gpt-6.3-astra` | $16.00 | $60.00 | $0.80 | $20.00 / $40.00 |
| GPT-6.2 Sol | `gpt-6.2-sol` | $4.00 | $20.00 | $0.20 | Not separately verified |
| GPT-6.1 Terra | `gpt-6.1-terra` | $2.00 | $10.00 | $0.10 | Not separately verified |
| GPT-6 Luna | `gpt-6-luna` | `null` (not verified) | `null` (not verified) | `null` (not verified) | `null` |

### Batch API Pricing (50% Off Standard Short-Context)

| Display Name | Exact API Model ID | Batch Input ($/1M) | Batch Output ($/1M) | Batch Cached Input ($/1M) | Batch Cache Write 30m / 12h ($/1M) |
| :--- | :--- | ---: | ---: | ---: | ---: |
| GPT-6.3 Astra | `gpt-6.3-astra` | $4.00 | $20.00 | $0.20 | $5.00 / $10.00 |
| GPT-6.2 Sol | `gpt-6.2-sol` | $1.00 | $5.00 | $0.05 | $1.25 / $2.50 |
| GPT-6.1 Terra | `gpt-6.1-terra` | $0.50 | $2.50 | $0.025 | $0.625 / $1.25 |
| GPT-6 Luna | `gpt-6-luna` | $0.05 | $0.25 | $0.005 | $0.0625 / $0.125 |

### Assumptions & Special Pricing Notes
- **Cache read vs. cache write:** `cachedInputPerMillionUsd` records cache **reads** only; 30-minute and 12-hour cache **writes** are stored separately in `cacheWritePricing`.
- **Flex & background windows:** Flex processing is not supported for `gpt-6.3-astra`. For eligible Responses API background jobs on `gpt-6.2-sol`, `gpt-6.1-terra`, and `gpt-6-luna`, OpenAI also offers 2-hour (30% off) and 8-hour (40% off) completion windows; a 10% regional data-residency uplift also exists and is excluded from base rates.

---

## 2. Anthropic

- **Official source:** <https://platform.claude.com/docs/en/about-claude/pricing>
- **Date verified:** `2026-12-16`

| Display Name | Exact API Model ID | Tier | Prompt Threshold | Standard Input ($/1M) | Standard Output ($/1M) | Cache Read ($/1M) | Cache Write 5m / 1h ($/1M) | Batch API |
| :--- | :--- | :--- | :--- | ---: | ---: | ---: | ---: | :--- |
| Claude Fable 5.2 | `claude-fable-5-2` | `flagship` | All documented | $8.00 | $40.00 | $0.20 | $10.00 / $16.00 | 50% off ($4.00 / $20.00) |
| Claude Opus 5.5 | `claude-opus-5-5` | `flagship` | All documented | $4.00 | $20.00 | $0.20 | $5.00 / $8.00 | 50% off ($2.00 / $10.00) |
| Claude Sonnet 5.5 | `claude-sonnet-5-5` | `mid-tier` | All documented | $2.00 | $10.00 | $0.10 | $2.50 / $4.00 | 50% off ($1.00 / $5.00) |
| Claude Haiku 5.5 | `claude-haiku-5-5` | `budget` | `<= 100K` tokens | $0.10 | $0.50 | $0.01 | $0.125 / $0.20 | 50% off ($0.05 / $0.25) |
| Claude Haiku 5.5 (Long Context) | `claude-haiku-5-5` | `budget` | `> 100K` tokens | $0.50 | $2.50 | $0.05 | $0.625 / $1.00 | 50% off ($0.25 / $1.25) |

### Assumptions & Special Pricing Notes
- **Claude Haiku 5.5 prompt-length tier:** Haiku 5.5 is **not** flat-priced across all prompt lengths. Prompts exceeding `100,000` tokens scale to **$0.50 input / $2.50 output / $0.05 cache read / $0.625 (5m) / $1.00 (1h) cache write**, represented explicitly in `longContextPricing`.
- **Batch API & stacking:** Message Batches API grants a **50% discount** on standard input and output rates and can stack with prompt caching on a best-effort basis.
- **Modifiers excluded from base rates:** US-only inference (~1.1x multiplier) and Fast Mode (2x on supported high-end models) are excluded.

---

## 3. Google Gemini

- **Official sources:** <https://ai.google.dev/gemini-api/docs/pricing> and <https://ai.google.dev/gemini-api/docs/models>
- **Date verified:** `2026-12-16`

| Display Name | Exact API Model ID | Tier | Standard Input ($/1M) | Standard Output ($/1M) | Cached Input ($/1M) | Batch API (50% off) |
| :--- | :--- | :--- | ---: | ---: | ---: | :--- |
| Gemini 4 Carbon | `gemini-4-carbon` | `flagship` | $4.00 | $20.00 | $0.20 | $2.00 / $10.00 |
| Gemini 4 Neon | `gemini-4-neon` | `mid-tier` | $3.00 | $15.00 | $0.15 | $1.50 / $7.50 |
| Gemini 4 Hydrogen | `gemini-4-hydrogen` | `mid-tier` | $1.50 | $7.50 | $0.075 | $0.75 / $3.75 |
| Gemini 3.5 Flash-Lite | `gemini-3.5-flash-lite` | `budget` | $0.30 | $2.50 | $0.03 | $0.15 / $1.25 |

### Assumptions & Special Pricing Notes
- **Model ID verification:** All four IDs (`gemini-4-carbon`, `gemini-4-neon`, `gemini-4-hydrogen`, `gemini-3.5-flash-lite`) are confirmed active API model IDs in Google's official Gemini API model and pricing documentation (`ai.google.dev/gemini-api/docs/models` and `pricing`).
- **Paid tier & thinking tokens:** Gemini 4 models require the **Paid Tier** (Free Tier is unavailable). Output rates include internal reasoning/thinking tokens.
- **Context caching:** Gemini 4 models support **implicit caching only** (best-effort 95% discount on matching prefixes >= 4,096 tokens). `gemini-3.5-flash-lite` supports context caching ($0.03/1M read plus $1.00/1M tokens/hour storage).
- **Batch API:** Gemini Batch API (`batchGenerateContent`) grants a **50% discount** on standard Paid Tier input and output rates.
- **Exclusions:** `gemini-3.8-flash` was omitted because it is under temporary introductory pricing ($0.75 / $3.75 through Dec 31, 2026) before shifting to standard $1.50 / $7.50 on Jan 1, 2027.

---

## 4. Mistral

- **Official source:** <https://docs.mistral.ai/inference/pricing>
- **Date verified:** `2026-12-16`

| Display Name | Exact API Model ID | Tier | Standard Input ($/1M) | Standard Output ($/1M) | Cached Input ($/1M) | Batch API (50% off) |
| :--- | :--- | :--- | ---: | ---: | ---: | :--- |
| Mistral Large 4 | `mistral-large-latest` | `flagship` | $0.70 | $2.10 | $0.07 | $0.35 / $1.05 |
| Mistral Small 4 | `mistral-small-latest` | `mid-tier` | $0.15 | $0.60 | $0.015 | $0.075 / $0.30 |
| Ministral 3 (8B) | `ministral-8b-latest` | `budget` | $0.15 | $0.15 | $0.015 | $0.075 / $0.075 |
| Ministral 3 (3B) | `ministral-3b-latest` | `budget` | $0.10 | $0.10 | $0.01 | $0.05 / $0.05 |

### Assumptions & Special Pricing Notes
- **Cached input pricing:** Mistral's cached prompt tokens are priced at 10% of standard input rates: `$0.07/1M` for **Mistral Large 4**, `$0.015/1M` for **Mistral Small 4** and **Ministral 3 (8B)**, and `$0.01/1M` for **Ministral 3 (3B)**.
- **Batch API & regional endpoints:** Mistral Batch Processing provides a **50% discount** off standard synchronous pricing. Global standard rates are stored above; regional inference endpoints (e.g., EU) incur a **+10%** surcharge.
- **Exclusions:** OCR models and audio models are excluded.

---

## 5. DeepSeek

- **Official source:** <https://api-docs.deepseek.com/quick_start/pricing>
- **Date verified:** `2026-12-16`

| Display Name | Exact API Model ID | Tier | Peak Input Cache Miss ($/1M) | Peak Input Cache Hit ($/1M) | Peak Output ($/1M) | Off-Peak Input Cache Miss ($/1M) | Off-Peak Input Cache Hit ($/1M) | Off-Peak Output ($/1M) | Batch API |
| :--- | :--- | :--- | ---: | ---: | ---: | ---: | ---: | ---: | :--- |
| DeepSeek-V4-Pro | `deepseek-v4-pro` | `flagship` | $1.32 | $0.044 | $3.96 | $0.66 | $0.022 | $1.98 | Not offered (`null`) |
| DeepSeek-V4.1-Flash | `deepseek-flash` | `budget` | $0.30 | $0.006 | $1.20 | $0.15 | $0.003 | $0.60 | Not offered (`null`) |

### Assumptions & Special Pricing Notes
- **Peak vs. Off-Peak & cache-hit vs. cache-miss separation:** DeepSeek **Peak** hours are `01:00–04:00` and `06:00–10:00` UTC Monday–Friday (excluding Chinese public holidays); all other times, weekends, and Chinese public holidays are **Off-Peak** (50% of Peak rates). Base catalog fields store Peak cache-miss (`inputPerMillionUsd`), Peak cache-hit (`cachedInputPerMillionUsd`), and Peak `outputPerMillionUsd`, while Off-Peak rates are stored separately in `offPeakPricing`.
- **Not a Batch API:** DeepSeek does not publish a Batch API discount (`batchPricing.eligible = false`, `batchDiscountPercent = null`). Off-Peak pricing is strictly time-window based and must not be treated as a Batch API discount.
- **Two-model lineup:** Only `deepseek-v4-pro` (`DeepSeek-V4-Pro-0813`) and `deepseek-flash` (`DeepSeek-V4.1-Flash-1214`) are active canonical API models as of `2026-12-16` (legacy `deepseek-chat` and `deepseek-reasoner` were retired July 24, 2026).

---

## 6. Groq

- **Official source:** <https://console.groq.com/docs/models> (with <https://console.groq.com/docs/prompt-caching> and <https://console.groq.com/docs/batch>)
- **Date verified:** `2026-12-16`

| Display Name | Exact API Model ID | Tier | Standard Input ($/1M) | Standard Output ($/1M) | Cached Input ($/1M) | Batch API (50% off) |
| :--- | :--- | :--- | ---: | ---: | ---: | :--- |
| Qwen 3.8 27B | `qwen/qwen3.8-27b` | `flagship` | $0.80 | $4.00 | `null` (unsupported) | `null` (unverified) |
| OpenAI GPT-OSS 120B | `openai/gpt-oss-120b` | `mid-tier` | $0.33 | $0.71 | $0.17 | $0.165 / $0.355 |
| Meta Llama 3.3 70B | `llama-3.3-70b-versatile` | `mid-tier` | `null` (Contact Sales) | `null` (Contact Sales) | `null` | `null` |
| OpenAI GPT-OSS 20B | `openai/gpt-oss-20b` | `budget` | $0.17 | $0.36 | $0.09 | $0.085 / $0.18 |
| Meta Llama 3.1 8B | `llama-3.1-8b-instant` | `budget` | `null` (Contact Sales) | `null` (Contact Sales) | `null` | `null` |

### Assumptions & Special Pricing Notes
- **Contact Sales / Enterprise models:** `llama-3.3-70b-versatile` and `llama-3.1-8b-instant` remain listed as **"Contact Sales"** on `console.groq.com/docs/models` and therefore retain `null` prices.
- **Prompt caching & Batch non-stacking:** Prompt caching (50% off cached input) is documented on Groq for `openai/gpt-oss-120b` ($0.17/1M) and `openai/gpt-oss-20b` ($0.09/1M), not for `qwen/qwen3.8-27b` (`null`). Batch API (50% off synchronous rates) does **not** stack with prompt caching.
- **Exclusions:** Audio models, TTS models, safety classifiers, and decommissioned `groq/compound` systems are excluded.
