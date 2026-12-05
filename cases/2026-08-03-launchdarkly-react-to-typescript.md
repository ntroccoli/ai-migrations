---
title: LaunchDarkly rewrites its flag-targeting UI from legacy React into TypeScript with Claude Code
date: 2026-08-03
company: LaunchDarkly
summary: Two engineers with Claude Code missed a 6-week box on a 66K-line UI rewrite, dropped parallel autonomy for phase-by-phase work and shipped it internally.
source_url: https://launchdarkly.com/blog/building-a-software-factory-on-our-scariest-code/
also: []
source_type: engineering-post
author_relation: seller-of-tool
evidence: assertion-only
kind: mixed
from: React with legacy Redux and Immutable.JS patterns (language not stated)
to: TypeScript and CSS (framework not stated)
from_languages: [unstated]
size: about 66,000 lines in more than 400 files before, about 39,000 lines in more than 380 files after
duration: over the 6-week box; total unstated
people: 2 senior engineers
cost: about $7K of a $10K inference budget
ai_share: unstated
tools: [Claude Code, Meticulous, LaunchDarkly feature flags, agentic code review (unnamed)]
models: [unstated]
period: unstated
outcome: ongoing
status: current
superseded_by:
---

# LaunchDarkly rewrites its flag-targeting UI from legacy React into TypeScript with Claude Code

