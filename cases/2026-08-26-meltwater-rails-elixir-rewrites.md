---
title: Meltwater rebuilds a Rails tool in React and ports an Elixir service to Java
date: 2026-08-26
company: Meltwater
summary: One team rebuilt a Rails tool as a React frontend over two domain APIs in 3 months plus 3 of testing, and ported a small Elixir service to Java in a week.
source_url: https://underthehood.meltwater.com/blog/2026/08/26/how-ai-assisted-our-legacy-cleanup/
also: []
source_type: engineering-post
author_relation: user-of-tool
evidence: assertion-only
kind: mixed
from: Ruby on Rails app on its own database; Elixir/Erlang service plus a Node.js front end
to: frontend-only React app calling two domain APIs; Java service on Kubernetes
from_languages: [Ruby, Elixir, Erlang]
size: Rails tool unstated; Elixir service under 2,000 lines
duration: about 3 months core rebuild plus 3 months testing; 1 week for the Java port
people: 1 to 2 engineers for the Rails tool; unstated for the Java port
cost: unstated
ai_share: unstated
tools: [unnamed coding assistant, React framework, JUnit, Kubernetes ingress, Dependabot]
models: [Claude Sonnet 4.6]
period: 2024..2026-08
outcome: completed
status: current
superseded_by:
---

# Meltwater rebuilds a Rails tool in React and ports an Elixir service to Java

