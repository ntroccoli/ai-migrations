---
title: ServiceTitan moves a few hundred reporting metrics to dbt MetricFlow with coding agents
date: 2025-12-16
company: ServiceTitan
summary: Agents in Cursor moved metrics one at a time against a report simulator; early runs went sideways until it was hardened, and 15% needed an engineer.
source_url: https://www.infoq.com/presentations/refactoring-ai-agents/
also: [https://newyork.qcon.ai/presentation/newyork2025/moving-mountains-migrating-legacy-code-weeks-instead-years]
source_type: talk
author_relation: user-of-tool
evidence: assertion-only
kind: data
from: legacy reporting backend (metric code over production databases)
to: dbt MetricFlow and the dbt Semantic Layer
from_languages: [unstated]
size: a few hundred reporting metrics
duration: unstated
people: unstated
cost: unstated
ai_share: most
tools: [Cursor, SnowSQL, Snowflake, dbt MetricFlow, dbt Semantic Layer, report simulator used as validator]
models: [unstated]
period: 2025
outcome: completed
status: current
superseded_by:
---

# ServiceTitan moves a few hundred reporting metrics to dbt MetricFlow with coding agents

ServiceTitan moved a few hundred metrics of its customer reporting product from a legacy backend
to dbt MetricFlow, after an earlier move to a data lakehouse had struggled. The speaker found that
asking an agent to migrate everything at once works poorly. The team split the work into one task
per metric, wrote a goals file and a phased task list, gave agents CLI access to staging data, and
built a simulator that rebuilds the legacy reports from the new store as a pass/fail check. Agents
in Cursor looped on it. The first 10 to 30 metrics were redone many times while the checker was
hardened; then almost all the rest moved in about two weeks. The speaker estimates 15% needed an
engineer ([talk](https://www.infoq.com/presentations/refactoring-ai-agents/)).

## Source

A talk at QCon AI New York by David Stein, a principal AI engineer who leads agent evaluations at ServiceTitan, given on
2025-12-16 ([session page](https://newyork.qcon.ai/presentation/newyork2025/moving-mountains-migrating-legacy-code-weeks-instead-years));
InfoQ published the video and a transcript on 2026-06-12, and this case is read from that
transcript ([talk](https://www.infoq.com/presentations/refactoring-ai-agents/)). The speaker's
team did the work; ServiceTitan does not sell the tools used. The transcript carries no slides:
the code snippets and the results slide the speaker shows are not in it, and the talk states its
numbers without the data behind them. InfoQ's terms allow a summary with a link back, not a
repost.

## What was migrated

The metrics behind ServiceTitan's reporting product, where customers view and download
operational and financial figures about jobs, invoices, technicians and customers. Each metric had
its own piece of legacy code, some wired into production databases, with hidden dependencies on
schemas and on the shape of the data. The target was a metric store, dbt MetricFlow with the
dbt Semantic Layer. The talk does not name the legacy code's language
([talk](https://www.infoq.com/presentations/refactoring-ai-agents/)).

## Who did what

- **AI:** coding agents run in Cursor, models not named. For each metric an agent read the
  legacy code, queried staging data in Snowflake through the SnowSQL command line, wrote the new
  metric definition, ran the validator, retried on mismatches, and marked the metric done in the
  task file. Basis for `ai_share: most`, a count of metrics, not of code: the speaker's estimate
  that about 15% of the metrics were complex enough to need an engineer, which he puts as about
  85% of the toil automated ([talk](https://www.infoq.com/presentations/refactoring-ai-agents/)).
- **Rule-based tools:** a simulator that produces the same reports as the legacy reporting
  backend but computes them from the new metrics platform, compared with the legacy output for
  data and formatting, giving each attempt a pass or fail. SnowSQL for queries. No MCP servers.
- **People:** split the migration into per-metric tasks, wrote `migration_goals.txt` (definition
  of done, tools, how to check, scope) and a task list in phases, built the simulator (where most
  of the project's engineering logic sat, by the speaker's account), improved it several times
  during the run, added known-good test IDs, time ranges and example queries when agents stalled,
  stepped in on the most complex metrics, and watched the agents; the phases gave engineers
  stopping points to check progress.

## How it was checked

Each metric counted as migrated when the simulator's report from the new store matched the legacy
backend's report: the numbers across the data's range and the formatting. The goals file told
the agent how to run that check and to check only its own task. The phases of the task list gave
engineers points to stop and check that the run was on track. The speaker says the validator was
not trivial to build, since legacy systems tend to be hard to observe and have timing issues; the
talk does not say whether people reviewed the generated code before merging, or how the new
metrics were rolled out to customers
([talk](https://www.infoq.com/presentations/refactoring-ai-agents/)).

## Numbers

| Number | What it counts | Basis | Source |
| --- | --- | --- | --- |
| a few hundred metrics | reporting metrics moved to the new metric store | reported | [talk](https://www.infoq.com/presentations/refactoring-ai-agents/) |
| first 10 to 30 metrics | early tasks redone many times while the validator, context and tools were tuned | reported | [talk](https://www.infoq.com/presentations/refactoring-ai-agents/) |
| a couple of weeks | time in which agents then finished almost all remaining metrics | reported | [talk](https://www.infoq.com/presentations/refactoring-ai-agents/) |
| about 15% | share of metrics complex enough to need an engineer | self-estimate | [talk](https://www.infoq.com/presentations/refactoring-ai-agents/) |
| 85% | share of the toil automation covered, derived by the speaker from the 15% estimate | self-estimate | [talk](https://www.infoq.com/presentations/refactoring-ai-agents/) |
| hundreds of tickets, hundreds of engineer weeks, quarters to years | what such a migration costs done the old way, as the speaker describes it | self-estimate | [talk](https://www.infoq.com/presentations/refactoring-ai-agents/) |

## What worked

- One task per metric, all of the same shape, each closed by a pass/fail check, let agents work
  through the list with little input; the speaker calls it an assembly line, and warns that tasks
  can also be cut too small
  ([talk](https://www.infoq.com/presentations/refactoring-ai-agents/)).
- A self-correcting loop: the agent gathers context, writes the code, runs the validator, reads
  the mismatch and tries again. The speaker argues the model need not match an engineer, since a
  model that fails only stalls on a task
  ([talk](https://www.infoq.com/presentations/refactoring-ai-agents/)).
- Command-line access to real staging data, the way an engineer would look, mattered more than a
  formula: in the team's experience, an agent that cannot see the tables will not write the right
  code ([talk](https://www.infoq.com/presentations/refactoring-ai-agents/)).
- A plain prompt in Cursor (read the goals and task files, then implement one phase), with the
  complexity kept in the validator and the tools; the task file, updated per commit, showed
  progress ([talk](https://www.infoq.com/presentations/refactoring-ai-agents/)).
- Writing team knowledge into the goals file (test IDs with good data, time ranges where data is
  dense, example queries) raised agents' success rate
  ([talk](https://www.infoq.com/presentations/refactoring-ai-agents/)).
- Among the situations met along the way, the speaker names finding midway that the design could
  have been better, and counts the chance to start again and rerun the whole migration as a gain
  of automation, a claimed ability; the transcript does not say whether the team did so
  ([talk](https://www.infoq.com/presentations/refactoring-ai-agents/)).

## What went wrong

- An earlier attempt by part of the reporting team to move this legacy code into a data lakehouse
  ran into problems and struggled with its timelines; the talk says more than one refactor had
  been tried ([talk](https://www.infoq.com/presentations/refactoring-ai-agents/)).
- The speaker found that giving Cursor or Claude Code the whole codebase to move works poorly.
  Typical results of such a naive attempt, he says, even with the best models: the agent invents
  new metrics instead of moving old ones, or migrates five, describes its plan for the remainder
  and stops, and the five are wrong
  ([talk](https://www.infoq.com/presentations/refactoring-ai-agents/)).
- The first several runs went sideways fast for want of good validation, and the first 10 to 30
  metrics had to be redone many times
  ([talk](https://www.infoq.com/presentations/refactoring-ai-agents/)).
- The speaker warns that with a validator that is not exactly right, agents run task after task
  for days, produce output that looks plausible and is not, and burn compute
  ([talk](https://www.infoq.com/presentations/refactoring-ai-agents/)).
- He names agents believing they had succeeded on tasks they had failed as the first problem; the
  fix was a better validator, which was improved several times during the run
  ([talk](https://www.infoq.com/presentations/refactoring-ai-agents/)).
- Agents sometimes got stuck when they could not find test data covering a metric's edge cases, or
  example queries to check against; the team frequently went back to supply known-good IDs and
  time ranges ([talk](https://www.infoq.com/presentations/refactoring-ai-agents/)).
- About 15% of the metrics, by the speaker's estimate, were too complex for agents and needed an
  engineer ([talk](https://www.infoq.com/presentations/refactoring-ai-agents/)).
- The abstract says agents cannot yet do a move this size at the press of a button; in questions the
  speaker says the decomposition and the validator still have to be built by people
  ([session page](https://newyork.qcon.ai/presentation/newyork2025/moving-mountains-migrating-legacy-code-weeks-instead-years),
  [talk](https://www.infoq.com/presentations/refactoring-ai-agents/)).
- Agent isolation in tools like Cursor was still immature; the team relied on staging data only,
  no production keys, and watching the agents. The speaker says a sensitive application would need
  more rigour, and that building safety in is still an open area
  ([talk](https://www.infoq.com/presentations/refactoring-ai-agents/)).
- **Not reported:** the models used; team size; compute or token cost; the total duration (only
  the bulk phase, a couple of weeks, is given); whether the whole migration was ever rerun after
  a design change, and at what cost; whether metrics that passed before a validator change were
  checked again; whether people reviewed the generated code; how the new metrics reached
  customers and whether the legacy backend was retired; defects found after release; the figures
  on the results slide, which the transcript does not carry
  ([talk](https://www.infoq.com/presentations/refactoring-ai-agents/)).

## Practices to copy

- [stated] Split the migration into small tasks of one shape that can each be finished and checked alone, and show by experiment that an agent can finish one. ([Principle of Acceleration](https://www.infoq.com/presentations/refactoring-ai-agents/))
- [stated] Build a checker that rebuilds the old system's output from the new one and gives a plain pass or fail per task, data and formatting both. ([Principle of Acceleration](https://www.infoq.com/presentations/refactoring-ai-agents/))
- [stated] Give agents the command-line tools engineers use to inspect real staging data, not only a description of the logic to port. ([Principle of Acceleration](https://www.infoq.com/presentations/refactoring-ai-agents/))
- [stated] Write a goals file with the definition of done for one task and for the whole move, the tools, how to self-check, and a rule to do only its own task. ([The Code](https://www.infoq.com/presentations/refactoring-ai-agents/))
- [stated] Keep the task list in phases so engineers can stop and check, and have the agent mark each task done as it commits. ([The Code](https://www.infoq.com/presentations/refactoring-ai-agents/))
- [stated] Rerun the first tasks until the checker, context and tools are right, then release the rest of the list. ([The Code](https://www.infoq.com/presentations/refactoring-ai-agents/))
- [stated] When agents stall, write the team's tacit knowledge into their context: test IDs with good data, dense time ranges, example queries. ([Challenges Faced](https://www.infoq.com/presentations/refactoring-ai-agents/))
- [stated] Give agents staging data and no production credentials, and watch them while they run. ([Questions and Answers](https://www.infoq.com/presentations/refactoring-ai-agents/))
- [ours] When the checker changes mid-run, recheck the tasks it already passed; the talk does not say whether that was done. ([A Self-Healing Loop](https://www.infoq.com/presentations/refactoring-ai-agents/))
- [ours] Treat an agent's own report of success as unproven until the external checker passes it. ([Challenges Faced](https://www.infoq.com/presentations/refactoring-ai-agents/))

## In their words

> "You will have something that looks plausible, but is basically slop."
> — David Stein, Principal AI Engineer, ServiceTitan, [2025-12-16](https://www.infoq.com/presentations/refactoring-ai-agents/)

## Context

- Model era: the session abstract dates the shift to early-to-mid 2025, when coding models
  became able to read the legacy code; answering questions, the speaker names Claude 4 Opus and 4.5 Opus as
  examples of models good enough for this today, not as the models used
  ([session page](https://newyork.qcon.ai/presentation/newyork2025/moving-mountains-migrating-legacy-code-weeks-instead-years),
  [talk](https://www.infoq.com/presentations/refactoring-ai-agents/)).
- Outcome: `completed` follows the talk's past tense (the metrics "we moved"); the abstract,
  written before the talk, still calls the work in progress, the talk says it covered a large
  share of the reporting metrics, not every one, and almost all, not all, of the remaining metrics
  were finished by agents
  ([talk](https://www.infoq.com/presentations/refactoring-ai-agents/)).
- The old system served as the oracle: the legacy reports were the reference each new metric had
  to match.
- Related: a data store move with a shadow comparison against the old store,
  [Temporal billing store to ClickHouse](2026-09-02-temporal-billing-store-clickhouse.md); a
  per-file pipeline of checks and retries, [Airbnb Enzyme to RTL](2025-04-01-airbnb-enzyme-to-rtl.md);
  fleet migrations gated by verifiers, [Spotify Honk](2025-11-06-spotify-honk.md).
