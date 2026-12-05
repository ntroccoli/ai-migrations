# Human oversight

Where people stay in the loop, and what they guard.

Evidence base: every lesson here comes from the **migrations** in [this collection](../index.md), all done with AI except one rule-based contrast case; many apply to large engineering work done with AI agents generally.

`[stated]`: a source says it or reports it as what worked or failed. `[ours]`: our inference from what a source reports. "Old system as oracle" (`yes`, `partly`, `no`): does the evidence rely on the old system (its tests, its outputs, its users' reports) to tell right from wrong; it says where the evidence came from, not where the lesson applies. "Depends on model ability" (`yes`, `partly`, `no`): `yes` when the lesson states what models or agents can or cannot do, `partly` when it is a process whose need comes from such a behaviour, `no` when it holds whatever the model; the index marks a `yes` lesson whose newest case is over a year old as possibly outdated. "Era": the years the cited cases ran (their publication year when they give no period), then the newest model family: the family of the most recent cited case that names a model (its highest version when it names several), `unstated` when none names one; each case lists all its models. "Strength", capped by the cases in "Cases" (the validator checks it): `strong` needs two or more cases, or one whose source shows its data, and at least one case whose author does not sell the tool; `medium` needs two or more cases, or one that shows its data; any other lesson is `weak`. So a seller's case weighs less: a lesson that rests only on such cases is at most `medium`.

- **OVS-1** [stated] An agent that changed the code could also change what counts as correct; the guard named was a separate owner's approval for edits to tests, snapshots, baselines and waiver labels.
  - Old system as oracle: partly. Depends on model ability: partly. Strength: medium. Era: 2025–2026; newest: Claude Opus 5.x.
  - Cases: [GitHub: practices to copy][gh-practices] (practice: "escape hatches"), [GitHub: what went wrong][gh-wrong], [Spotify: what went wrong][spo-wrong], [Bun: how it was checked][bun-checked], [Intel: what went wrong][int-wrong], [Pokémon: what went wrong][vjx-wrong].
  - Against: Disagree: Mindstone had agents write and edit the tests before the port, with audit scripts, a no-go default and automatic rollback of test edits that broke the suite in place of an owner's approval; people stepped in when a close read found the first suite hollow ([Mindstone][mnd-who], [rollback][mnd-wrong]). Ladybird's pull request edited 42 expected-output files beside the port, all in the author's commits, and another contributor approved it after one small inline suggestion ([Ladybird][lb-wrong], [review][lb-who]).
- **OVS-2** [stated] In some cases the final merge stayed with a person who checked how the agent answered CI and review, not only the diff.
  - Old system as oracle: no. Depends on model ability: partly. Strength: strong. Era: 2024–2026; newest: Claude Opus 5.x.
  - Cases: [GitHub: how it was checked][gh-checked], [Google: how it was checked][goo-checked], [Slack: who did what][slk-who].
  - Against: Disagree: in Bun no person read every line; the engineer checked the reviewers instead ([Bun][bun-checked]), and an outside critic calls it unreviewed. ts-rust shipped releases whose author says he read none of the code, names no other reviewer, and gates each revision by comparison with the original's output ([ts-rust][tsr-checked]). monday.com auto-merged its low-risk upgrade pull requests with no person, about 87% of repos, and kept people for the risky tail ([monday.com][mon-checked]), and the speaker says some of its auto-merges caused issues that did not affect users in a big way ([issues][mon-wrong]).
- **OVS-3** [stated] Teams decided up front where automation stops (a retry cap, a residue size, a category for people) and handed over with the failed attempt as the starting point.
  - Old system as oracle: no. Depends on model ability: no. Strength: strong. Era: 2024–2026; newest: Claude Opus 4.x.
  - Cases: [Airbnb: what worked][air-worked], [Airbnb: practices to copy][air-practices] (practice: "at a ceiling"), [1Password: practices to copy][opw-practices] (practice: "stops and escalates"), [Google: who did what][goo-who], [Bloomberg: who did what][bbg-who], [Bloomberg: what went wrong][bbg-wrong], [GitLab: how it was checked][glb-checked], [monday.com: who did what][mon-who].
  - Against: Uber's stop rule was a revert to the old framework, not a hand-over to people ([Uber][ubr-wrong]).
- **OVS-4** [stated] Each human approval was bound to the exact text approved, such as a hash of the plan, so any later edit to the plan needed a fresh approval.
  - Old system as oracle: no. Depends on model ability: no. Strength: weak. Era: 2025–2026; newest: unstated.
  - Cases: [Shopify: how it was checked][shp-checked].
  - Against: None found.
- **OVS-5** [stated] One author's plan runs agents in small waves mixing simple targets with known edge cases, pausing for a person's approval between waves, so one systematic mistake cannot reach every target.
  - Old system as oracle: partly. Depends on model ability: partly. Strength: weak. Era: 2026; newest: Claude Sonnet 4.x.
  - Cases: [Spartacus: how it was checked][spa-checked], [Spartacus: practices to copy][spa-practices] (practice: "small mixed waves").
  - Against: None found; the waves are the author's plan after the first run, and in our reading the one wave run so far still let a changed email rule through ([Spartacus][spa-wrong]).

[air-practices]: ../cases/2025-04-01-airbnb-enzyme-to-rtl.md#practices-to-copy
[air-worked]: ../cases/2025-04-01-airbnb-enzyme-to-rtl.md#what-worked
[bbg-who]: ../cases/2026-11-03-bloomberg-python-cpp-uplift.md#who-did-what
[bbg-wrong]: ../cases/2026-11-03-bloomberg-python-cpp-uplift.md#what-went-wrong
[bun-checked]: ../cases/2026-07-08-bun-zig-to-rust.md#how-it-was-checked
[gh-checked]: ../cases/2026-09-16-github-copilot-runtime-rust.md#how-it-was-checked
[gh-practices]: ../cases/2026-09-16-github-copilot-runtime-rust.md#practices-to-copy
[gh-wrong]: ../cases/2026-09-16-github-copilot-runtime-rust.md#what-went-wrong
[glb-checked]: ../cases/2026-07-08-gitlab-rate-limiting.md#how-it-was-checked
[goo-checked]: ../cases/2025-04-13-google-int64-ids.md#how-it-was-checked
[goo-who]: ../cases/2025-04-13-google-int64-ids.md#who-did-what
[int-wrong]: ../cases/2026-08-24-intel-ideas-c-to-rust.md#what-went-wrong
[lb-who]: ../cases/2026-02-23-ladybird-libjs-rust.md#who-did-what
[lb-wrong]: ../cases/2026-02-23-ladybird-libjs-rust.md#what-went-wrong
[mnd-who]: ../cases/2026-07-06-mindstone-go-to-typescript.md#who-did-what
[mnd-wrong]: ../cases/2026-07-06-mindstone-go-to-typescript.md#what-went-wrong
[mon-checked]: ../cases/2026-07-06-monday-node-upgrade-fleet.md#how-it-was-checked
[mon-who]: ../cases/2026-07-06-monday-node-upgrade-fleet.md#who-did-what
[mon-wrong]: ../cases/2026-07-06-monday-node-upgrade-fleet.md#what-went-wrong
[opw-practices]: ../cases/2026-04-20-1password-monolith-refactor.md#practices-to-copy
[shp-checked]: ../cases/2026-09-10-shopify-react-native-to-native.md#how-it-was-checked
[slk-who]: ../cases/2024-05-22-slack-enzyme-to-rtl.md#who-did-what
[spa-checked]: ../cases/2026-04-13-lutz-leonhardt-spartacus-signal-forms.md#how-it-was-checked
[spa-practices]: ../cases/2026-04-13-lutz-leonhardt-spartacus-signal-forms.md#practices-to-copy
[spa-wrong]: ../cases/2026-04-13-lutz-leonhardt-spartacus-signal-forms.md#what-went-wrong
[spo-wrong]: ../cases/2025-11-06-spotify-honk.md#what-went-wrong
[tsr-checked]: ../cases/2026-10-07-ping-tsgo-to-rust.md#how-it-was-checked
[ubr-wrong]: ../cases/2026-04-07-uber-junit4-to-junit5.md#what-went-wrong
[vjx-wrong]: ../cases/2026-01-25-vjeux-pokemon-showdown-rust.md#what-went-wrong
