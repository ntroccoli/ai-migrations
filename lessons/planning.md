# Planning and scoping

How to size, slice, order and stage a large piece of AI-driven work before agents touch the code.

Evidence base: every lesson here comes from the **migrations** in [this collection](../index.md), all done with AI except one rule-based contrast case; many apply to large engineering work done with AI agents generally.

`[stated]`: a source says it or reports it as what worked or failed. `[ours]`: our inference from what a source reports. "Old system as oracle" (`yes`, `partly`, `no`): does the evidence rely on the old system (its tests, its outputs, its users' reports) to tell right from wrong; it says where the evidence came from, not where the lesson applies. "Depends on model ability" (`yes`, `partly`, `no`): `yes` when the lesson states what models or agents can or cannot do, `partly` when it is a process whose need comes from such a behaviour, `no` when it holds whatever the model; the index marks a `yes` lesson whose newest case is over a year old as possibly outdated. "Era": the years the cited cases ran (their publication year when they give no period), then the newest model family: the family of the most recent cited case that names a model (its highest version when it names several), `unstated` when none names one; each case lists all its models. "Strength", capped by the cases in "Cases" (the validator checks it): `strong` needs two or more cases, or one whose source shows its data, and at least one case whose author does not sell the tool; `medium` needs two or more cases, or one that shows its data; any other lesson is `weak`. So a seller's case weighs less: a lesson that rests only on such cases is at most `medium`.

- **PLN-1** [stated] Teams piloted the whole pipeline (build, CI, review, packaging, release) on a few easy, well-tested units and settled the conventions before fanning out to the rest.
  - Old system as oracle: partly. Depends on model ability: no. Strength: strong. Era: 2024–2026; newest: Claude Opus 5.x.
  - Cases: [Bun: what worked][bun-worked], [GitHub: what worked][gh-worked], [Google: what worked][goo-worked], [Airbnb: who did what][air-who], [Spartacus: what worked][spa-worked], [Spartacus: what went wrong][spa-wrong], [ServiceTitan: what went wrong][stn-wrong], [Meltwater: what worked][mlt-worked], [monday.com: what worked][mon-worked].
  - Against: Bun's three-file trial did not reveal the clash between agents sharing one checkout that hit minutes into the full run ([Bun][bun-wrong]).
- **PLN-2** [stated] Most of the effort went into specs, porting guides, manifests and tooling before the bulk run; that phase needed a schedule and staff of its own, not only the execution.
  - Old system as oracle: no. Depends on model ability: no. Strength: strong. Era: 2025–2026; newest: Claude Opus 5.x.
  - Cases: [1Password: what worked][opw-worked], [Bun: what worked][bun-worked], [GitHub: what worked][gh-worked], [Uber: what worked][ubr-worked], [ServiceTitan: who did what][stn-who].
  - Against: At Airbnb the bulk run was quick, but the long tail then took days of tuning and a week by hand ([Airbnb][air-wrong]): the tail is the other large cost. LaunchDarkly spent a year on feedback loops and guardrails first, yet says it would skip most of the specs and plans next time and use the old code as the spec ([LaunchDarkly][ld-wrong]).
- **PLN-3** [stated] Scope was worth re-measuring while the work ran: in a live repository, code moving into scope and code written meanwhile can multiply the first estimate.
  - Old system as oracle: no. Depends on model ability: no. Strength: medium. Era: 2026; newest: Claude Opus 5.x.
  - Cases: [GitHub: what went wrong][gh-wrong].
  - Against: None found; the Airbnb file set was fixed, so it had no inflow ([Airbnb][air-numbers]); LaunchDarkly's scope grew from work the team found it had skipped, not from new code ([LaunchDarkly][ld-wrong]).
- **PLN-4** [stated] Teams ordered the slices along the dependency graph, leaves first and the most connected hub last; one port approached the hub from both ends at once, and that went wrong.
  - Old system as oracle: no. Depends on model ability: no. Strength: medium. Era: 2026; newest: Claude Opus 5.x.
  - Cases: [GitHub: what worked][gh-worked], [GitHub: what went wrong][gh-wrong], [Intel: who did what][int-who], [1Password: what worked][opw-worked].
  - Against: Disagree: the Pokémon Showdown port went through methods in list order with no working slices and joined them only at the end, then fixed what diverged from the old engine ([Pokémon][vjx-worked]); our reading is that a full old-engine oracle made the order matter less.
- **PLN-5** [stated] Teams that translated first and redesigned later kept behaviour the same during the move, so any failure pointed at the port, not at a deliberate change.
  - Old system as oracle: yes. Depends on model ability: no. Strength: medium. Era: 2025–2026; newest: GPT-6.x.
  - Cases: [GitHub: practices to copy][gh-practices] (practice: "Translate first"), [Bun: what worked][bun-worked], [Pokémon: what was migrated][vjx-migrated], [ts-rust: what was migrated][tsr-migrated], [Ladybird: what went wrong][lb-wrong], [Mindstone: what was migrated][mnd-migrated], [Checkly: what went wrong][chk-wrong].
  - Against: Disagree: Intel aims for idiomatic data structures at translation time ([Intel][int-practices] (practice: "Translate data structures first")), and GitHub's own review prompt asked for idiomatic, optimised code during the port. Shopify retired or simplified some Shop screens during the move, though each checkpoint still had to match the running old app ([Shopify][shp-migrated], [checkpoints][shp-checked]). Datadog ruled out keeping its key-value model on the new database, whose heaviest operations were estimated far too slow, and people redesigned the schema before the port, while the old tests still judged behaviour ([Datadog][ddg-wrong], [checks][ddg-checked]). A Gatsby-to-Next.js move failed when the agent ported the old design faithfully, data layers included, and worked once the target's architecture was built first ([Gatsby blog][rmg-wrong]).
- **PLN-6** [stated] Gains differed by class of work: bounded, repetitive edits gained a lot; work with ordering, schema or shared-state constraints gained far less.
  - Old system as oracle: no. Depends on model ability: yes. Strength: medium. Era: 2024–2026; newest: Claude (version unstated).
  - Cases: [1Password: what worked][opw-worked], [1Password: what went wrong][opw-wrong], [Spotify: numbers][spo-numbers], [Zalando: what went wrong][zal-wrong], [Temporal: what worked][tmp-worked].
  - Against: Uber's repetitive test-framework move did not work with generative AI over several files at once, which the authors put down to scale and in-house test patterns ([Uber][ubr-wrong]).
  - Related view (karpathy-ideas): [coding agents weak on novel code][k-coding-agents-weak-on-novel-code], agrees.
- **PLN-7** [ours] Agents change the price of rewrites shelved for cost, which makes them worth reopening; the comparison is doing nothing, not a manual rewrite nobody would fund.
  - Old system as oracle: no. Depends on model ability: partly. Strength: medium. Era: 2024–2026; newest: Claude Opus 5.x.
  - Cases: [Bun: numbers][bun-numbers], [GitHub: context][gh-context], [1Password: what worked][opw-worked], [Meltwater: what worked][mlt-worked].
  - Against: Slack had no do-nothing option: the old library blocked a framework upgrade ([Slack][slk-context]); service extraction at 1Password gained only modestly ([1Password][opw-wrong]); and at Temporal the teardown teams usually defer became cheap, but the authors credit habits already in place more than the model ([Temporal][tmp-worked]).
- **PLN-8** [stated] Teams left out segments they could not specify or verify (non-standard repositories, unsupported platforms, languages the model handled poorly) rather than force one approach on all.
  - Old system as oracle: no. Depends on model ability: partly. Strength: medium. Era: 2025–2026; newest: Claude Opus 4.x.
  - Cases: [Spotify: what went wrong][spo-wrong], [Google: what went wrong][goo-wrong], [Uber: what worked][ubr-worked], [Bloomberg: what worked][bbg-worked].
  - Against: Bloomberg did not leave its rare archetypes out: each got a generic starting-point PR, labelled as such, for its owners to finish ([Bloomberg][bbg-wrong]).
- **PLN-9** [ours] Abandoned attempts appear here only inside stories that end in a success, so success odds read from these cases are inflated; plans need room for a partial outcome and a stop rule.
  - Old system as oracle: partly. Depends on model ability: no. Strength: medium. Era: 2024–2026; newest: GPT-6.x.
  - Cases: [Slack: what went wrong][slk-wrong], [1Password: what went wrong][opw-wrong], [Spotify: what went wrong][spo-wrong], [Airbnb: what went wrong][air-wrong], [ts-rust: what went wrong][tsr-wrong], [Gatsby blog: what went wrong][rmg-wrong], [LaunchDarkly: what went wrong][ld-wrong].
  - Against: Uber reports an AI attempt that failed and was dropped, a first in this collection, though it names no model, size or date ([Uber][ubr-wrong]); ts-rust reports a first attempt that ran for months below its target before a restart replaced its code, with no stop rule stated ([ts-rust][tsr-wrong]); the migrations themselves are all survivors.
- **PLN-10** [stated] Teams measured how often each pattern (runner, rule, base class) was used and how automatable it was, and built the transforms or prompts with the best return first.
  - Old system as oracle: no. Depends on model ability: partly. Strength: medium. Era: 2025–2026; newest: Claude Opus 4.x.
  - Cases: [Uber: what worked][ubr-worked], [Bloomberg: what worked][bbg-worked].
  - Against: None found; Bloomberg's authors say easier archetypes may have gone first, which can inflate early success rates ([Bloomberg][bbg-wrong]).
- **PLN-11** [stated] Shopify's author says porting a whole app in one pass, even from specs gathered first, gives code nobody can maintain; the alternative was small ordered slices a person could review quickly.
  - Old system as oracle: partly. Depends on model ability: partly. Strength: medium. Era: 2024–2026; newest: Claude Sonnet 4.x.
  - Cases: [Shopify: what went wrong][shp-wrong], [Shopify: how it was checked][shp-checked], [Pokémon: what went wrong][vjx-wrong], [ServiceTitan: what went wrong][stn-wrong], [Meltwater: how it was checked][mlt-checked].
  - Against: Disagree: Bun merged a whole port as one branch ([Bun][bun-worked]), though built from many agent-sized units, not in one pass. Ladybird likewise steered its port in many small prompts but merged it as one large pull request a day after opening it ([Ladybird][lb-who]). After its failed one-shot attempt (cited above), the same Pokémon Showdown port ported every method before running any of it and joined them once, arguing that growing it slice by slice would relearn settled design ([Pokémon][vjx-worked]). LaunchDarkly's one-system attempt failed, but the phases that then worked were each a whole feature of thousands of lines, and review became its slow step ([LaunchDarkly][ld-worked], [review][ld-wrong]).
- **PLN-12** [stated] Teams sorted targets into archetypes, each with its own prompt, data collection and checks; one team gave rare archetypes a generic starting point instead of dedicated automation.
  - Old system as oracle: no. Depends on model ability: partly. Strength: medium. Era: 2025–2026; newest: Claude Opus 4.x.
  - Cases: [Bloomberg: what worked][bbg-worked], [Bloomberg: what went wrong][bbg-wrong], [Mindstone: what worked][mnd-worked], [Mindstone: what went wrong][mnd-wrong].
  - Against: Airbnb ran one pipeline over all its files and grouped the failures by status afterwards; its case reports no sorting up front ([Airbnb][air-worked]).
- **PLN-13** [stated] In a framework move and a data-store move, the target's foundation (architecture, data model) was built in its own idiom first, old parts ported onto it; one straight port rebuilt the old layers.
  - Old system as oracle: no. Depends on model ability: partly. Strength: weak. Era: 2025–2026; newest: Claude (version unstated).
  - Cases: [Gatsby blog: what went wrong][rmg-wrong], [Gatsby blog: what worked][rmg-worked], [Datadog: who did what][ddg-who], [Datadog: what went wrong][ddg-wrong].
  - Against: None found; language ports judged against the old system did the opposite, translating the old design first ([Ladybird][lb-wrong], [Mindstone][mnd-migrated]), and Gatsby is one small blog, and Datadog ruled out its straight port on an estimate without building it ([Datadog][ddg-wrong]).
- **PLN-14** [ours] A migration pipeline kept rerunnable from the start lets a better design found midway be applied by rerunning the whole move instead of patching what already moved.
  - Old system as oracle: no. Depends on model ability: no. Strength: weak. Era: 2025; newest: unstated.
  - Cases: [ServiceTitan: what worked][stn-worked].
  - Against: None found; one remark in a talk, which gives rerunning as a claimed ability and does not say whether the team ever reran the move or what a rerun cost.

[air-numbers]: ../cases/2025-04-01-airbnb-enzyme-to-rtl.md#numbers
[air-who]: ../cases/2025-04-01-airbnb-enzyme-to-rtl.md#who-did-what
[air-worked]: ../cases/2025-04-01-airbnb-enzyme-to-rtl.md#what-worked
[air-wrong]: ../cases/2025-04-01-airbnb-enzyme-to-rtl.md#what-went-wrong
[bbg-worked]: ../cases/2026-11-03-bloomberg-python-cpp-uplift.md#what-worked
[bbg-wrong]: ../cases/2026-11-03-bloomberg-python-cpp-uplift.md#what-went-wrong
[bun-numbers]: ../cases/2026-07-08-bun-zig-to-rust.md#numbers
[bun-worked]: ../cases/2026-07-08-bun-zig-to-rust.md#what-worked
[bun-wrong]: ../cases/2026-07-08-bun-zig-to-rust.md#what-went-wrong
[chk-wrong]: ../cases/2026-09-01-checkly-nodejs-to-go.md#what-went-wrong
[ddg-checked]: ../cases/2026-06-23-datadog-foundationdb-to-postgres.md#how-it-was-checked
[ddg-who]: ../cases/2026-06-23-datadog-foundationdb-to-postgres.md#who-did-what
[ddg-wrong]: ../cases/2026-06-23-datadog-foundationdb-to-postgres.md#what-went-wrong
[gh-context]: ../cases/2026-09-16-github-copilot-runtime-rust.md#context
[gh-practices]: ../cases/2026-09-16-github-copilot-runtime-rust.md#practices-to-copy
[gh-worked]: ../cases/2026-09-16-github-copilot-runtime-rust.md#what-worked
[gh-wrong]: ../cases/2026-09-16-github-copilot-runtime-rust.md#what-went-wrong
[goo-worked]: ../cases/2025-04-13-google-int64-ids.md#what-worked
[goo-wrong]: ../cases/2025-04-13-google-int64-ids.md#what-went-wrong
[int-practices]: ../cases/2026-08-24-intel-ideas-c-to-rust.md#practices-to-copy
[int-who]: ../cases/2026-08-24-intel-ideas-c-to-rust.md#who-did-what
[lb-who]: ../cases/2026-02-23-ladybird-libjs-rust.md#who-did-what
[lb-wrong]: ../cases/2026-02-23-ladybird-libjs-rust.md#what-went-wrong
[ld-worked]: ../cases/2026-08-03-launchdarkly-react-to-typescript.md#what-worked
[ld-wrong]: ../cases/2026-08-03-launchdarkly-react-to-typescript.md#what-went-wrong
[mlt-checked]: ../cases/2026-08-26-meltwater-rails-elixir-rewrites.md#how-it-was-checked
[mlt-worked]: ../cases/2026-08-26-meltwater-rails-elixir-rewrites.md#what-worked
[mnd-migrated]: ../cases/2026-07-06-mindstone-go-to-typescript.md#what-was-migrated
[mnd-worked]: ../cases/2026-07-06-mindstone-go-to-typescript.md#what-worked
[mnd-wrong]: ../cases/2026-07-06-mindstone-go-to-typescript.md#what-went-wrong
[mon-worked]: ../cases/2026-07-06-monday-node-upgrade-fleet.md#what-worked
[opw-worked]: ../cases/2026-04-20-1password-monolith-refactor.md#what-worked
[opw-wrong]: ../cases/2026-04-20-1password-monolith-refactor.md#what-went-wrong
[rmg-worked]: ../cases/2025-08-09-robert-marshall-gatsby-to-nextjs.md#what-worked
[rmg-wrong]: ../cases/2025-08-09-robert-marshall-gatsby-to-nextjs.md#what-went-wrong
[shp-checked]: ../cases/2026-09-10-shopify-react-native-to-native.md#how-it-was-checked
[shp-migrated]: ../cases/2026-09-10-shopify-react-native-to-native.md#what-was-migrated
[shp-wrong]: ../cases/2026-09-10-shopify-react-native-to-native.md#what-went-wrong
[slk-context]: ../cases/2024-05-22-slack-enzyme-to-rtl.md#context
[slk-wrong]: ../cases/2024-05-22-slack-enzyme-to-rtl.md#what-went-wrong
[spa-worked]: ../cases/2026-04-13-lutz-leonhardt-spartacus-signal-forms.md#what-worked
[spa-wrong]: ../cases/2026-04-13-lutz-leonhardt-spartacus-signal-forms.md#what-went-wrong
[spo-numbers]: ../cases/2025-11-06-spotify-honk.md#numbers
[spo-wrong]: ../cases/2025-11-06-spotify-honk.md#what-went-wrong
[stn-who]: ../cases/2025-12-16-servicetitan-metrics-dbt.md#who-did-what
[stn-worked]: ../cases/2025-12-16-servicetitan-metrics-dbt.md#what-worked
[stn-wrong]: ../cases/2025-12-16-servicetitan-metrics-dbt.md#what-went-wrong
[tmp-worked]: ../cases/2026-09-02-temporal-billing-store-clickhouse.md#what-worked
[tsr-migrated]: ../cases/2026-10-07-ping-tsgo-to-rust.md#what-was-migrated
[tsr-wrong]: ../cases/2026-10-07-ping-tsgo-to-rust.md#what-went-wrong
[ubr-worked]: ../cases/2026-04-07-uber-junit4-to-junit5.md#what-worked
[ubr-wrong]: ../cases/2026-04-07-uber-junit4-to-junit5.md#what-went-wrong
[vjx-migrated]: ../cases/2026-01-25-vjeux-pokemon-showdown-rust.md#what-was-migrated
[vjx-worked]: ../cases/2026-01-25-vjeux-pokemon-showdown-rust.md#what-worked
[vjx-wrong]: ../cases/2026-01-25-vjeux-pokemon-showdown-rust.md#what-went-wrong
[zal-wrong]: ../cases/2025-02-20-zalando-ui-component-libraries.md#what-went-wrong
[k-coding-agents-weak-on-novel-code]: https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/2025-10-17-coding-agents-weak-on-novel-code.md
