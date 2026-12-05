# Release and rollout

How the new code reached users, and how risk was limited on the way.

Evidence base: every lesson here comes from the **migrations** in [this collection](../index.md), all done with AI except one rule-based contrast case; many apply to large engineering work done with AI agents generally.

`[stated]`: a source says it or reports it as what worked or failed. `[ours]`: our inference from what a source reports. "Old system as oracle" (`yes`, `partly`, `no`): does the evidence rely on the old system (its tests, its outputs, its users' reports) to tell right from wrong; it says where the evidence came from, not where the lesson applies. "Depends on model ability" (`yes`, `partly`, `no`): `yes` when the lesson states what models or agents can or cannot do, `partly` when it is a process whose need comes from such a behaviour, `no` when it holds whatever the model; the index marks a `yes` lesson whose newest case is over a year old as possibly outdated. "Era": the years the cited cases ran (their publication year when they give no period), then the newest model family: the family of the most recent cited case that names a model (its highest version when it names several), `unstated` when none names one; each case lists all its models. "Strength", capped by the cases in "Cases" (the validator checks it): `strong` needs two or more cases, or one whose source shows its data, and at least one case whose author does not sell the tool; `medium` needs two or more cases, or one that shows its data; any other lesson is `weak`. So a seller's case weighs less: a lesson that rests only on such cases is at most `medium`.

- **ROL-1** [stated] Some ports swapped one component per change inside normal releases, old and new in one tree joined by a temporary bridge, so the main branch could always ship.
  - Old system as oracle: partly. Depends on model ability: no. Strength: medium. Era: 2025–2026; newest: Claude Opus 5.x.
  - Cases: [GitHub: what worked][gh-worked], [GitHub: practices to copy][gh-practices] (practice: "Port in place"), [Uber: what worked][ubr-worked], [Ladybird: what was migrated][lb-migrated].
  - Against: Disagree: Bun's author says doing everything at once beats an incremental move, and merged one branch after eleven days ([Bun][bun-worked]); Shopify chose a fresh native build over a gradual move inside the old app ([Shopify][shp-migrated]) and shipped it after about two months of beta ([Shopify][shp-checked]); Mindstone rejected a service-by-service move as likely to stall and moved all its services in about two weeks ([Mindstone][mnd-worked]).
- **ROL-2** [stated] Merged and released were separate gates: changes shipped first to a canary or pre-release that few users take, and were promoted only after real use.
  - Old system as oracle: partly. Depends on model ability: no. Strength: medium. Era: 2025–2026; newest: Claude Opus 5.x.
  - Cases: [Bun: what went wrong][bun-wrong], [GitHub: how it was checked][gh-checked], [Google: what went wrong][goo-wrong], [Checkly: what worked][chk-worked], [LaunchDarkly: what worked][ld-worked].
  - Against: Some GitHub regressions still reached a stable release ([GitHub][gh-checked]). GitLab ramped a cohort to full traffic while its shadow comparison flagged a divergence that its labels did not single out ([GitLab][glb-wrong]).
- **ROL-3** [stated] Changes that reached many teams' systems still needed slow production rollouts watched by their owners; the AI pipeline sped the code, not this step.
  - Old system as oracle: no. Depends on model ability: no. Strength: medium. Era: 2025–2026; newest: Claude Opus 4.x.
  - Cases: [Google: what went wrong][goo-wrong], [Bloomberg: what went wrong][bbg-wrong], [GitLab: what went wrong][glb-wrong].
  - Against: A downstream product took the whole Bun rewrite in one release and barely anyone noticed ([Bun][bun-wrong]); monday.com auto-merged its low-risk upgrade pull requests across team-owned repos, leaning on a named owner per change and a rollback mechanism, and advises alerts and error tracking; the speaker says the auto-merge issues did not affect users in a big way ([monday.com][mon-checked], [issues][mon-wrong]).
- **ROL-4** [stated] Deleting the old code in the same change that added the new made concurrent edits to ported code surface as rebase conflicts instead of silent losses.
  - Old system as oracle: partly. Depends on model ability: no. Strength: weak. Era: 2026; newest: Claude Opus 5.x.
  - Cases: [GitHub: how it was checked][gh-checked].
  - Against: Branch drift and rebases still caused a few regressions ([GitHub][gh-wrong]).
- **ROL-5** [stated] Against a busy main branch, agent sessions left open for days piled up drift, and rebases lost changes; agent branches had to stay short-lived.
  - Old system as oracle: partly. Depends on model ability: partly. Strength: weak. Era: 2026; newest: Claude Opus 5.x.
  - Cases: [GitHub: what went wrong][gh-wrong].
  - Against: None found.
- **ROL-6** [ours] On a busy code base line counts mislead; the size of the temporary bridge between old and new, driven to zero, is the clearer progress signal.
  - Old system as oracle: no. Depends on model ability: no. Strength: weak. Era: 2026; newest: Claude Opus 5.x.
  - Cases: [GitHub: numbers][gh-numbers].
  - Against: None found.
- **ROL-7** [stated] A new failure boundary (such as hosting in-process) shipped as an opt-in mode beside the old default, separate from the code port itself.
  - Old system as oracle: partly. Depends on model ability: no. Strength: weak. Era: 2026; newest: Claude Opus 5.x.
  - Cases: [GitHub: how it was checked][gh-checked].
  - Against: None found.
- **ROL-8** [stated] With old and new running side by side, a unit that failed its tests went back to the old framework rather than block the rollout or have each failure diagnosed.
  - Old system as oracle: yes. Depends on model ability: no. Strength: weak. Era: 2025–2026; newest: unstated.
  - Cases: [Uber: what went wrong][ubr-wrong], [Uber: what worked][ubr-worked].
  - Against: None found; Uber does not say how many units stayed on the old framework ([Uber][ubr-wrong]).
- **ROL-9** [stated] Unrequested changes of low priority mostly sat undecided; the authors look to letting owners commit to the generated branch, and to generating hard-to-check moves only when owners ask.
  - Old system as oracle: no. Depends on model ability: no. Strength: weak. Era: 2025–2026; newest: Claude Opus 4.x.
  - Cases: [Bloomberg: what went wrong][bbg-wrong].
  - Against: None found; both remedies are plans the authors have not yet tried.
- **ROL-10** [stated] Shadow agreement on light traffic proved little; teams aimed the old-against-new comparison at the largest and oddest inputs, checked each answer was possible at all, and labelled mismatches by kind.
  - Old system as oracle: partly. Depends on model ability: no. Strength: medium. Era: 2026; newest: Claude (version unstated).
  - Cases: [GitLab: what worked][glb-worked], [GitLab: what went wrong][glb-wrong], [Temporal: what worked][tmp-worked], [Temporal: how it was checked][tmp-checked].
  - Against: None found; GitLab is a seller's account that shows no data, and Temporal reports one defect and does not say whether agents wrote the query that overflowed ([Temporal][tmp-wrong]).
- **ROL-11** [stated] The cut-over went in order of how costly a mistake is to undo, often against the direction data flows: read-only paths first, paths whose output leaves the system last, each behind a flag.
  - Old system as oracle: no. Depends on model ability: no. Strength: weak. Era: 2026; newest: unstated.
  - Cases: [Temporal: what worked][tmp-worked], [Temporal: how it was checked][tmp-checked].
  - Against: None found; one company's account, and it does not report how often the flag was used to roll back ([Temporal][tmp-wrong]).
- **ROL-12** [stated] A small stateless service was cut over at the routing layer: the new one ran beside the old under an extra hostname and was validated, then the old hostname was pointed at it.
  - Old system as oracle: no. Depends on model ability: no. Strength: weak. Era: 2024–2026; newest: Claude Sonnet 4.x.
  - Cases: [Meltwater: how it was checked][mlt-checked], [Meltwater: what worked][mlt-worked].
  - Against: None found; one team's account of a service under two thousand lines with no stored state, and it says neither what the validation covered nor how it would roll back ([Meltwater][mlt-wrong]).

[bbg-wrong]: ../cases/2026-11-03-bloomberg-python-cpp-uplift.md#what-went-wrong
[bun-worked]: ../cases/2026-07-08-bun-zig-to-rust.md#what-worked
[bun-wrong]: ../cases/2026-07-08-bun-zig-to-rust.md#what-went-wrong
[chk-worked]: ../cases/2026-09-01-checkly-nodejs-to-go.md#what-worked
[gh-checked]: ../cases/2026-09-16-github-copilot-runtime-rust.md#how-it-was-checked
[gh-numbers]: ../cases/2026-09-16-github-copilot-runtime-rust.md#numbers
[gh-practices]: ../cases/2026-09-16-github-copilot-runtime-rust.md#practices-to-copy
[gh-worked]: ../cases/2026-09-16-github-copilot-runtime-rust.md#what-worked
[gh-wrong]: ../cases/2026-09-16-github-copilot-runtime-rust.md#what-went-wrong
[glb-worked]: ../cases/2026-07-08-gitlab-rate-limiting.md#what-worked
[glb-wrong]: ../cases/2026-07-08-gitlab-rate-limiting.md#what-went-wrong
[goo-wrong]: ../cases/2025-04-13-google-int64-ids.md#what-went-wrong
[lb-migrated]: ../cases/2026-02-23-ladybird-libjs-rust.md#what-was-migrated
[ld-worked]: ../cases/2026-08-03-launchdarkly-react-to-typescript.md#what-worked
[mlt-checked]: ../cases/2026-08-26-meltwater-rails-elixir-rewrites.md#how-it-was-checked
[mlt-worked]: ../cases/2026-08-26-meltwater-rails-elixir-rewrites.md#what-worked
[mlt-wrong]: ../cases/2026-08-26-meltwater-rails-elixir-rewrites.md#what-went-wrong
[mnd-worked]: ../cases/2026-07-06-mindstone-go-to-typescript.md#what-worked
[mon-checked]: ../cases/2026-07-06-monday-node-upgrade-fleet.md#how-it-was-checked
[mon-wrong]: ../cases/2026-07-06-monday-node-upgrade-fleet.md#what-went-wrong
[shp-checked]: ../cases/2026-09-10-shopify-react-native-to-native.md#how-it-was-checked
[shp-migrated]: ../cases/2026-09-10-shopify-react-native-to-native.md#what-was-migrated
[tmp-checked]: ../cases/2026-09-02-temporal-billing-store-clickhouse.md#how-it-was-checked
[tmp-worked]: ../cases/2026-09-02-temporal-billing-store-clickhouse.md#what-worked
[tmp-wrong]: ../cases/2026-09-02-temporal-billing-store-clickhouse.md#what-went-wrong
[ubr-worked]: ../cases/2026-04-07-uber-junit4-to-junit5.md#what-worked
[ubr-wrong]: ../cases/2026-04-07-uber-junit4-to-junit5.md#what-went-wrong
