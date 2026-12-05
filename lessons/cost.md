# Cost

Tokens, money, people's time and the bill after merge.

Evidence base: every lesson here comes from the **migrations** in [this collection](../index.md), all done with AI except one rule-based contrast case; many apply to large engineering work done with AI agents generally.

`[stated]`: a source says it or reports it as what worked or failed. `[ours]`: our inference from what a source reports. "Old system as oracle" (`yes`, `partly`, `no`): does the evidence rely on the old system (its tests, its outputs, its users' reports) to tell right from wrong; it says where the evidence came from, not where the lesson applies. "Depends on model ability" (`yes`, `partly`, `no`): `yes` when the lesson states what models or agents can or cannot do, `partly` when it is a process whose need comes from such a behaviour, `no` when it holds whatever the model; the index marks a `yes` lesson whose newest case is over a year old as possibly outdated. "Era": the years the cited cases ran (their publication year when they give no period), then the newest model family: the family of the most recent cited case that names a model (its highest version when it names several), `unstated` when none names one; each case lists all its models. "Strength", capped by the cases in "Cases" (the validator checks it): `strong` needs two or more cases, or one whose source shows its data, and at least one case whose author does not sell the tool; `medium` needs two or more cases, or one that shows its data; any other lesson is `weak`. So a seller's case weighs less: a lesson that rests only on such cases is at most `medium`.

- **CST-1** [stated] Long agent runs were affordable only with high prompt-cache reuse: a stable prompt prefix, with the hit rate and each kind of token tracked.
  - Old system as oracle: no. Depends on model ability: no. Strength: medium. Era: 2026; newest: Claude Opus 5.x.
  - Cases: [GitHub: numbers][gh-numbers], [GitHub: what worked][gh-worked], [Bun: numbers][bun-numbers].
  - Against: With a model call per file, Zalando put its API bill under $40 per repository before any cache discount ([Zalando][zal-numbers]); the cache matters most for long agent runs. Zalando still ordered its prompt for caching ([Zalando][zal-worked]).
- **CST-2** [ours] The full bill is tokens at the price paid, people's hours by role, compute and CI, review, and the work after merge; most sources give one piece.
  - Old system as oracle: no. Depends on model ability: no. Strength: strong. Era: 2024–2026; newest: GPT-6.x.
  - Cases: [GitHub: numbers][gh-numbers], [Bun: numbers][bun-numbers], [Airbnb: what went wrong][air-wrong], [Spotify: what went wrong][spo-wrong], [ts-rust: numbers][tsr-numbers], [PagerDuty: what went wrong][pgd-wrong].
  - Against: GitHub gives the fullest token breakdown in the set ([GitHub][gh-numbers]).
- **CST-3** [ours] Cost per unit has a long tail, so median and mean both matter, and hub components and hard files size the budget.
  - Old system as oracle: no. Depends on model ability: no. Strength: medium. Era: 2024–2026; newest: Claude Opus 5.x.
  - Cases: [Intel: what worked][int-worked], [GitHub: numbers][gh-numbers], [Airbnb: what went wrong][air-wrong].
  - Against: None found.
- **CST-4** [ours] A published cost depends on the model, how it was reached and the price basis; pre-release, internal or partner models give costs others cannot repeat.
  - Old system as oracle: no. Depends on model ability: no. Strength: medium. Era: 2025–2026; newest: GPT-6.x.
  - Cases: [Bun: who did what][bun-who], [Intel: who did what][int-who], [Google: who did what][goo-who], [Asana: source][asa-source], [ts-rust: numbers][tsr-numbers].
  - Against: None found.
- **CST-5** [ours] Cost per unit holds only inside one case, with its unit named; added lines, production lines, symbols and files differ, and tokens do not convert to money across cases.
  - Old system as oracle: no. Depends on model ability: no. Strength: medium. Era: 2026; newest: Claude Opus 5.x.
  - Cases: [Bun: numbers][bun-numbers], [GitHub: numbers][gh-numbers], [Intel: numbers][int-numbers].
  - Against: None found.
- **CST-6** [ours] The work after merge (regression fixes, security rounds, fuzzing, clean-up and speed work) is part of what the migration cost.
  - Old system as oracle: partly. Depends on model ability: no. Strength: medium. Era: 2024–2026; newest: Claude Opus 5.x.
  - Cases: [Bun: what went wrong][bun-wrong], [GitHub: what went wrong][gh-wrong], [Meltwater: what went wrong][mlt-wrong].
  - Against: None found.
- **CST-7** [ours] Review agents come as a multiple of generation (several reviewers and a fixer per writer), and so does their cost; no case reports their share of tokens.
  - Old system as oracle: no. Depends on model ability: no. Strength: medium. Era: 2026; newest: Claude Opus 5.x.
  - Cases: [Bun: who did what][bun-who], [GitHub: practices to copy][gh-practices] (practice: "several models compare").
  - Against: None found.
- **CST-8** [stated] Missing or broken tests in target repositories, or checks the pipeline could not run, shifted the cost of checking onto the teams receiving the changes; the central figures left it out.
  - Old system as oracle: partly. Depends on model ability: no. Strength: medium. Era: 2025–2026; newest: Claude Opus 4.x.
  - Cases: [Spotify: how it was checked][spo-checked], [Google: what went wrong][goo-wrong], [Bloomberg: what went wrong][bbg-wrong].
  - Against: None found.
- **CST-9** [ours] Pipeline and harness costs pay back over many repositories or migrations; a one-off project gives few runs to repay one, which favours reusing a general harness over building one.
  - Old system as oracle: no. Depends on model ability: no. Strength: weak. Era: 2025–2026; newest: Claude (version unstated).
  - Cases: [Spotify: numbers][spo-numbers], [Spotify: what worked][spo-worked].
  - Against: Disagree: Airbnb built its own pipeline for one migration and finished far inside its manual estimate ([Airbnb][air-who]), and Slack's author expects custom pipelines to stay necessary ([Slack][slk-wrong]).
- **CST-10** [stated] Work was routed by step: scripts for the parts that give the same result every time, a cheap model for triage and easy fixes, a stronger model only when that failed.
  - Old system as oracle: no. Depends on model ability: partly. Strength: weak. Era: 2026; newest: unstated.
  - Cases: [monday.com: who did what][mon-who], [monday.com: what worked][mon-worked].
  - Against: None found; the talk gives no cost figure and no share of fixes per model, so the saving is not measured.

[air-who]: ../cases/2025-04-01-airbnb-enzyme-to-rtl.md#who-did-what
[air-wrong]: ../cases/2025-04-01-airbnb-enzyme-to-rtl.md#what-went-wrong
[asa-source]: ../cases/2026-08-07-asana-enzyme-to-rtl.md#source
[bbg-wrong]: ../cases/2026-11-03-bloomberg-python-cpp-uplift.md#what-went-wrong
[bun-numbers]: ../cases/2026-07-08-bun-zig-to-rust.md#numbers
[bun-who]: ../cases/2026-07-08-bun-zig-to-rust.md#who-did-what
[bun-wrong]: ../cases/2026-07-08-bun-zig-to-rust.md#what-went-wrong
[gh-numbers]: ../cases/2026-09-16-github-copilot-runtime-rust.md#numbers
[gh-practices]: ../cases/2026-09-16-github-copilot-runtime-rust.md#practices-to-copy
[gh-worked]: ../cases/2026-09-16-github-copilot-runtime-rust.md#what-worked
[gh-wrong]: ../cases/2026-09-16-github-copilot-runtime-rust.md#what-went-wrong
[goo-who]: ../cases/2025-04-13-google-int64-ids.md#who-did-what
[goo-wrong]: ../cases/2025-04-13-google-int64-ids.md#what-went-wrong
[int-numbers]: ../cases/2026-08-24-intel-ideas-c-to-rust.md#numbers
[int-who]: ../cases/2026-08-24-intel-ideas-c-to-rust.md#who-did-what
[int-worked]: ../cases/2026-08-24-intel-ideas-c-to-rust.md#what-worked
[mlt-wrong]: ../cases/2026-08-26-meltwater-rails-elixir-rewrites.md#what-went-wrong
[mon-who]: ../cases/2026-07-06-monday-node-upgrade-fleet.md#who-did-what
[mon-worked]: ../cases/2026-07-06-monday-node-upgrade-fleet.md#what-worked
[pgd-wrong]: ../cases/2026-04-13-pagerduty-rundeck-grails-7.md#what-went-wrong
[slk-wrong]: ../cases/2024-05-22-slack-enzyme-to-rtl.md#what-went-wrong
[spo-checked]: ../cases/2025-11-06-spotify-honk.md#how-it-was-checked
[spo-numbers]: ../cases/2025-11-06-spotify-honk.md#numbers
[spo-worked]: ../cases/2025-11-06-spotify-honk.md#what-worked
[spo-wrong]: ../cases/2025-11-06-spotify-honk.md#what-went-wrong
[tsr-numbers]: ../cases/2026-10-07-ping-tsgo-to-rust.md#numbers
[zal-numbers]: ../cases/2025-02-20-zalando-ui-component-libraries.md#numbers
[zal-worked]: ../cases/2025-02-20-zalando-ui-component-libraries.md#what-worked