LaunchDarkly rewrote the screen where customers set flag targeting, about 66,000 lines of
decade-old React with Redux and Immutable.JS patterns, aiming at full functional and visual
parity. After about a year of preparing the codebase for agents, two senior engineers got Claude
Code, a $10K inference budget and a six-week box, and planned one autonomous system to write the
rest. It missed the box: by week six about 36,000 lines existed and the work was far from done.
Agents kept missing behaviour until asked again and again. The team switched to one phase at a
time with a person steering; the plan grew from 22 to 34 phases as the team found work it had
skipped. About 39,000 lines (TypeScript plus CSS) now run for all
staff, customers next, for roughly $7K
([source](https://launchdarkly.com/blog/building-a-software-factory-on-our-scariest-code/)).

## Source

A post on LaunchDarkly's blog, part of a series on its "software factory" idea, under the byline
of Alexis Georges (the author page calls Alexis Georges a front-end engineer); the page's publishing data
gives 2026-08-03 and a later edit on 2026-11-17, and we read it on 2026-11-28. It is written in the
first person by someone who set the budget, but it does not say whether the author was one of the
two engineers, nor name them. A closing line says the CEO, Edith Harbaugh, and Zach Davis, a former
principal engineer, presented the project at a 2026 summit; that talk is behind a login and not
used here. The agent that wrote the code, Claude Code, is not LaunchDarkly's. But LaunchDarkly
sells the feature-flag and release-control platform the rewrite ran behind, and the post promotes
it as the control layer of an AI "software factory": it says this layer is what the company
builds, links its own software-factory and agent-integration pages (the Claude Code link goes to
the latter), and ends with a link to one of its products. Under our rule that makes the author a
seller of a platform the case used, so the case weighs less. It gives counts with no data behind
them and no figures ([source](https://launchdarkly.com/blog/building-a-software-factory-on-our-scariest-code/)).

## What was migrated

The frontend behind flag targeting, where customers choose who sees which variation and when; the
post calls it the company's oldest, most complex and most business-critical frontend, used daily
by 5,000 customers. Before the work it held about 66,000 React lines spread over 400-plus
files, with Redux and Immutable.JS habits layered on by many hands across more than ten years.
Changes there took weeks, and one team gave up on changing a rollout menu. The goal was a rewrite
with identical behaviour and look, with no new features. The post does not say whether the old
code was JavaScript or which framework the new TypeScript uses
([source](https://launchdarkly.com/blog/building-a-software-factory-on-our-scariest-code/)).

## Who did what

- **AI:** Claude Code agents (model not named) read the old implementation to list every behaviour
  of the targeting view, by week six had about 36,000 lines, most of them generated within two weeks,
  then generated the new code phase by phase; an agent reviewed code behind each flag. Basis for `ai_share: unstated`: the post says the code was generated and that people
  steered and reviewed, but it gives no share of the code agents wrote and does not say whether
  people wrote any by hand
  ([source](https://launchdarkly.com/blog/building-a-software-factory-on-our-scariest-code/)).
- **Rule-based tools:** fast builds, linting and type checks as feedback loops and guardrails;
  Meticulous, an outside product that compares screens for visual changes; LaunchDarkly's own feature flags
  to merge generated code while deciding separately who saw it.
- **People:** the team (the post does not say who) spent about a year making the codebase ready
  for agents (context files, faster feedback, guardrails, early agent review, visual tests). The
  two senior engineers kept asking agents to recheck their behaviour lists, split the work into
  phases, steered each phase, reviewed the code, and rolled the result out to staff first; the
  author set the scope and the budget.

## How it was checked

Parity with the old screen was the contract: an agent reviewing the code under each flag, and
internal use by all staff before any customer saw it. Meticulous visual regression tests had been
set up during the groundwork; the post does not say how they were used on the rewrite. The behaviour list
came from the old code, rechecked by asking the agents repeatedly whether they had missed
anything. The post's own sign of success is that the author could no longer tell the old and new
versions apart. It gives no test counts, coverage, defect figures or how many review rounds ran
([source](https://launchdarkly.com/blog/building-a-software-factory-on-our-scariest-code/)).

## Numbers

| Number | What it counts | Basis | Source |
| --- | --- | --- | --- |
| roughly 66,000 lines | React code in the targeting UI before the rewrite | reported | [post](https://launchdarkly.com/blog/building-a-software-factory-on-our-scariest-code/) |
| more than 400 files | files holding that code | reported | [post](https://launchdarkly.com/blog/building-a-software-factory-on-our-scariest-code/) |
| about 1 year | groundwork before the rewrite | reported | [post](https://launchdarkly.com/blog/building-a-software-factory-on-our-scariest-code/) |
| 2 senior engineers | team on the rewrite | reported | [post](https://launchdarkly.com/blog/building-a-software-factory-on-our-scariest-code/) |
| 6 weeks | planned time box | reported | [post](https://launchdarkly.com/blog/building-a-software-factory-on-our-scariest-code/) |
| $10K | inference budget, set by the author | reported | [post](https://launchdarkly.com/blog/building-a-software-factory-on-our-scariest-code/) |
| 100% | parity sought, in behaviour and look | reported | [post](https://launchdarkly.com/blog/building-a-software-factory-on-our-scariest-code/) |
| 4 weeks | time the author expected to need | self-estimate | [post](https://launchdarkly.com/blog/building-a-software-factory-on-our-scariest-code/) |
| about 36,000 lines | code written once week six ended | reported | [post](https://launchdarkly.com/blog/building-a-software-factory-on-our-scariest-code/) |
| under 2 weeks | time in which most of those lines were generated | reported | [post](https://launchdarkly.com/blog/building-a-software-factory-on-our-scariest-code/) |
| 22 phases | phases defined in the plan | reported | [post](https://launchdarkly.com/blog/building-a-software-factory-on-our-scariest-code/) |
| 34 phases | phases in the end, after the team found what it had skipped | reported | [post](https://launchdarkly.com/blog/building-a-software-factory-on-our-scariest-code/) |
| about 39,000 lines | TypeScript and CSS in the new frontend | reported | [post](https://launchdarkly.com/blog/building-a-software-factory-on-our-scariest-code/) |
| more than 380 files | files holding the new code | reported | [post](https://launchdarkly.com/blog/building-a-software-factory-on-our-scariest-code/) |
| roughly $7K | inference spent of the $10K budget | reported | [post](https://launchdarkly.com/blog/building-a-software-factory-on-our-scariest-code/) |
| 5,000 customers | customers who use the screen daily | reported | [post](https://launchdarkly.com/blog/building-a-software-factory-on-our-scariest-code/) |

## What worked

- A year of groundwork came first: context for agents, faster builds, lint and type checks,
  guardrails, early agent review and visual regression tests. The author says what makes a person
  effective makes an agent effective too, and that agents helped build it
  ([source](https://launchdarkly.com/blog/building-a-software-factory-on-our-scariest-code/)).
- The old code served as ground truth: agents were told to extract all behaviour of the view, then
  asked again and again whether they had found everything, until the team felt it had the real
  behaviour; even so, skipped work turned up later
  ([source](https://launchdarkly.com/blog/building-a-software-factory-on-our-scariest-code/)).
- Working one phase at a time with a person in the loop, each phase a whole feature of thousands
  of lines, made the same agents that had stalled start delivering
  ([source](https://launchdarkly.com/blog/building-a-software-factory-on-our-scariest-code/)).
- Feature flags let the team merge generated code freely and still choose who saw it; staff used
  the new frontend before any customer did
  ([source](https://launchdarkly.com/blog/building-a-software-factory-on-our-scariest-code/)).
- Tight constraints (no new features, a fixed box, a spend ceiling) are presented as part of the
  method, though the box itself was overrun; spending came in under the ceiling
  ([source](https://launchdarkly.com/blog/building-a-software-factory-on-our-scariest-code/)).

## What went wrong

- The plan failed: one week of planning, then an autonomous system building the rest, expected to
  finish in four weeks. It was not done after four weeks, nor after six; at week six about 36,000 lines
  existed and the end was not near
  ([source](https://launchdarkly.com/blog/building-a-software-factory-on-our-scariest-code/)).
- Agents missed behaviour: each pass over the old code claimed to be complete, and a second
  question turned up more
  ([source](https://launchdarkly.com/blog/building-a-software-factory-on-our-scariest-code/)).
- Scope grew: the plan went from 22 to 34 phases once the team found everything it had skipped;
  the post does not say what was skipped or by whom
  ([source](https://launchdarkly.com/blog/building-a-software-factory-on-our-scariest-code/)).
- Running the 22 phases at once, side by side, through one large system was, in the author's
  words, the mistake. Chasing full autonomy led to what the author names the autonomy trap: time
  spent perfecting a machine of agents checking agents instead of the rewrite, which the author
  says cost the most time
  ([source](https://launchdarkly.com/blog/building-a-software-factory-on-our-scariest-code/)).
- The author has yet to see agents decide well enough on their own with any consistency, even with all the
  context and steering given up front, and adds that this may change
  ([source](https://launchdarkly.com/blog/building-a-software-factory-on-our-scariest-code/)).
- Review became the bottleneck: flags made merging easy, but wanting good code kept the team in
  review for much of the time
  ([source](https://launchdarkly.com/blog/building-a-software-factory-on-our-scariest-code/)).
- Specs, plans and other up-front documents written at the start are, looking back, mostly work
  the author would skip next time in favour of the old code
  ([source](https://launchdarkly.com/blog/building-a-software-factory-on-our-scariest-code/)).
- Not finished when the post appeared: small inconsistencies were still being fixed, and customer
  rollout had not started. The same post still speaks of the rewrite as finished and working
  ([source](https://launchdarkly.com/blog/building-a-software-factory-on-our-scariest-code/)).
- **Not reported:** the total time the rewrite took; who did the year of groundwork and what it
  cost; the model or models; how much code agents wrote versus people; how many review hours or
  rounds; test counts or coverage; how many inconsistencies were found in internal use, and of
  what kind; any regression seen in internal use; whether the parallel system's 36,000 lines were
  kept or rewritten in the phase work; what the $7K covered (the post calls it the final tally,
  which suggests the effort to date, but not whether the groundwork year's agent use is in it);
  what the post changed in its 2026-11-17 edit
  ([source](https://launchdarkly.com/blog/building-a-software-factory-on-our-scariest-code/)).

## Practices to copy

- [stated] Make the codebase ready for agents before the migration: fast builds, lint and type checks, context files, guardrails, visual tests. ([Getting the line ready](https://launchdarkly.com/blog/building-a-software-factory-on-our-scariest-code/))
- [stated] Treat the old code as the spec: have agents extract its behaviour, then ask them again whether they missed any, until the list stops growing. ([The plan vs. the reality](https://launchdarkly.com/blog/building-a-software-factory-on-our-scariest-code/))
- [stated] Work one phase at a time with a person steering, rather than running many phases side by side in one autonomous system. ([Remodeling room by room](https://launchdarkly.com/blog/building-a-software-factory-on-our-scariest-code/))
- [stated] Watch for time spent building the agent machinery itself instead of the migration; stop when the contraption becomes the project. ([The dark factory is a trap](https://launchdarkly.com/blog/building-a-software-factory-on-our-scariest-code/))
- [stated] Keep the rewrite to parity: no new features in the same project. ([The bet](https://launchdarkly.com/blog/building-a-software-factory-on-our-scariest-code/))
- [stated] Put generated code behind flags so merging and exposure are separate decisions, and let staff use it before customers. ([Control layer](https://launchdarkly.com/blog/building-a-software-factory-on-our-scariest-code/))
- [stated] Plan for review to become the slow step once code is cheap to write. ([What I’d tell you before you try this](https://launchdarkly.com/blog/building-a-software-factory-on-our-scariest-code/))
- [stated] Keep the friction of working beside the agent: where it slows or gets stuck is information that full automation throws away. ([The dark factory is a trap](https://launchdarkly.com/blog/building-a-software-factory-on-our-scariest-code/))
- [stated] Do the thinking about intent up front; agents amplify vague intent into vague results. ([What I’d tell you before you try this](https://launchdarkly.com/blog/building-a-software-factory-on-our-scariest-code/))
- [ours] Expect a behaviour list drawn by agents to be incomplete, and budget for phases added later, since this plan grew by more than half. ([Phases](https://launchdarkly.com/blog/building-a-software-factory-on-our-scariest-code/))
- [ours] Record total time and what the spend covered, not only the planned box, so the overrun can be measured. ([Phases](https://launchdarkly.com/blog/building-a-software-factory-on-our-scariest-code/))

## In their words

> "If I did it again, I’d trust the old code more."
> — Alexis Georges, front-end engineer (author page), LaunchDarkly, [2026-08-03](https://launchdarkly.com/blog/building-a-software-factory-on-our-scariest-code/)

## Context

- Model era: Claude Code with no model named; the post gives no dates for the work, which ended
  before 2026-08-03 and followed a year of groundwork, so it may reach back into 2025; the period
  is left unstated, and the lesson pages date it by publication
  ([source](https://launchdarkly.com/blog/building-a-software-factory-on-our-scariest-code/)).
- Related: Claude missed parts of an old system that only a person's audit found, and review
  became the slow step, in another seller's case,
  [GitLab rate limiting](2026-07-08-gitlab-rate-limiting.md); a one-person port with Claude Code
  that also needed constant steering, and whose first one-shot attempt failed,
  [Pokémon Showdown to Rust](2026-01-25-vjeux-pokemon-showdown-rust.md).
