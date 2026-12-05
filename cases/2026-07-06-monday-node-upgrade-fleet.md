---
title: monday.com moves 527 micro-frontend repos to a newer Node version with an AI agent fleet
date: 2026-07-06
company: monday.com
summary: Scripts bumped Node and lock files, LLM agents fixed what broke, a shared board ran the fleet; about 87% of repos needed no person, the rest went to people.
source_url: https://gitnation.com/contents/from-one-repo-to-hundreds-building-an-ai-agent-fleet-for-large-scale-code-migrations
also: []
source_type: talk
author_relation: user-of-tool
evidence: assertion-only
kind: library-upgrade
from: Node.js (versions not given)
to: a newer Node.js version (not named)
from_languages: [unstated]
size: 527 repos (micro frontends)
duration: about 3 months, building the fleet included (rough figure)
people: unstated
cost: unstated
ai_share: unstated
tools: [own agent skills (moving to the Anthropic SDK), monday.com board as control plane, upgrade scripts, CI]
models: [unstated]
period: unstated
outcome: ongoing
status: current
superseded_by:
---

# monday.com moves 527 micro-frontend repos to a newer Node version with an AI agent fleet

A monday.com tech lead describes how his platform team moved 527 micro-frontend repositories to a
newer Node version. Scripts did the predictable part (version files, lock files) at no model cost;
LLM agents fixed what broke, a cheap model first and a stronger one on failure, with bounded
retries. Each repo got a baseline of build, lint and tests before any change. Stateless agents
coordinated only through a monday.com board, which also let people override any step. Pull requests
were scored for risk and the low-risk ones auto-merged. About 87% of repos go through with no person
involved and about 13% go to people by design; the rollout was still under way at the talk. He
learned that a green CI run did not prove the upgrade correct; auto-merge caused some issues
([talk](https://gitnation.com/contents/from-one-repo-to-hundreds-building-an-ai-agent-fleet-for-large-scale-code-migrations)).

## Source

A talk at AI Coding Summit London, dated 2026-07-06 by the page's metadata, given by Konstantinos Leimonis, a tech lead at
monday.com in charge of the platform and frameworks its micro frontends are built on. The source is the talk
page's full transcript, machine-made and split into timed sections by GitNation (section titles and
short summaries are GitNation's); the slides and video are not archived, and the transcript just
mentions the board screenshot, the orchestrator code and the diagrams it showed. monday.com sells
the work-management boards the fleet used as its control plane; the speaker says any database or
spreadsheet would do, so it offers the board as one option among any, not as the way to do the work
(the line the seller rule in `docs/case-format.md` draws), and the AI tools are not monday.com's;
the case is filed as a tool user's.
A search found no monday.com post about this migration; its engineering blog refuses automated reading, so
it was not checked directly. The talk states its numbers without showing the data behind them.

## What was migrated

More than 500 micro-frontend apps, 527 repositories counted, each to be moved to a newer Node version.
The speaker tells, as a story of how a one-day bump grows, of five different Node versions in use,
a native add-on that built on a single laptop, a lock file nobody had touched since lockdown, and repos with no tests; its details may be illustrative. Each micro frontend lives in its own repo or
in a monorepo owned by its team
([talk](https://gitnation.com/contents/from-one-repo-to-hundreds-building-an-ai-agent-fleet-for-large-scale-code-migrations)).

## Who did what

- **AI:** LLM agents fixed whatever the upgrade broke in each repo, one repo and one job at a time.
  A cheap model sorted each fix and handled the easy ones, which the speaker expects to be most; a
  stronger model was tried, at most twice, when that failed. Models are not named. Basis for
  `ai_share: unstated`: the talk gives the share of repos that needed no person, not the share of
  the changed code the models wrote, and the scripts made the version and lock-file changes in
  every repo.
- **Rule-based tools:** scripts bumped the Node version and engine fields and rebuilt the lock
  files, at no model cost; on failure they stopped and called a person. A plain-rule score from one to
  five rated each pull request's risk with no model. An orchestrator loop over the board, run every
  few hours, started each stage on the rows that matched it; CI gates checked every change.
- **People:** built the fleet over a couple of months, starting from one reliable agent on one repo;
  took over the repos the fleet marked stuck and the high-risk ones (about 13% of repos); could
  override any step by editing a board cell or merging a pull request by hand. Each change had an
  owner in the team that owns the micro frontend
  ([talk](https://gitnation.com/contents/from-one-repo-to-hundreds-building-an-ai-agent-fleet-for-large-scale-code-migrations)).

## How it was checked

Before touching a repo the agent ran its build, lint and tests and recorded what already passed,
running tests several times to set flaky ones aside; it then fixed only failures the upgrade
caused. The stated rule for a repo without a build, CI or real coverage was to add tests first or
pass it to people; how often that happened is not said. After the
change, the same gates ran again before a pull request opened, CI had to pass twice in a row before
an auto-merge, and only low-risk pull requests merged without a person. A rollback mechanism
guarded production; the speaker also advises alerts and error tracking. The talk gives no count of defects found or rollbacks used
([talk](https://gitnation.com/contents/from-one-repo-to-hundreds-building-an-ai-agent-fleet-for-large-scale-code-migrations)).

## Numbers

| Number | What it counts | Basis | Source |
| --- | --- | --- | --- |
| 527 repos | repositories the upgrade had to reach | reported | [talk](https://gitnation.com/contents/from-one-repo-to-hundreds-building-an-ai-agent-fleet-for-large-scale-code-migrations) |
| 87% of repos | repos that went through every step with no person involved (called auto-merged in the Q&A) | reported | [talk](https://gitnation.com/contents/from-one-repo-to-hundreds-building-an-ai-agent-fleet-for-large-scale-code-migrations) |
| 13% of repos | repos left to people on purpose, where an auto-merge gone wrong would be costly | reported | [talk](https://gitnation.com/contents/from-one-repo-to-hundreds-building-an-ai-agent-fleet-for-large-scale-code-migrations) |
| five Node versions | Node versions live across the repos before the move (from the story the speaker tells, maybe illustrative) | reported | [talk](https://gitnation.com/contents/from-one-repo-to-hundreds-building-an-ai-agent-fleet-for-large-scale-code-migrations) |
| one to five | rule-based risk score given to each opened pull request | reported | [talk](https://gitnation.com/contents/from-one-repo-to-hundreds-building-an-ai-agent-fleet-for-large-scale-code-migrations) |
| twice | most escalations to the stronger model per failing fix | reported | [talk](https://gitnation.com/contents/from-one-repo-to-hundreds-building-an-ai-agent-fleet-for-large-scale-code-migrations) |
| twice | consecutive green CI runs required before an auto-merge | reported | [talk](https://gitnation.com/contents/from-one-repo-to-hundreds-building-an-ai-agent-fleet-for-large-scale-code-migrations) |
| a couple of months | time to build the fleet and get it running at scale | reported | [talk](https://gitnation.com/contents/from-one-repo-to-hundreds-building-an-ai-agent-fleet-for-large-scale-code-migrations) |
| about 6 months | the speaker's guess for the migration by hand | self-estimate | [talk](https://gitnation.com/contents/from-one-repo-to-hundreds-building-an-ai-agent-fleet-for-large-scale-code-migrations) |
| about 3 months | time taken with the fleet, building it included (given loosely in the Q&A) | self-estimate | [talk](https://gitnation.com/contents/from-one-repo-to-hundreds-building-an-ai-agent-fleet-for-large-scale-code-migrations) |

## What worked

- Splitting each repo's work into a scripted lane (version and lock files, no model cost) and a
  judgment lane for the model limited model spend to the fixes; leaving out unrelated edits such as
  repo-wide formatting or lint fixes kept the pull requests small and easy to review
  ([talk](https://gitnation.com/contents/from-one-repo-to-hundreds-building-an-ai-agent-fleet-for-large-scale-code-migrations)).
- Routing each fix to a cheap model first, and to a stronger one only when that failed, was meant to
  keep most of the work on the cheap model; the talk gives no split
  ([talk](https://gitnation.com/contents/from-one-repo-to-hundreds-building-an-ai-agent-fleet-for-large-scale-code-migrations)).
- A per-repo baseline taken before the change let the agent ignore failures that were there already
  ([talk](https://gitnation.com/contents/from-one-repo-to-hundreds-building-an-ai-agent-fleet-for-large-scale-code-migrations)).
- Making one agent reliable on one repo before going wide, then growing the fleet step by step
  rather than across all repos at once
  ([talk](https://gitnation.com/contents/from-one-repo-to-hundreds-building-an-ai-agent-fleet-for-large-scale-code-migrations)).
- No agent called another, and none kept state: one run took a single job from the board and left
  its outcome there. A board column was the only contract between stages, so a new stage joined by
  naming the rows it takes and the columns it writes, and an item's status showed the last step that
  ran on it
  ([talk](https://gitnation.com/contents/from-one-repo-to-hundreds-building-an-ai-agent-fleet-for-large-scale-code-migrations)).
- Bounding every retry loop and marking items stuck for a person, instead of retrying until green
  ([talk](https://gitnation.com/contents/from-one-repo-to-hundreds-building-an-ai-agent-fleet-for-large-scale-code-migrations)).
- Shipping by risk: low-risk pull requests auto-merged first, the risky tail last and by people
  ([talk](https://gitnation.com/contents/from-one-repo-to-hundreds-building-an-ai-agent-fleet-for-large-scale-code-migrations)).

## What went wrong

- Green CI was not proof of a correct upgrade: moving Node alters how code behaves at run time, and
  the tests may not look at that. The speaker puts this first in his list of early mistakes; his
  answers are a comparison against the baseline and more tests
  ([talk](https://gitnation.com/contents/from-one-repo-to-hundreds-building-an-ai-agent-fleet-for-large-scale-code-migrations)).
- Auto-merge caused some issues. Asked for the most memorable, the speaker names none; he says they
  did not affect end users to any great degree, and that what they taught was the
  green-CI lesson above, since the upgrade touches runtime execution. He does not say what broke or
  how many there were
  ([talk](https://gitnation.com/contents/from-one-repo-to-hundreds-building-an-ai-agent-fleet-for-large-scale-code-migrations)).
- Flaky tests could poison the baseline, and one that went green only on a retry may be a hidden
  regression; the speaker counts this among early mistakes, answered with repeated baseline runs and
  two green CI runs before merging
  ([talk](https://gitnation.com/contents/from-one-repo-to-hundreds-building-an-ai-agent-fleet-for-large-scale-code-migrations)).
- Repos with no tests gave the agents no signal and could not run unattended; the speaker calls them
  the ones that bite. He also says some teams invest little in end-to-end or Storybook tests
  ([talk](https://gitnation.com/contents/from-one-repo-to-hundreds-building-an-ai-agent-fleet-for-large-scale-code-migrations)).
- The scripted lane could fail too: the lock-file step needs the package registry and any native
  code to cooperate, and then a person had to step in
  ([talk](https://gitnation.com/contents/from-one-repo-to-hundreds-building-an-ai-agent-fleet-for-large-scale-code-migrations)).
- Left uncapped, a loop that retries until CI passes would mask genuine defects and waste spend,
  which is why retries were capped
  ([talk](https://gitnation.com/contents/from-one-repo-to-hundreds-building-an-ai-agent-fleet-for-large-scale-code-migrations)).
- The fleet could not take all the repos at once at first and was grown in steps. The team learned
  each change needs a named owner: otherwise teams may not know what is landing in their code, and
  a problem can reach production unnoticed
  ([talk](https://gitnation.com/contents/from-one-repo-to-hundreds-building-an-ai-agent-fleet-for-large-scale-code-migrations)).
- Tracing a stuck item went only as far as the board: its status shows the last step that ran, and a
  person unblocks it; no per-agent trace is described
  ([talk](https://gitnation.com/contents/from-one-repo-to-hundreds-building-an-ai-agent-fleet-for-large-scale-code-migrations)).
- The speaker calls this a small and highly predictable migration; the method is harder for feature
  work, where he says they are not there yet
  ([talk](https://gitnation.com/contents/from-one-repo-to-hundreds-building-an-ai-agent-fleet-for-large-scale-code-migrations)).
- The rollout was still under way at the talk, with most repos merged; the speaker also says the
  87% were auto-merged, so whether that share is merged or only planned to merge is unclear
  ([talk](https://gitnation.com/contents/from-one-repo-to-hundreds-building-an-ai-agent-fleet-for-large-scale-code-migrations)).
- **Not reported:** the models; the cost of model calls; team size; the target Node version; how
  many repos had no tests or got tests first; how many items went stuck or needed the stronger
  model; how many repos needed any agent fix after the scripted bump; the rules behind the risk
  score; how many auto-merged changes broke or were rolled back;
  time people spent on the 13%. The 6-month figure for a manual move is a guess given in the Q&A,
  and the 3 months is loose; the claim that the reused machine shrinks programs of months to
  weeks is not measured
  ([talk](https://gitnation.com/contents/from-one-repo-to-hundreds-building-an-ai-agent-fleet-for-large-scale-code-migrations)).

## Practices to copy

- [stated] Split each change into a scripted part that gives the same result every time and a part that needs judgment, and send only the latter to a model. ([Challenges in Node Version Migration, Balancing Automation with Human Judgment](https://gitnation.com/contents/from-one-repo-to-hundreds-building-an-ai-agent-fleet-for-large-scale-code-migrations))
- [stated] Keep unrelated edits (formatting, lint fixes) out of the upgrade so each pull request stays small enough to review. ([Judgment](https://gitnation.com/contents/from-one-repo-to-hundreds-building-an-ai-agent-fleet-for-large-scale-code-migrations))
- [stated] Try a cheap model first and escalate to a stronger one only on failure, a bounded number of times, then hand the item to a person. ([Safe PR Launch and Autonomous Loop Boundaries](https://gitnation.com/contents/from-one-repo-to-hundreds-building-an-ai-agent-fleet-for-large-scale-code-migrations))
- [stated] Record what builds and passes before the change, running tests several times to set flaky ones aside, and fix only what the change broke. ([LLMs' Role in Migration Judgment](https://gitnation.com/contents/from-one-repo-to-hundreds-building-an-ai-agent-fleet-for-large-scale-code-migrations))
- [stated] Check that a repo builds, has CI and real coverage before letting agents run it alone; otherwise add tests first or give it to a person. ([LLMs' Role in Migration Judgment](https://gitnation.com/contents/from-one-repo-to-hundreds-building-an-ai-agent-fleet-for-large-scale-code-migrations))
- [stated] Make one agent reliable on one repo before running a fleet. ([Challenges in Node Version Migration](https://gitnation.com/contents/from-one-repo-to-hundreds-building-an-ai-agent-fleet-for-large-scale-code-migrations))
- [stated] Let stateless agents coordinate only through a shared board where each stage declares the rows it reads and the columns it writes. ([Orchestration](https://gitnation.com/contents/from-one-repo-to-hundreds-building-an-ai-agent-fleet-for-large-scale-code-migrations))
- [stated] Let people override the fleet by editing the board, and run an agent that syncs the board with the actual state of each pull request. ([Safe PR Launch and Autonomous Loop Boundaries, CI Workflow and Risk Assessment](https://gitnation.com/contents/from-one-repo-to-hundreds-building-an-ai-agent-fleet-for-large-scale-code-migrations))
- [stated] Score each pull request's risk by plain rules, auto-merge the low-risk ones first and leave the risky tail to people. ([Risk](https://gitnation.com/contents/from-one-repo-to-hundreds-building-an-ai-agent-fleet-for-large-scale-code-migrations))
- [stated] Require CI to pass twice in a row before an auto-merge, since a flaky pass can hide a regression. ([Stable Testing and Verification](https://gitnation.com/contents/from-one-repo-to-hundreds-building-an-ai-agent-fleet-for-large-scale-code-migrations))
- [stated] Give every automated change an owner in the team that owns the code, and keep a rollback path with alerts. ([Verification Importance and Factory Building, AI Spec Challenges and Debugging Strategies](https://gitnation.com/contents/from-one-repo-to-hundreds-building-an-ai-agent-fleet-for-large-scale-code-migrations))
- [stated] Test a runtime upgrade with a diff against the baseline, since passing CI missed runtime changes. ([CI Workflow and Risk Assessment](https://gitnation.com/contents/from-one-repo-to-hundreds-building-an-ai-agent-fleet-for-large-scale-code-migrations))
- [stated] Keep adding tests, end-to-end and Storybook included, since tests are what let agents work unattended. ([Factory Building Lessons and Scalable Automation](https://gitnation.com/contents/from-one-repo-to-hundreds-building-an-ai-agent-fleet-for-large-scale-code-migrations))
- [stated] Keep a person in the loop for business-critical code even when other changes auto-merge. ([AI Spec Challenges and Debugging Strategies](https://gitnation.com/contents/from-one-repo-to-hundreds-building-an-ai-agent-fleet-for-large-scale-code-migrations))
- [ours] For a runtime upgrade, also check behaviour the test suite does not reach, such as start-up and live traffic, before auto-merging. ([Green CI](https://gitnation.com/contents/from-one-repo-to-hundreds-building-an-ai-agent-fleet-for-large-scale-code-migrations))
- [ours] Count auto-merged changes that later broke or were rolled back, so the risk score can be checked against outcomes. ([Q&A](https://gitnation.com/contents/from-one-repo-to-hundreds-building-an-ai-agent-fleet-for-large-scale-code-migrations))

## In their words

> "Green CI doesn't mean correctness."
> — Konstantinos Leimonis, tech lead, monday.com, [2026-07-06](https://gitnation.com/contents/from-one-repo-to-hundreds-building-an-ai-agent-fleet-for-large-scale-code-migrations)

## Context

- Scope: a runtime upgrade across a fleet of repositories, in scope because agents fixed the code
  the upgrade broke in each one (scripts did the bump itself); the talk does not say whether the
  new Node version was a major one
  ([talk](https://gitnation.com/contents/from-one-repo-to-hundreds-building-an-ai-agent-fleet-for-large-scale-code-migrations)).
- Model era: the talk names no model or period; the fleet ran on the team's own agent skills and was
  being moved to the Anthropic SDK at the time of the talk, kept provider-neutral
  ([talk](https://gitnation.com/contents/from-one-repo-to-hundreds-building-an-ai-agent-fleet-for-large-scale-code-migrations)).
- Related: a fleet of per-repo migrations checked by verifiers and a judge model,
  [Spotify Honk](2025-11-06-spotify-honk.md); another front-end migration told at a GitNation
  conference, [Zalando UI component libraries](2025-02-20-zalando-ui-component-libraries.md).
