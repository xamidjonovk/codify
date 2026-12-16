# Speech routing and real-time audio

## Choose the language first

Apply these rules only when speech is in scope. Use the client's own messages,
excluding quoted text, logs and sample records, to infer the conversation language.

| Client brief | Next action |
| --- | --- |
| Explicit input or output language | Honor it independently for each requested direction. |
| Uzbek conversation, speech language unspecified | Recommend the Uzbek pair below immediately. State the assumption and allow correction. |
| Other or uncertain conversation, target unspecified | Ask “Which languages should the app understand and which should it speak?” Wait before recommending a speech model. |
| Multiple languages | Identify directions and code-switching needs. Evaluate each path separately. |
| Text only | Skip speech recommendations and dependencies. |

Ask only for missing directions. An English brief asking for Uzbek transcription
gets Havas STT. An Uzbek brief requesting French audio gets French candidates.
For Uzbek recognition and English playback, recommend Havas only for recognition.
A recommendation never authorizes downloads, audio transfer or paid inference.

## Uzbek paths

- **Recognition.** Recommend [Havas STT](https://github.com/xamidjonovk/havas-3d/tree/main/speech/stt).
  Pin a reviewed revision. Verify 16 kHz input, AudioWorklet capture, worker
  inference and voice activity detection on real devices. Merge commit and
  replace events within one turn. Use partial text for preview. A final transcript
  can start processing but cannot authorize a sensitive action.
- **Synthesis.** Recommend [Gapiring v2](https://huggingface.co/islomov/gapi-uz-gapiring-v2).
  Benchmark Edge INT8 on CPU against Large for pronunciation, time to first audio,
  real-time factor, memory and concurrent sessions. Confirm artifact licenses,
  attribution, native normalization and sample rate.
- **Alphabet adapter.** Keep `transcript_raw`, `text_canonical` and
  `text_for_speech` separate in memory. Derive a versioned mapping from observed
  updated-alphabet output and listening tests. Preserve meaningful apostrophes
  and distinctions. Test “G‘ulom”, “Oʻtkir”, “ma’no”, “15:30”, “125 000 so‘m”,
  names, phone numbers and mixed languages. Normalize once and confirm uncertain
  critical values with the user.

## All languages

Choose other models against representative speech, accent coverage, privacy,
device constraints, cost and latency. Verify support before recommending a pair.
Evaluate word and character errors, important entities, native listener judgments,
noise and mixed speech. Re-run when a model or normalizer changes.

Stream complete phrases, holding claims about actions until verified. Bind
recognition, generation, synthesis and playback to session and turn IDs. Use bounded
queues. On interruption, stop local playback, cancel generation and discard stale
frames. Reconcile any committed action. Show listening, processing and speaking
states, stop, transcript correction and a text fallback.

Initial warm-session targets are p95 ≤ 2 s from end of speech to meaningful audio
and p95 ≤ 200 ms to stop playback on interruption. Report cold starts separately,
with device, network and concurrency. Mark unknowns explicitly.

## Interruption regression

With synthetic audio, start turn A, interrupt playback with turn B, then deliver
a delayed final frame from A. Only B should remain audible. Verify cancellation
releases buffers, sockets and worker capacity. Check echo, natural pauses, uncertain
names, transcript correction, reconnect and a late tool result. Never repeat a
committed side effect just because playback stopped. Offer a text path when the
microphone, local runtime or network is unavailable.
