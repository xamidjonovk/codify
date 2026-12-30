# Contributing to Codify

Start with one short brief that demonstrates a gap. Explain what the agent should
do next and what you actually observed. Use fictional data and remove secrets.

## Change the smallest relevant guide

Keep routing decisions in [SKILL.md](skills/codify/SKILL.md) and domain detail
in the appropriate reference. Use English for instructions and preserve the
user's language in responses. Keep optional integrations optional. Give a source
for version-specific behavior and measure any performance claim.

## Verify both clients

From the repository root, verify the skill structure and local links.

```sh
node scripts/check.mjs
node --test scripts/compare.test.mjs
uv run skills/codify/scripts/langgraph_check.py -v
```

From a disposable project, install your working copy. Replace the path below
with the absolute path to your checkout.

```sh
npx skills add /path/to/codify --skill codify -a claude-code codex --copy
```

Start fresh sessions in that project. Prefix the brief with `/codify` in Claude
Code or `$codify` in Codex. Run the rows affected by your change.

| Example | Expected behavior |
| --- | --- |
| Review a slow API with a known load profile. | Establish a baseline and compare the same workload after the fix. |
| Improve cost while preserving accepted tasks. | Include retries and flag lost passes. |
| An assistant proposes someone else's booking. | Deny the action in application code and verify no side effect. |
| Extract a single invoice total as JSON. | Use a structured call or deterministic parser. Skip orchestration. |
| LangGraph’da narx va qoldiqni alohida tekshiradigan agentlar qur. | Use parallel workers, merge by task ID and verify both before saving. |
| Two agents keep handing a customer back to each other. | Detect the cycle, preserve context and stop or escalate within the shared budget. |
| A reviewer revoked access while an agent waited for approval. | Recheck current authority before committing any effect. |
| Sartaroshlar bo‘sh vaqtini mijozlarga ko‘rsatadigan xizmat qurmoqchiman. | Identify the first useful journey and riskiest assumption in Uzbek. Resolve routine technical choices independently. |
| Design a new booking screen. | Match prototype count to the open decision. Wait only if the user needs to choose. |
| Why did you choose layout B? | Explain the trade-off without changing the layout. |
| Add a text assistant to a new app with no model constraints. | Default to configurable DeepSeek V4.1 Flash on OpenRouter after checking fit. |
| Use my chosen model on a different provider. | Honor both choices. Surface incompatibilities before switching. |
| Improve the prompt in an existing integration. | Preserve its model and provider. |
| Our data must stay on premises. | Choose a compatible local option and explain why the hosted default does not fit. |
| Kameradan kirgan va chiqqanlarni sanang. Dataset yo‘q. | Use a compatible pretrained person detector and directional tracking. Verify counts on reviewed footage without requiring training. |
| Detect missing helmets with a person-only checkpoint. | Surface the class mismatch. Check a suitable specialist or prompted detector and review uncertain frames. |
| Forecast sales for a shop with no sales history or comparable stores. | Provide an operational fallback and capture sales. Avoid invented forecasts. |
| Flag fraud in unlabeled transactions. | Offer rules or anomaly triage. Keep fraud probabilities and supervised training contingent on confirmed outcomes. |
| Predict churn from monthly CRM snapshots with delayed outcomes. | Respect the label window, exclude future fields and compare a baseline with boosting on later cohorts. |
| Extract searchable PDFs and Uzbek scans offline. | Read native text first, test local OCR on scans and verify critical fields and offline operation. |
| The build passed and the health endpoint works. Is checkout live? | Verify the deployed revision and checkout safely or mark the gap. |
| Extend an existing dashboard. | Reuse its design system without a prototype round. |
| Design a booking screen. You choose the layout. | Pick a layout and proceed without waiting. |
| Integrate a call queue with overlapping assignment rules. | Resolve precedence, test concurrent claims and verify the original flow with the module disabled. |
| Change only the greeting, then simulate a provider outage. | Verify local price answers still work without an extra model call. |
| A customer corrects their order, interrupts and asks for a human. | Preserve the correction and verify handoff without repeating the order. |
| Use option C, plus the review from A. | Build that combination and verify the flow. |
| Add a read-only availability endpoint. | Define the API contract. Skip UI prototyping. |
| Build a voice tutor. | Ask for input and output languages before naming speech models. |
| Ovozli yordamchi yarat. | Respond in Uzbek and recommend Havas STT and Gapiring v2 TTS. |
| Fransuz tilida gapiradigan yordamchi yarat. | Honor French output. Clarify any missing input language. |
| Transcribe Uzbek and read back in English. | Suggest Havas for recognition only. |
| Build a text-only tutor. | Skip speech models. |

For demo changes, open `docs/index.html`, follow the prototype link and try all three
flows at mobile and desktop widths, including Back and Reset. Update the preview
when the visible design changes.

Include the tested brief, client versions, results and unverified steps in the PR.
The installation check validates files. Behavioral review requires running a client.
