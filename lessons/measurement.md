# Measuring and reading results

How to read the numbers in these sources, and how to report your own.

Evidence base: every lesson here comes from the **migrations** in [this collection](../index.md), all done with AI except one rule-based contrast case; many apply to large engineering work done with AI agents generally.

`[stated]`: a source says it or reports it as what worked or failed. `[ours]`: our inference from what a source reports. "Old system as oracle" (`yes`, `partly`, `no`): does the evidence rely on the old system (its tests, its outputs, its users' reports) to tell right from wrong; it says where the evidence came from, not where the lesson applies. "Depends on model ability" (`yes`, `partly`, `no`): `yes` when the lesson states what models or agents can or cannot do, `partly` when it is a process whose need comes from such a behaviour, `no` when it holds whatever the model; the index marks a `yes` lesson whose newest case is over a year old as possibly outdated. "Era": the years the cited cases ran (their publication year when they give no period), then the newest model family: the family of the most recent cited case that names a model (its highest version when it names several), `unstated` when none names one; each case lists all its models. "Strength", capped by the cases in "Cases" (the validator checks it): `strong` needs two or more cases, or one whose source shows its data, and at least one case whose author does not sell the tool; `medium` needs two or more cases, or one that shows its data; any other lesson is `weak`. So a seller's case weighs less: a lesson that rests only on such cases is at most `medium`.

- **MSR-1** [ours] Savings measured against a manual effort that never ran are self-estimates; each figure holds only with its basis beside it, and such figures do not add across cases.
  - Old system as oracle: no. Depends on model ability: no. Strength: strong. Era: 2024–2026; newest: Claude Sonnet 4.x.
  - Cases: [Google: what went wrong][goo-wrong], [Spotify: numbers][spo-numbers], [Airbnb: numbers][air-numbers], [Slack: numbers][slk-numbers], [Bun: numbers][bun-numbers], [1Password: what went wrong][opw-wrong], [PagerDuty: numbers][pgd-numbers], [Mindstone: numbers][mnd-numbers], [Meltwater: what went wrong][mlt-wrong].
  - Against: Google's estimate at least agrees with its measured shares of model-made edits ([Google][goo-numbers]).
- **MSR-2** [ours] Success rates rested on different bases (attempted, opened, merged, dropped from scope) that differed several-fold; each measure means little without its base.
  - Old system as oracle: no. Depends on model ability: no. Strength: strong. Era: 2024–2026; newest: Claude Opus 4.x.
  - Cases: [Spotify: what went wrong][spo-wrong], [Slack: how it was checked][slk-checked], [Zalando: how it was checked][zal-checked], [Bloomberg: how it was checked][bbg-checked], [Spartacus: what went wrong][spa-wrong].
  - Against: Airbnb's main rate covers its whole file set ([Airbnb][air-numbers]).
- **MSR-3** [ours] Each source's weight depends on the author's stake in the tool (seller, owner, partner); none of the cases had outside measurement.
  - Old system as oracle: no. Depends on model ability: no. Strength: medium. Era: 2025–2026; newest: Claude Opus 5.x.
  - Cases: [Bun: who did what][bun-who], [GitHub: context][gh-context], [Spotify: context][spo-context], [1Password: context][opw-context], [Intel: who did what][int-who].
  - Against: Google lists its own threats to validity ([Google][goo-wrong]), and Slack has no stake in the model it used ([Slack][slk-who]).
- **MSR-4** [stated] Gains credited to the migration could include work that landed in the same window (other speed work, linker changes, unrelated fixes), which had to be separated out before any credit.
  - Old system as oracle: partly. Depends on model ability: no. Strength: medium. Era: 2026; newest: Claude Opus 5.x.
  - Cases: [GitHub: what went wrong][gh-wrong], [Bun: what went wrong][bun-wrong].
  - Against: Disagree: the Zig creator credits link-time optimisation the old toolchain already had for Bun's speed-up ([Bun][bun-wrong]).
- **MSR-5** [stated] Escaped defects are unknown by nature; known regressions were published as a floor, grouped by cause, beside a before-and-after proxy labelled as a proxy.
  - Old system as oracle: partly. Depends on model ability: no. Strength: medium. Era: 2026; newest: Claude Opus 5.x.
  - Cases: [GitHub: what went wrong][gh-wrong], [Bun: what went wrong][bun-wrong].
  - Against: Airbnb reports no defects after merge at all, which is missing data, not evidence ([Airbnb][air-wrong]).
- **MSR-6** [ours] Activity numbers (lines per minute, commits, merged changes) are not progress; verified behaviour, or the shrinking list of remaining sites, is.
  - Old system as oracle: partly. Depends on model ability: no. Strength: medium. Era: 2025–2026; newest: GPT-6.x.
  - Cases: [Bun: numbers][bun-numbers], [Spotify: numbers][spo-numbers], [GitHub: what went wrong][gh-wrong], [Pokémon: how it was checked][vjx-checked], [ts-rust: what went wrong][tsr-wrong].
  - Against: None found.
- **MSR-7** [ours] Early negative results, and results from pre-release or restricted models, may not hold for the models a reader uses; a lesson's date matters before it is reused.
  - Old system as oracle: no. Depends on model ability: partly. Strength: medium. Era: 2024–2026; newest: GPT-5.x.
  - Cases: [Slack: who did what][slk-who], [Bun: who did what][bun-who], [Intel: who did what][int-who], [Google: what went wrong][goo-wrong], [Uber: what went wrong][ubr-wrong].
  - Against: 1Password's 2026 agents still broke ordering rules ([1Password][opw-wrong]), so some failures persist across eras.
- **MSR-8** [ours] Finding sites, building manifests and codemods were often the hard part, and deterministic tools did them; that work is not the model's to credit.
  - Old system as oracle: no. Depends on model ability: no. Strength: strong. Era: 2024–2026; newest: Claude Opus 4.x.
  - Cases: [Google: who did what][goo-who], [Slack: who did what][slk-who], [1Password: who did what][opw-who], [Spotify: who did what][spo-who], [Uber: who did what][ubr-who], [Bloomberg: who did what][bbg-who].
  - Against: In Bun almost all the work ran through agent workflows ([Bun][bun-who]).
- **MSR-9** [stated] Estimates of savings from the tool's own builders were biased; a savings claim needs people's share measured from file snapshots or logs from day one.
  - Old system as oracle: no. Depends on model ability: no. Strength: medium. Era: 2025–2026; newest: Gemini (internal).
  - Cases: [Google: how it was checked][goo-checked], [Google: what went wrong][goo-wrong], [Temporal: what went wrong][tmp-wrong].
  - Against: Google itself warns that edit distance misses the thinking behind edits, and the snapshot method skips edits made along the way, so it understates people's share ([Google][goo-wrong]).
- **MSR-10** [stated] A merge rate undercounted unrequested changes, missing targets whose owners rejected the change and then migrated anyway, often reusing it.
  - Old system as oracle: no. Depends on model ability: no. Strength: weak. Era: 2025–2026; newest: Claude Opus 4.x.
  - Cases: [Bloomberg: what worked][bbg-worked].
  - Against: None found; Bloomberg followed up only the rejected Python PRs, not the far larger group left without a decision ([Bloomberg][bbg-worked]).

[air-numbers]: ../cases/2025-04-01-airbnb-enzyme-to-rtl.md#numbers
[air-wrong]: ../cases/2025-04-01-airbnb-enzyme-to-rtl.md#what-went-wrong
[bbg-checked]: ../cases/2026-11-03-bloomberg-python-cpp-uplift.md#how-it-was-checked
[bbg-who]: ../cases/2026-11-03-bloomberg-python-cpp-uplift.md#who-did-what
[bbg-worked]: ../cases/2026-11-03-bloomberg-python-cpp-uplift.md#what-worked
[bun-numbers]: ../cases/2026-07-08-bun-zig-to-rust.md#numbers
[bun-who]: ../cases/2026-07-08-bun-zig-to-rust.md#who-did-what
[bun-wrong]: ../cases/2026-07-08-bun-zig-to-rust.md#what-went-wrong
[gh-context]: ../cases/2026-09-16-github-copilot-runtime-rust.md#context
[gh-wrong]: ../cases/2026-09-16-github-copilot-runtime-rust.md#what-went-wrong
[goo-checked]: ../cases/2025-04-13-google-int64-ids.md#how-it-was-checked
[goo-numbers]: ../cases/2025-04-13-google-int64-ids.md#numbers
[goo-who]: ../cases/2025-04-13-google-int64-ids.md#who-did-what
[goo-wrong]: ../cases/2025-04-13-google-int64-ids.md#what-went-wrong
[int-who]: ../cases/2026-08-24-intel-ideas-c-to-rust.md#who-did-what
[mlt-wrong]: ../cases/2026-08-26-meltwater-rails-elixir-rewrites.md#what-went-wrong
[mnd-numbers]: ../cases/2026-07-06-mindstone-go-to-typescript.md#numbers
[opw-context]: ../cases/2026-04-20-1password-monolith-refactor.md#context
[opw-who]: ../cases/2026-04-20-1password-monolith-refactor.md#who-did-what
[opw-wrong]: ../cases/2026-04-20-1password-monolith-refactor.md#what-went-wrong
[pgd-numbers]: ../cases/2026-04-13-pagerduty-rundeck-grails-7.md#numbers
[slk-checked]: ../cases/2024-05-22-slack-enzyme-to-rtl.md#how-it-was-checked
[slk-numbers]: ../cases/2024-05-22-slack-enzyme-to-rtl.md#numbers
[slk-who]: ../cases/2024-05-22-slack-enzyme-to-rtl.md#who-did-what
[spa-wrong]: ../cases/2026-04-13-lutz-leonhardt-spartacus-signal-forms.md#what-went-wrong
[spo-context]: ../cases/2025-11-06-spotify-honk.md#context
[spo-numbers]: ../cases/2025-11-06-spotify-honk.md#numbers
[spo-who]: ../cases/2025-11-06-spotify-honk.md#who-did-what
[spo-wrong]: ../cases/2025-11-06-spotify-honk.md#what-went-wrong
[tmp-wrong]: ../cases/2026-09-02-temporal-billing-store-clickhouse.md#what-went-wrong
[tsr-wrong]: ../cases/2026-10-07-ping-tsgo-to-rust.md#what-went-wrong
[ubr-who]: ../cases/2026-04-07-uber-junit4-to-junit5.md#who-did-what
[ubr-wrong]: ../cases/2026-04-07-uber-junit4-to-junit5.md#what-went-wrong
[vjx-checked]: ../cases/2026-01-25-vjeux-pokemon-showdown-rust.md#how-it-was-checked
[zal-checked]: ../cases/2025-02-20-zalando-ui-component-libraries.md#how-it-was-checked
