# Codify

[![Codify — secure, fast AI products with measured token costs. Komiljon Khamidjonov, Senior AI and Software Architect.](docs/codify.png)](https://xamidjonovk.github.io/codify/)

**A product engineering skill for Claude Code and OpenAI Codex**, built on the experience of **Komiljon Khamidjonov, Senior AI & Software Architect** at [Codify](https://codify.uz/).

Describe the problem in your own language. Codify helps your agent identify the first useful outcome, test the riskiest assumption and build a working product. It handles routine technical choices and explains decisions that affect cost, risk or scope.

[**Explore Codify**](https://xamidjonovk.github.io/codify/) · [Quick start](#quick-start) · [Compare token costs](#measure-token-cost) · [Interactive UI example](https://xamidjonovk.github.io/codify/booking.html) · [MIT](LICENSE) · [![Checks](https://github.com/xamidjonovk/codify/actions/workflows/check.yml/badge.svg)](https://github.com/xamidjonovk/codify/actions/workflows/check.yml)

## What the agent checks

| Engineering goal | Example of evidence |
| --- | --- |
| Clean, maintainable software | A small patch, an explicit domain rule, a regression test and old-client compatibility |
| Secure data and AI actions | An unauthorized request is denied without changing state, even after a model proposes it |
| Stable APIs and databases | Concurrent writes preserve invariants. A retry after a lost response returns the original result |
| High performance | A before-and-after run with the same workload, p95/p99, errors, saturation and cost per success |
| AI quality | Held-out cases, grounded answers, bounded tool calls and a rollback path |
| ML and deep learning | A working baseline, a comparison on representative data and the cost of errors on the target device |
| Agent loops | Parallel workers share a budget. Approval can be revoked and a lost response never duplicates the write in the [LangGraph example](skills/codify/scripts/langgraph_check.py). |
| Web and mobile usability | A real task on a small screen, an interrupted session and an accessible recovery path |
| Efficient coding | Targeted reads, focused patches and spend per accepted task across all attempts |

## Quick start

From your project directory, install for **both agents** using the [Skills CLI](https://github.com/vercel-labs/skills).

```sh
npx skills add xamidjonovk/codify --skill codify -a claude-code codex --copy
```

Start a new session in that project. Use the prefix for your client and write your brief in your preferred language.

**Claude Code · Build a product**

```text
/codify Build a booking platform for independent studios. Add an AI assistant
that can suggest a class. Require confirmation before it books. Prevent double
bookings, keep tenant data isolated and measure checkout under peak load.
```

**Codex · Improve an existing service**

```text
$codify Find why our search API slowed down. Reproduce it on staging,
check the PostgreSQL plan, make a focused fix and compare p95, errors and
memory under the same load. Keep existing clients working.
```

<details>
<summary>Single-agent install, manual setup and troubleshooting</summary>

Choose one command for a project-local installation.

```sh
npx skills add xamidjonovk/codify --skill codify -a claude-code --copy
```

```sh
npx skills add xamidjonovk/codify --skill codify -a codex --copy
```

For a manual install, copy the complete [codify folder](skills/codify) including its references. You can also download the [latest release](https://github.com/xamidjonovk/codify/releases/latest).

| Client | Project file after installation | Invocation |
| --- | --- | --- |
| [Claude Code](https://code.claude.com/docs/en/skills) | `.claude/skills/codify/SKILL.md` | `/codify` |
| [Codex](https://developers.openai.com/codex/skills/) | `.agents/skills/codify/SKILL.md` | `$codify` |

If the skill is missing, check the path for a duplicated folder, reopen the project and check the client's skill list. To update, repeat the original installation after reviewing local changes. The package includes instructions, a local logo, Codex display metadata and an optional offline measurement script. It has no startup hook. Branding in replies is opt-in.

</details>

## One brief across the stack

For the studio app, the agent first identifies what must stay true. A single remaining seat can produce at most one confirmed booking. The agent then works through one user journey at a time.

1. **Choose the interface.** Reuse established layouts and follow approved references. If the user delegates the choice, proceed. For unresolved decisions, show one to three prototypes as needed. [Try three different booking flows](https://xamidjonovk.github.io/codify/booking.html).
2. **Protect the write.** Test two independent requests against the last seat in PostgreSQL. Replay a lost response and verify that the winning booking and notification intent each exist once.
3. **Limit the assistant.** The model proposes a class. The server checks the signed-in user's authority, consent and availability when the booking is committed.
4. **Verify the release.** Measure latency and saturation during a burst, check recovery after a worker restart and document the rollback trigger. The demo simulates UI interactions. These backend checks run in the target product.

## Measure token cost

Codify reads guides on demand, looks up symbols before opening large files and keeps short checkpoints for longer tasks. It asks for evidence before claiming savings.

| Instruction text | Tokens |
| --- | ---: |
| Skill entry point | 914 |
| Example database task with backend, data, security, quality and release guides | 3,646 |
| Entry point and all 17 guides | 12,720 |

These are static text sizes. To reproduce, normalize Markdown files to LF, encode each file separately with `js-tiktoken@1.0.21` and `o200k_base`, then sum the lengths for the selected files. Actual session costs also include client instructions, code, tool results and model output. Claude uses its own tokenizer.

For matching task sets, run the optional offline comparison with Node.js 20+ from this repository. After installation, replace `skills/codify` with `.agents/skills/codify` or `.claude/skills/codify`.

```sh
node skills/codify/scripts/compare.mjs baseline.json candidate.json
```

Use [matching task IDs and run metadata](skills/codify/references/context.md#compare-two-runs). Include all retries. The offline tool reports percentage changes only when the coding model, starting commit, acceptance suite hash and currency match, both runs have accepted tasks and no pass was lost. Older files without metadata still show totals (exit 1).

## Engineering guides

The [entry point](skills/codify/SKILL.md) selects from 17 guides. Existing projects keep their stack. Greenfield defaults are a FastAPI modular monolith, PostgreSQL and Next.js PWA. Add Expo when native capabilities matter.

| Work | On-demand guides |
| --- | --- |
| Product and code | [Architecture](skills/codify/references/architecture.md) · [Implementation](skills/codify/references/build.md) · [Clean code and testing](skills/codify/references/quality.md) |
| Service and storage | [Backend](skills/codify/references/backend.md) · [PostgreSQL](skills/codify/references/data.md) |
| User experience | [Design](skills/codify/references/design.md) · [Web](skills/codify/references/web.md) · [Mobile](skills/codify/references/mobile.md) |
| Intelligence | [AI engineering](skills/codify/references/ai.md) · [Speech routing](skills/codify/references/voice.md) · [Context and token budgets](skills/codify/references/context.md) |
| Machine learning | [Model selection, forecasting and ranking](skills/codify/references/ml.md) · [Computer vision, tracking and OCR](skills/codify/references/vision.md) |
| Agent systems | [LangGraph, delegation, handoffs and recovery](skills/codify/references/agents.md) |
| Production | [Security](skills/codify/references/security.md) · [Performance](skills/codify/references/performance.md) · [Release and recovery](skills/codify/references/release.md) |

For new LLM features, [DeepSeek V4.1 Flash on OpenRouter](skills/codify/references/ai.md#provider-choice) is the recommended default when requirements allow. Choose your own model, provider or both. Existing configurations stay in place unless you request a change.

For voice work, Codify honors explicit recognition and synthesis languages independently. In an Uzbek conversation with unspecified voice targets it recommends Havas STT and Gapiring v2 for the requested directions. Otherwise it asks which languages the product must understand and speak.

## Choose a model for the data you have

```text
$codify Count entrances and exits from a fixed shop camera on a local CPU.
We have sample video and no training dataset. Implement the counter and
check for missed crossings and double counts when people turn around.
```

Codify checks the inputs, target and hardware before choosing a method.
For this camera it can use a pretrained person detector and track crossings
without training. A short manually counted clip helps measure errors.
For a new store with no sales history, it can set up logging and a manual
reorder rule while the evidence needed for a forecast accumulates.

## Try a multi-agent workflow

```text
$codify Build a LangGraph quoting assistant. Check stock and pricing in parallel.
Retry only missing results within a shared budget. Require approval before saving
the quote. Prove that a lost response cannot create a duplicate.
```

Run `uv run skills/codify/scripts/langgraph_check.py -v` for a local example.
It runs a real graph with simulated workers and storage. The first run downloads
dependencies into an isolated environment. No model key or paid service is needed.

## Help improve Codify

[Share a reproducible example](https://github.com/xamidjonovk/codify/issues/new?template=feedback.yml) where the agent chose the wrong workflow, skipped a check or wasted context. Include a sanitized brief and the first unexpected step. See [contributing](CONTRIBUTING.md) for test scenarios and local checks.

Released under the [MIT License](LICENSE).