One Meltwater backend team leaned on AI coding help to retire two legacy services. A
decade-old internal Rails tool, whose database had to be kept in sync with two databases of other
domains, was rebuilt page by page from screenshots as a frontend-only React app that calls those
domains' APIs: about 3 months of core work by 1 to 2 engineers, then 3 more months of testing and
bug fixing. A small Elixir email-preference service that no one left on the team knew how to maintain was
ported to Java in a week through six phases, the assistant first reading an existing Java service
for the team's conventions, and went live by an ingress switch the assistant proposed
([source](https://underthehood.meltwater.com/blog/2026/08/26/how-ai-assisted-our-legacy-cleanup/)).

## Source

A post on Meltwater's engineering blog by Alinur Goksel, dated 2026-08-26. Meltwater does not
sell the AI tools it used. The post states its results without data, logs or code; its figures
are four diagrams (two architectures, the page workflow, the cutover) with no numbers. It names
one model, for the Rails rebuild only, and no AI coding tool by product name. This is one case for both
moves because the post treats them as one cleanup by one team, with one shared lessons section;
each move alone has too little detail to stand as a case
([source](https://underthehood.meltwater.com/blog/2026/08/26/how-ai-assisted-our-legacy-cleanup/#what-we-learned)).

## What was migrated

- **Rails tool:** an internal data-management app on Ruby on Rails over one relational database.
  As domain ownership shifted, two more databases appeared, each run by another domain, fed from the
  original by sync pipelines the team maintained. The team estimated that about 30% of its time on
  the service went to sync problems. The goal was a frontend-only app talking straight to the two
  domains' APIs, so the original database and its pipelines could go
  ([problem](https://underthehood.meltwater.com/blog/2026/08/26/how-ai-assisted-our-legacy-cleanup/#the-problem)).
  The target was a React framework already approved inside the company; the post does not name it
  or say whether the new code is JavaScript or TypeScript.
- **Email-preference service:** a public form, reached from an email link, that records a reader's choice and emits an event. It
  was coded in Elixir and Erlang plus a Node.js front end; its errors were unclear and its crashes
  hard to explain or reproduce; it had 80 dependency alerts from Dependabot, many needing breaking
  upgrades; and the team had lost its Elixir skills. Moving it to Java was meant to put it on the
  team's shared build tooling and update cycle
  ([problem](https://underthehood.meltwater.com/blog/2026/08/26/how-ai-assisted-our-legacy-cleanup/#the-problem-1)).
  The assistant's first read found it small (under 2,000 lines in a few dozen modules) and
  stateless, with no database
  ([port](https://underthehood.meltwater.com/blog/2026/08/26/how-ai-assisted-our-legacy-cleanup/#the-rewrite-1)).

## Who did what

- **AI:** for the Rails rebuild, Claude Sonnet 4.6 was given a screenshot of each existing page and
  asked to rebuild that page in React; it also explained legacy code the team did not know, wrote
  repetitive scaffolding and carried refactors across components
  ([rewrite](https://underthehood.meltwater.com/blog/2026/08/26/how-ai-assisted-our-legacy-cleanup/#the-rewrite)).
  For the Java port, an unnamed coding assistant judged feasibility from the old code, drew the
  conventions, layout and build setup out of an existing Java service, and proposed the ingress
  cutover ([port](https://underthehood.meltwater.com/blog/2026/08/26/how-ai-assisted-our-legacy-cleanup/#the-rewrite-1)).
  The post does not say whether that assistant used the same model, nor who wrote the Java code in
  the six phases. Basis for `ai_share: unstated`: the post gives no share of code written by AI
  and calls the model a pair programmer under step-by-step instructions.
- **Rule-based tools:** none named for the conversion. Dependabot raised the alerts that
  motivated the Java port; the existing tests were ported to JUnit; Kubernetes ingress rules
  routed traffic at cutover.
- **People:** a team mostly of backend engineers who had done little frontend work. They set the
  constraints (same look, no redesign, approved stack, one model for everyone), reviewed and
  refactored each generated page, wired real data sources, picked the downstream services to call,
  sorted out which data in the old databases relied on which, ran smoke tests on real production
  cases and checked parity by hand
  ([rewrite](https://underthehood.meltwater.com/blog/2026/08/26/how-ai-assisted-our-legacy-cleanup/#the-rewrite)).
  The post says every architectural decision and all testing stayed with them, and code review
  ran as for any other change
  ([lessons](https://underthehood.meltwater.com/blog/2026/08/26/how-ai-assisted-our-legacy-cleanup/#what-we-learned)).

## How it was checked

- **Rails tool:** each rebuilt page was compared by hand against the original page, against a
  rule of strict visual parity; engineers ran smoke tests on real production cases; then came 3
  months of heavy testing and bug fixing after the core rebuild. The post does not describe
  automated tests, data comparison between old and new, or a staged rollout
  ([rewrite](https://underthehood.meltwater.com/blog/2026/08/26/how-ai-assisted-our-legacy-cleanup/#the-rewrite),
  [result](https://underthehood.meltwater.com/blog/2026/08/26/how-ai-assisted-our-legacy-cleanup/#the-result)).
- **Java port:** the first three phases each ended in a stated working state (it starts and
  publishes events; all endpoints answer; the pages look the same); the old tests were ported to
  JUnit in phase 5 and coverage was checked. Before cutover, the new service ran next to the old
  one under an extra hostname for validation; then the old route was dropped and the same hostname
  pointed at the Java service. The post does not say what the validation covered or whether the old
  service was kept for rollback
  ([port](https://underthehood.meltwater.com/blog/2026/08/26/how-ai-assisted-our-legacy-cleanup/#the-rewrite-1),
  [result](https://underthehood.meltwater.com/blog/2026/08/26/how-ai-assisted-our-legacy-cleanup/#the-result-1)).

## Numbers

| Number | What it counts | Basis | Source |
| --- | --- | --- | --- |
| about 30% | share of the team's engineering time on the Rails tool that went to sync issues | self-estimate | [post](https://underthehood.meltwater.com/blog/2026/08/26/how-ai-assisted-our-legacy-cleanup/#the-problem) |
| 3 databases | the original database plus two owned by other domains, kept in sync | reported | [post](https://underthehood.meltwater.com/blog/2026/08/26/how-ai-assisted-our-legacy-cleanup/#the-problem) |
| about 3 months | core rebuild of the Rails tool | reported | [post](https://underthehood.meltwater.com/blog/2026/08/26/how-ai-assisted-our-legacy-cleanup/#the-result) |
| 1 to 2 engineers | people on the Rails rebuild, alongside their roadmap work | reported | [post](https://underthehood.meltwater.com/blog/2026/08/26/how-ai-assisted-our-legacy-cleanup/#the-result) |
| another 3 months | heavy testing and bug fixing after the core rebuild | reported | [post](https://underthehood.meltwater.com/blog/2026/08/26/how-ai-assisted-our-legacy-cleanup/#the-result) |
| 6 engineers | dedicated team that built the original tool over many years | reported | [post](https://underthehood.meltwater.com/blog/2026/08/26/how-ai-assisted-our-legacy-cleanup/#the-result) |
| 80 dependency alerts | Dependabot alerts open on the Elixir service | reported | [post](https://underthehood.meltwater.com/blog/2026/08/26/how-ai-assisted-our-legacy-cleanup/#the-problem-1) |
| under 2,000 lines | size of the Elixir service, in a few dozen modules | reported | [post](https://underthehood.meltwater.com/blog/2026/08/26/how-ai-assisted-our-legacy-cleanup/#the-rewrite-1) |
| 6 phases | build plan of the Java port, from skeleton to CI/CD | reported | [post](https://underthehood.meltwater.com/blog/2026/08/26/how-ai-assisted-our-legacy-cleanup/#the-rewrite-1) |
| 1 week | the Java port from start to finish | reported | [post](https://underthehood.meltwater.com/blog/2026/08/26/how-ai-assisted-our-legacy-cleanup/#the-result-1) |

## What worked

- A spike in late 2024, giving the model screenshots of existing pages to copy, was enough
  for a backend team to commit to the full rebuild by mid-2025
  ([rewrite](https://underthehood.meltwater.com/blog/2026/08/26/how-ai-assisted-our-legacy-cleanup/#the-rewrite)).
- One model for every engineer, a constraint set up front: the authors give as its reason that
  mixed models make style and patterns drift between engineers, and they chose Claude Sonnet 4.6 for keeping to scope and making targeted edits
  ([rewrite](https://underthehood.meltwater.com/blog/2026/08/26/how-ai-assisted-our-legacy-cleanup/#the-rewrite)).
- Treating the model as a junior colleague: small, explicit instructions, each result reviewed
  like a colleague's change, once loose first attempts had given untidy code
  ([rewrite](https://underthehood.meltwater.com/blog/2026/08/26/how-ai-assisted-our-legacy-cleanup/#the-rewrite)).
- Having the assistant read a well-built Java service first, so the port matched how the team
  already writes Java rather than Java in general
  ([port](https://underthehood.meltwater.com/blog/2026/08/26/how-ai-assisted-our-legacy-cleanup/#the-rewrite-1)).
- Phases whose first steps each end in a working, checkable state, with the tests ported in
  phase 5, after the code
  ([port](https://underthehood.meltwater.com/blog/2026/08/26/how-ai-assisted-our-legacy-cleanup/#the-rewrite-1)).
- The ingress cutover: the authors report no broken links, no client change and no maintenance
  window ([result](https://underthehood.meltwater.com/blog/2026/08/26/how-ai-assisted-our-legacy-cleanup/#the-result-1)).
- Both moves fit inside the team's existing capacity, and the authors advise teams to weigh again
  the rewrites they had set aside as too costly to fix
  ([lessons](https://underthehood.meltwater.com/blog/2026/08/26/how-ai-assisted-our-legacy-cleanup/#what-we-learned));
  the Rails rebuild took no one off the roadmap
  ([result](https://underthehood.meltwater.com/blog/2026/08/26/how-ai-assisted-our-legacy-cleanup/#the-result)).

## What went wrong

- Loose prompts in the first trials gave untidy code, which is why the team moved to
  small, explicit instructions
  ([rewrite](https://underthehood.meltwater.com/blog/2026/08/26/how-ai-assisted-our-legacy-cleanup/#the-rewrite)).
- The Rails rebuild needed as long again after the core work: 3 more months of heavy
  testing and fixing. The post does not say what the bugs were or how many came from generated
  code ([result](https://underthehood.meltwater.com/blog/2026/08/26/how-ai-assisted-our-legacy-cleanup/#the-result)).
- The authors warn that their comparison with the original build (6 engineers over many years) is
  not like for like, since a rewrite starts from a known system
  ([result](https://underthehood.meltwater.com/blog/2026/08/26/how-ai-assisted-our-legacy-cleanup/#the-result)).
- The post says people set the migration strategy and the model made no architectural
  decision, yet it credits the cutover strategy to the coding assistant
  ([lessons](https://underthehood.meltwater.com/blog/2026/08/26/how-ai-assisted-our-legacy-cleanup/#what-we-learned),
  [result](https://underthehood.meltwater.com/blog/2026/08/26/how-ai-assisted-our-legacy-cleanup/#the-result-1)).
- **Not reported:** the bugs found in the 3 months of testing, their causes and count; whether
  any reached users; whether the original database and its sync jobs were in fact retired (the
  post states it as the goal); how the Rails tool was put live; what the Java port's validation
  covered and its test coverage figure; the model and tool behind the Java port; who wrote the Java
  code; any cost; review effort; the share of code AI wrote. The post dates the start (late 2024,
  mid-2025) but not when the team adopted Claude Sonnet 4.6
  ([result](https://underthehood.meltwater.com/blog/2026/08/26/how-ai-assisted-our-legacy-cleanup/#the-result),
  [rewrite](https://underthehood.meltwater.com/blog/2026/08/26/how-ai-assisted-our-legacy-cleanup/#the-rewrite)).

## Practices to copy

- [stated] Before committing to a rewrite, run a spike on the part the team knows least, here screenshots of old pages copied into the new stack. ([The Rewrite](https://underthehood.meltwater.com/blog/2026/08/26/how-ai-assisted-our-legacy-cleanup/#the-rewrite))
- [stated] Fix strict parity with the old look as a rule up front, so the rewrite is a drop-in replacement and not a redesign. ([The Rewrite](https://underthehood.meltwater.com/blog/2026/08/26/how-ai-assisted-our-legacy-cleanup/#the-rewrite))
- [stated] Have every engineer on a rewrite use the same model, so the code does not differ in style from person to person. ([The Rewrite](https://underthehood.meltwater.com/blog/2026/08/26/how-ai-assisted-our-legacy-cleanup/#the-rewrite))
- [stated] Steer the model with small, explicit instructions, review each result like a colleague's change, and correct it often. ([The Rewrite](https://underthehood.meltwater.com/blog/2026/08/26/how-ai-assisted-our-legacy-cleanup/#the-rewrite))
- [stated] Keep data dependencies, the choice of downstream services and production smoke tests with engineers. ([The Rewrite](https://underthehood.meltwater.com/blog/2026/08/26/how-ai-assisted-our-legacy-cleanup/#the-rewrite))
- [stated] Point the assistant at an existing service in the target language and have it extract the team's conventions before it ports anything. ([Service 2, The Rewrite](https://underthehood.meltwater.com/blog/2026/08/26/how-ai-assisted-our-legacy-cleanup/#the-rewrite-1))
- [stated] Plan the port in phases that end in a state you can run and check. ([Service 2, The Rewrite](https://underthehood.meltwater.com/blog/2026/08/26/how-ai-assisted-our-legacy-cleanup/#the-rewrite-1))
- [stated] Cut over by running the new service beside the old under an extra hostname, validating it there, then dropping the old route so the same hostname reaches the new one. ([Service 2, The Result](https://underthehood.meltwater.com/blog/2026/08/26/how-ai-assisted-our-legacy-cleanup/#the-result-1))
- [ours] Budget testing and bug fixing as a phase as long as the core rebuild, and count the bugs it finds by cause. ([Service 1 result](https://underthehood.meltwater.com/blog/2026/08/26/how-ai-assisted-our-legacy-cleanup/#the-result))
- [ours] For a screenshot-driven rebuild, back hand-checked visual parity with a check on the data each page reads and writes. ([The Rewrite](https://underthehood.meltwater.com/blog/2026/08/26/how-ai-assisted-our-legacy-cleanup/#the-rewrite))

## In their words

> "The model never made a single architectural decision on our behalf."
> — Alinur Goksel, author, Meltwater, [2026-08-26](https://underthehood.meltwater.com/blog/2026/08/26/how-ai-assisted-our-legacy-cleanup/#what-we-learned)

## Context

- Model era: a spike in late 2024, a full rebuild from mid-2025, Claude Sonnet 4.6 named as the
  one model, and a post in August 2026 that says the work ran over the past year
  ([source](https://underthehood.meltwater.com/blog/2026/08/26/how-ai-assisted-our-legacy-cleanup/#the-rewrite)).
  The post does not say when the team settled on that model, so it may not be the one used from
  the start of the rebuild; check its release date before reading the era from it. The model is
  named for the Rails rebuild only: a lesson resting on the Java port (ROL-12) has no model from
  this case.
- Related: another app port in gated checkpoints,
  [Shopify React Native to native](2026-09-10-shopify-react-native-to-native.md); ports checked
  against the old system by machine (golden files, tests run on both) rather than by eye,
  [Checkly Node.js to Go](2026-09-01-checkly-nodejs-to-go.md) and
  [Mindstone Go to TypeScript](2026-07-06-mindstone-go-to-typescript.md).
