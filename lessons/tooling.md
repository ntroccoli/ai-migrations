# Rule-based tools and AI

Splitting the work between deterministic tools and models.

Evidence base: every lesson here comes from the **migrations** in [this collection](../index.md), all done with AI except one rule-based contrast case; many apply to large engineering work done with AI agents generally.

`[stated]`: a source says it or reports it as what worked or failed. `[ours]`: our inference from what a source reports. "Old system as oracle" (`yes`, `partly`, `no`): does the evidence rely on the old system (its tests, its outputs, its users' reports) to tell right from wrong; it says where the evidence came from, not where the lesson applies. "Depends on model ability" (`yes`, `partly`, `no`): `yes` when the lesson states what models or agents can or cannot do, `partly` when it is a process whose need comes from such a behaviour, `no` when it holds whatever the model; the index marks a `yes` lesson whose newest case is over a year old as possibly outdated. "Era": the years the cited cases ran (their publication year when they give no period), then the newest model family: the family of the most recent cited case that names a model (its highest version when it names several), `unstated` when none names one; each case lists all its models. "Strength", capped by the cases in "Cases" (the validator checks it): `strong` needs two or more cases, or one whose source shows its data, and at least one case whose author does not sell the tool; `medium` needs two or more cases, or one that shows its data; any other lesson is `weak`. So a seller's case weighs less: a lesson that rests only on such cases is at most `medium`.

- **TOL-1** [stated] Agents built deterministic tools (analysers, call-site manifests, porting guides, ownership tables); those were reviewed, and later agent work was bound to them.
  - Old system as oracle: partly. Depends on model ability: partly. Strength: strong. Era: 2025–2026; newest: GPT-5.x.
  - Cases: [1Password: what worked][opw-worked], [Bun: what worked][bun-worked], [Intel: who did what][int-who], [Pokémon: what worked][vjx-worked].
  - Against: Ordering errors persisted at 1Password even with explicit rules in place ([1Password][opw-wrong]).
- **TOL-2** [stated] A rule-based codemod ran first and the model got its partial output, with a note wherever the rules gave up; that output anchored the model.
  - Old system as oracle: partly. Depends on model ability: yes. Strength: medium. Era: 2024–2025; newest: Gemini (internal).
  - Cases: [Slack: what worked][slk-worked], [Google: who did what][goo-who].
  - Against: Uber's recipes made all its rewrites with no model step, and its attempt to have AI migrate several files at once failed ([Uber][ubr-who]).
- **TOL-3** [stated] Change sites came from a code index or static analysis, erring toward too many rather than too few, and the model edited the whole file around each hint.
  - Old system as oracle: partly. Depends on model ability: partly. Strength: medium. Era: 2025–2026; newest: Gemini (internal).
  - Cases: [Google: what worked][goo-worked], [1Password: what worked][opw-worked].
  - Against: The index can miss sites beyond its hop limit ([Google][goo-wrong]).
- **TOL-4** [stated] Hand-written transforms kept growing on long-tail patterns, so the rule-based alternative cost the upkeep of its rules too; that long tail is where models paid off.
  - Old system as oracle: no. Depends on model ability: partly. Strength: medium. Era: 2024–2026; newest: Claude (version unstated).
  - Cases: [Spotify: numbers][spo-numbers], [Slack: what went wrong][slk-wrong], [Google: what worked][goo-worked], [Zalando: what worked][zal-worked].
  - Against: Disagree: Uber kept writing recipes for each common build failure and sent failing files back to the old framework, so rules alone carried its long tail while a model attempt failed ([Uber][ubr-wrong]). At Slack the codemod's output still steered the model better than prompt work ([Slack][slk-worked]), so rules stay in the system.
- **TOL-5** [stated] The best agent changed within a year; teams kept agents and models behind their own thin interface, logged traces from day one, and pinned model and settings per run.
  - Old system as oracle: no. Depends on model ability: partly. Strength: medium. Era: 2025–2026; newest: Claude (version unstated).
  - Cases: [Spotify: what worked][spo-worked], [Google: who did what][goo-who].
  - Against: Disagree: GitHub switched models per slice and mid-session, trading repeatability for fit ([GitHub][gh-worked]).
  - Related view (karpathy-ideas): [plan for intelligence brownouts][k-plan-for-intelligence-brownouts], agrees.
- **TOL-11** [stated] With several engineers driving the same rewrite, the team had all of them use one model; its stated reason is that mixed models make style and patterns drift between people.
  - Old system as oracle: no. Depends on model ability: partly. Strength: weak. Era: 2024–2026; newest: Claude Sonnet 4.x.
  - Cases: [Meltwater: what worked][mlt-worked].
  - Against: None found; one team's account. GitHub, with one engineer driving, switched models per slice and mid-session, trading consistency for fit ([GitHub][gh-worked]).
- **TOL-6** [stated] Teams set up linters, formatters, type checks and coding instructions before the first change and ran them inside the agent's loop, not only in CI.
  - Old system as oracle: no. Depends on model ability: partly. Strength: strong. Era: 2024–2026; newest: Claude Opus 5.x.
  - Cases: [GitHub: what worked][gh-worked], [Spotify: practices to copy][spo-practices] (practice: "Run all verifiers"), [Airbnb: what worked][air-worked], [Slack: what worked][slk-worked], [Temporal: what went wrong][tmp-wrong], [LaunchDarkly: what worked][ld-worked].
  - Against: At Shopify, with guidance, linting, tests and static analysis in place, generated code could still repeat logic or drift from the architecture, so native experts stayed essential ([Shopify][shp-wrong]).
  - Related view (karpathy-ideas): [agents ignore code style rules][k-agents-ignore-code-style-rules], agrees.
- **TOL-7** [stated] At very large scale, deterministic rewrites on a typed syntax tree were judged more practical than a model; for any mechanical framework move they were worth trying before choosing a model.
  - Old system as oracle: partly. Depends on model ability: partly. Strength: weak. Era: 2025–2026; newest: unstated.
  - Cases: [Uber: what went wrong][ubr-wrong], [Uber: what worked][ubr-worked].
  - Against: Slack's codemod alone left work that a model then finished ([Slack][slk-worked]); Airbnb's LLM pipeline moved a test framework with no rule-based core ([Airbnb][air-worked]).
- **TOL-8** [stated] Screenshots and accessibility trees made each agent test take minutes; the fix named was a direct way to inspect and drive the running app (state, events, commands, logic run headless).
  - Old system as oracle: partly. Depends on model ability: partly. Strength: weak. Era: 2025–2026; newest: unstated.
  - Cases: [Shopify: what went wrong][shp-wrong], [Shopify: what worked][shp-worked].
  - Against: None found; Shopify gives no measured result for its headless CLI ([Shopify][shp-worked]).
- **TOL-9** [stated] Where the old format was regular, the model filled a schema-checked data object and templates wrote the new files; one template fix then repaired every target.
  - Old system as oracle: partly. Depends on model ability: partly. Strength: weak. Era: 2025–2026; newest: Claude Opus 4.x.
  - Cases: [Bloomberg: what worked][bbg-worked], [Bloomberg: how it was checked][bbg-checked].
  - Against: None found; the extraction path still produced a PR for only part of the tasks in each archetype, with reasons not given ([Bloomberg][bbg-wrong]).
- **TOL-10** [stated] Pre-processing built to cover an older model's gaps was reviewed at each model upgrade; a step stayed only if it added reproducibility or eased debugging.
  - Old system as oracle: no. Depends on model ability: partly. Strength: weak. Era: 2025–2026; newest: Claude Opus 4.x.
  - Cases: [Bloomberg: what went wrong][bbg-wrong].
  - Against: The same authors warn that handing too much to the model makes a pipeline fragile when model behaviour shifts between versions ([Bloomberg][bbg-wrong]).

[air-worked]: ../cases/2025-04-01-airbnb-enzyme-to-rtl.md#what-worked
[bbg-checked]: ../cases/2026-11-03-bloomberg-python-cpp-uplift.md#how-it-was-checked
[bbg-worked]: ../cases/2026-11-03-bloomberg-python-cpp-uplift.md#what-worked
[bbg-wrong]: ../cases/2026-11-03-bloomberg-python-cpp-uplift.md#what-went-wrong
[bun-worked]: ../cases/2026-07-08-bun-zig-to-rust.md#what-worked
[gh-worked]: ../cases/2026-09-16-github-copilot-runtime-rust.md#what-worked
[goo-who]: ../cases/2025-04-13-google-int64-ids.md#who-did-what
[goo-worked]: ../cases/2025-04-13-google-int64-ids.md#what-worked
[goo-wrong]: ../cases/2025-04-13-google-int64-ids.md#what-went-wrong
[int-who]: ../cases/2026-08-24-intel-ideas-c-to-rust.md#who-did-what
[ld-worked]: ../cases/2026-08-03-launchdarkly-react-to-typescript.md#what-worked
[mlt-worked]: ../cases/2026-08-26-meltwater-rails-elixir-rewrites.md#what-worked
[opw-worked]: ../cases/2026-04-20-1password-monolith-refactor.md#what-worked
[opw-wrong]: ../cases/2026-04-20-1password-monolith-refactor.md#what-went-wrong
[shp-worked]: ../cases/2026-09-10-shopify-react-native-to-native.md#what-worked
[shp-wrong]: ../cases/2026-09-10-shopify-react-native-to-native.md#what-went-wrong
[slk-worked]: ../cases/2024-05-22-slack-enzyme-to-rtl.md#what-worked
[slk-wrong]: ../cases/2024-05-22-slack-enzyme-to-rtl.md#what-went-wrong
[spo-numbers]: ../cases/2025-11-06-spotify-honk.md#numbers
[spo-practices]: ../cases/2025-11-06-spotify-honk.md#practices-to-copy
[spo-worked]: ../cases/2025-11-06-spotify-honk.md#what-worked
[tmp-wrong]: ../cases/2026-09-02-temporal-billing-store-clickhouse.md#what-went-wrong
[ubr-who]: ../cases/2026-04-07-uber-junit4-to-junit5.md#who-did-what
[ubr-worked]: ../cases/2026-04-07-uber-junit4-to-junit5.md#what-worked
[ubr-wrong]: ../cases/2026-04-07-uber-junit4-to-junit5.md#what-went-wrong
[vjx-worked]: ../cases/2026-01-25-vjeux-pokemon-showdown-rust.md#what-worked
[zal-worked]: ../cases/2025-02-20-zalando-ui-component-libraries.md#what-worked
[k-agents-ignore-code-style-rules]: https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2026-03-21-agents-ignore-code-style-rules.md
[k-plan-for-intelligence-brownouts]: https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2026-03-11-plan-for-intelligence-brownouts.md
