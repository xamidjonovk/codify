# Codify

**A design-first agent skill for Claude Code and OpenAI Codex.** Give your agent a product brief. Compare three working UI directions, pick one, and have the agent build and test the flow you chose.

[![Codify demo with three booking prototypes: guided steps, quick comparison and day planner](docs/codify.png)](https://xamidjonovk.github.io/codify/)

[**Try the interactive demo →**](https://xamidjonovk.github.io/codify/) &nbsp; · &nbsp; [Quick start](#quick-start) &nbsp; · &nbsp; [Examples](#try-it-on-your-project) &nbsp; · &nbsp; [MIT](LICENSE) &nbsp; · &nbsp; [![Installation checks](https://github.com/xamidjonovk/codify/actions/workflows/check.yml/badge.svg)](https://github.com/xamidjonovk/codify/actions/workflows/check.yml)

## Quick start

From your project directory, install for **both agents** with the [Skills CLI](https://github.com/vercel-labs/skills).

```sh
npx skills add xamidjonovk/codify --skill codify -a claude-code codex --copy
```

Start a new session in that project and try one of these prompts.

**Claude Code**

```text
/codify Design a class booking flow for a small studio. Visitors use phones.
Show how to book the last seat. Two people must never get the same spot.
```

**Codex**

```text
$codify Design a class booking flow for a small studio. Visitors use phones.
Show how to book the last seat. Two people must never get the same spot.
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

If the skill is missing, check the path for a duplicated folder, reopen the project and check the client's skill list. To update, repeat the original installation after reviewing local changes. Installation adds Markdown instructions and Codex display metadata. Optional design tools are evaluated separately when needed.

</details>

## What happens after the brief?

The [demo](https://xamidjonovk.github.io/codify/) illustrates a first response using independent sample data. Try booking **Slow Flow at 11:30** in each version. Which interaction fits your visitors?

| Direction | Best for | What you give up |
| --- | --- | --- |
| **A · Guided steps** | New visitors who want a review step | An extra tap |
| **B · Quick comparison** | Regulars who know the class name | Less protection from an accidental booking |
| **C · Day planner** | People fitting a class into a schedule | Less room for class details |

Codify asks for your choice before starting the production build. You can mix elements.

> Use C with the review step from A. Keep the selected time when I go back. Build it and test two simultaneous requests for the last seat.

The agent now has specific acceptance checks. One booking should commit, the other should see a conflict, and a retry should return the original booking. The demo itself is a local UI simulation. The concurrency check belongs in your app against the real database.

## Try it on your project

Use the prefix for your client, then describe the outcome in your language.

| Brief | First action |
| --- | --- |
| “Keep this approved layout. Make checkout accessible by keyboard.” | Verify focus and patch the existing interaction. |
| “Fix duplicate orders when a webhook retries.” | Reproduce the duplicate and test idempotency. |
| “Measure why search slowed down after this release.” | Establish a baseline with the same data and workload. |
| “Design a voice assistant for a clinic.” | Clarify the spoken input and output languages before selecting models. |

For Uzbek conversations, Codify can suggest Havas STT and Gapiring v2 when speech is in scope. Explicit language choices take precedence. Recognition and playback can use different languages.

## What gets loaded?

The [entry point](skills/codify/SKILL.md) routes work to ten short guides. Existing projects keep their stack. New web projects default to FastAPI, PostgreSQL and Next.js PWA.

| Stage | Guides |
| --- | --- |
| Scope and design | [Prototypes](skills/codify/references/design.md) · [Context budget](skills/codify/references/context.md) · [Implementation](skills/codify/references/build.md) |
| Build | [FastAPI & PostgreSQL](skills/codify/references/data.md) · [Next.js](skills/codify/references/web.md) · [Expo](skills/codify/references/mobile.md) |
| Add intelligence | [AI evaluations](skills/codify/references/ai.md) · [Speech routing](skills/codify/references/voice.md) |
| Verify | [Security](skills/codify/references/security.md) · [Release evidence](skills/codify/references/release.md) |

## Help improve Codify

[Share a reproducible example](https://github.com/xamidjonovk/codify/issues/new?template=feedback.yml) where the agent chose the wrong workflow, skipped a check or wasted context. Include a sanitized brief and the first unexpected step. See [contributing](CONTRIBUTING.md) for test scenarios and local checks.

Released under the [MIT License](LICENSE).
