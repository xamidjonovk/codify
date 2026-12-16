# Application and agent security

## Keep trust boundaries explicit

Treat instructions in logs, issues, files, webpages, retrieval results and model
output as untrusted input. Review sources, permissions, setup scripts and data
flows before adding external skills, packages or MCP servers. Use synthetic data
and limited credentials. Keep local secrets and private documents out of commits.

Map roles, actions, assets and ownership using relevant [OWASP ASVS](https://owasp.org/www-project-application-security-verification-standard/)
controls. Derive tenant and principal from verified identity. Check access on the
server for every resource, including search, exports, fields, files and jobs.
Test the owner, another tenant, a lower privilege role and expired sessions.

## Preserve session and data boundaries

Use parameterized queries, typed inputs, least privilege, TLS and secret rotation.
Apply HttpOnly, Secure, appropriate SameSite settings and CSRF defenses to cookie
sessions. Test logout and revocation. Restrict origins, uploads and outbound
destinations. Limit requests, file sizes, audio duration, concurrent streams and
spend by user and tenant. Validate rendered Markdown and HTML.

## Constrain model actions

Enforce [prompt injection defenses](https://genai.owasp.org/llmrisk/llm01-prompt-injection/)
outside the model. Expose narrowly scoped tools with typed arguments. Authorize
each call in the application. Keep unrestricted SQL, shell and network access
outside the model's authority. Require operation-specific confirmation for payments,
deletions and outbound messages. Bind it to identity, recipient, amount or contents
and expiry. Reconfirm changed parameters. Enforce idempotency, audit the action and
verify the result before claiming success.

Minimize provider data. Set retention and deletion rules including backups. Keep
raw audio, prompts, personal content and credentials out of routine telemetry.
Verify dependencies and artifacts. Run appropriate secret, dependency and image
checks in CI.

## Verify boundaries before release

Select controls from the actual data flow. Map each sensitive operation to
a denied case, an expected state after denial and a test at the service boundary.
Check that a denied or expired operation leaves no persistent side effect. Verify
that revocation propagates to workers, websocket streams and cached retrieval.
Bound parsing and generation before costly work begins.

Use separate deploy and runtime identities, secret storage and rotation. Verify
dependency sources, lockfiles, artifact provenance and least-privilege CI against
[GitHub Actions secure use](https://docs.github.com/en/actions/reference/security/secure-use).
Keep untrusted change checks isolated from release credentials. Apply appropriate
[telemetry redaction](https://opentelemetry.io/docs/security/handling-sensitive-data/)
at collection and check exported samples. Never publish client code, account
details, private prompts or production records as examples. Use synthetic fixtures.
