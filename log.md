# Update log

Each update of the collection: when it ran, the sources it covered, and what changed. Newest
first.

## 2026-12-21 — follow-up reminder

- **Covered:** no new sources; one change to the method, both routes.
- **Why:** two of the maintainer's own projects applied our lessons on 2026-11-14 and neither opened its
  record again until asked on 2026-12-21; in one, the condition for reopening a skipped row had been
  met four days after the record was written, and nobody looked. The check-by dates and `llms.txt`'s
  "Newest log entry" line help only a session that already has the record or `llms.txt` open.
- **Next review:** the record's head now names the next check-by date or event and the rows to look at
  then, rows put off or skipped on a condition included.
- **Reminder line:** step 1's report shows one line and its place in a file the project's sessions
  already read at the start (`AGENTS.md`, say); step 2 writes it with the record once the owner has
  chosen, and only as shown. A revisit moves it to the next date, or removes it when no row waits for
  anything. The line tells the owner and starts nothing by itself. It is ours, from those two
  projects; no published case shows it. (Checklist P17, `docs/applying-lessons.md` P11.)
- **Due and reopened:** an event the "Next review:" line names, once it has happened, makes a revisit
  due though the log entry is the same, and a row skipped on a condition may be proposed again once
  that condition is met.
- **Older records** get both lines at their next revisit; a reminder line the owner said no to is not
  proposed again.

### Checklist and lessons impact

- **New lessons:** none.
- **Changed lessons:** none.
- **Checklist:** none (its "How to run" steps 8 to 10 changed, no question).

## 2026-12-05 — lessons pass

- **Covered:** no new sources; one pass over every lesson page.
- **Lessons describe:** every lesson line now says what the cases did or showed ("Teams piloted
  the whole pipeline...", "Gains differed by class of work...") instead of telling the reader what
  to do. Why: a guide describes what its sources showed rather than ordering the reader; the
  checklist has done so since 2026-11-15, and `lessons/evidence.md`, the file agents read most, was
  the most imperative one. Tags, strength, Cases and Against stay as they were, except as below. A
  fresh reader compared each old line with its new one for narrowed or widened claims and flagged
  39 lines, all fixed: most said "teams did X" where one case did, or where a "Disagree:" line says
  others did not, and a few turned a purpose into a reported outcome.
- **Practice anchors:** a link to a case's "Practices to copy", in Cases or Against, now names the
  practice line it rests on by a few of its words (`(practice: "tests really executed")`, found in
  exactly one line of the case), so a reworded practice fails the check instead of silently
  pointing elsewhere. The `[stated]` rule for a lesson citing only practices reads the named line;
  before, it took the line sharing most words with the lesson, which for CTX-4 was a line about
  test coverage. The sentence that left `docs/lesson-rules.md` ("when it cites only practices, the
  practice line closest to it ... must be `[stated]` too") is replaced there by the named-line rule.
- **Oracle tags:** `docs/lesson-rules.md` now says that a regression, a defect or a reviewer's miss
  counting as wrong only against the old system's behaviour makes the evidence at least `partly`
  (the rule behind the 2026-11-14 spot check, which flipped REV-5, AGF-3 and AGF-5; all three stay
  `partly`). A read of all 99 `no` lessons against it moved sixteen to `partly`: AGF-1, AGF-2,
  AGF-9, CST-6, CTX-3, CTX-4, KNW-1, KNW-4, OVS-5, PLN-9, ROL-2, ROL-4, ROL-5, TOL-1 and VER-8,
  and CTX-12 under the definition as it stood (its rounds were counted against tests the old code
  passed). ROL-3 stays `no`: its users' errors are wrong on their face.
- **Single lessons:** VER-9 now cites monday.com's "What went wrong" too, where repos with no tests
  gave the agents no signal (sweep 4 review). TOL-6 keeps `strong`: it names static checks, and
  GitHub, Slack, Airbnb, Temporal and LaunchDarkly support those without the test-gate cases. No
  `[stated]` lesson rests only on a Context or Source section beside practices.
- **Docs:** `AGENTS.md` names `validate.mjs --staged`; `docs/case-format.md` says a practice's link
  label names its source heading, quoting at most four of its words, and that a reworded practice
  may need a lesson's words changed.

### Checklist and lessons impact

- **New lessons:** none.
- **Changed lessons:** every lesson.
- **Checklist:** none.

## 2026-12-05 — method leftovers

- **Covered:** no new sources; the method findings the sweep 4 outside review left for a method
  pass, and the leftovers of the 2026-11-15 review of the guides.
- **Changes files:** a question now has two fingerprints, its whole text with its guide and its
  title and Check alone. A changes file lists under "Changed questions" only the questions whose
  wording or Check changed, which a revisit measures again; a new line, "Guide only", lists those
  whose guide or Lessons line alone changed, which a revisit neither measures again nor reopens a
  closed row for. Why: sweep 4 listed all twelve questions as changed because every guide changed,
  and in one behaviour-check run a revisit proposed a skipped Q12 row again on that ground. The
  sweep 4 file is rebuilt: Q2, Q7, Q8 and Q9 changed, the other eight guide only (the
  "sentence diff public" state got Check fingerprints computed from the commit it records, whose
  whole fingerprints match). Older files keep listing both kinds as changed. A line now marks
  where the maintainer's fingerprints start, so a revisit stops reading there.
- **One rule before the owner chooses:** README, llms.txt, corrections.md, checklist step 10 and
  `docs/applying-lessons.md` step 7 gave three wordings of what a revisit may write before the
  owner chooses. Now all say: change nothing until the owner chooses, the record included; its
  "Corrections checked:" and "Log entry:" lines change at the apply step with the rest. A revisit
  that stops at its Start step writes nothing; corrections.md is read first at every revisit
  anyway.
- **Report and record:** both first-review templates and the revisit template carry a "Read:"
  line (the collection's commit or date, the newest log entry) and "Run by:", which the apply step
  copies into the record, so a fresh step-2 session can fill them. The saved report is the whole
  report as shown, kept outside the download folder until step 2 has written the record (llms.txt
  deleted that folder once the user ended the review). The record's column is now "Event that
  proves it", as in the report; older records keep "Event that shows it". On a small project where
  every option is under a day, the report adds each one's hours to the letter.
- **Checks that end with the move:** checklist step 7 adds a third kind to the cost-seen rule
  (P13): before a migration starts, a check that lasts only while it runs (a retry limit, a per-diff
  scope check, a stop-and-ask list) may rest on the cost seen in cases, with its cost per week of
  the move, when it ends, and the pilot (question 5) as the event that keeps or drops it. A move
  not started has no history here, so the rule as it stood left a planned move little to recommend.
  The rule now says to lean "later" however strong the lesson or plausible the risk, and the
  report templates allow "Prevents: no cost seen" only on a "later" or "no lean" reading: in the
  behaviour checks of this entry, agents on the lessons route favoured an approval on every
  golden-file change with no cost seen in the project, against the published text before this
  entry too (0 of 3 runs), 1 of 3 after the rewording; llms.txt now says the move-long exception
  holds in the migration route only.
- **Due and the revisit trigger:** "due" no longer counts commits that change only the record, nor
  rows the owner put off ("later"), which wait for a newer log entry. llms.txt names the newest log
  entry on a line of its own; README step 3 of both routes says to compare it with the record's
  "Log entry:" line.
- **Smaller:** the guide is read before measuring its question (checklist step 2, each guide's
  opening, llms.txt), not only before writing a finding; "first review" names its steps (1 to 8,
  1 to 5) and "read-only run" is defined. `pitfalls.md` lists, as ours, four JavaScript behaviours
  no case reports yet: the regular-expression dialect, sort stability, lone surrogates and invalid
  UTF-8, case folding. `docs/case-format.md`: a case holding several moves says which move each
  named model belongs to (Meltwater's model is the Rails rebuild's, not the Java port's that
  ROL-12 rests on). LaunchDarkly's 36,000 lines existed by week six, most generated within two
  weeks, as the post puts it.

### Checklist and lessons impact

- **New lessons:** none.
- **Changed lessons:** none.
- **Checklist:** every question: question 4's Check now lists data old and new code must both
  write meanwhile (dual writes, shared tables), and its Lessons line adds SEC-10 (1Password's
  backfill order). Its "code still changing fast" (P3) had no rate: code in scope that changed in
  the last month (ours), or that the owner plans to change during the move, is now "still
  changing", said so in the finding before the owner is asked to wait or delete; in three
  behaviour-check runs an agent measured the rate, did not call it fast, and chose for the owner.
  The other eleven changed through their guides only (each guide's opening says
  to read it before measuring; Q12's guide asks whether spend is recorded per tier and calls
  CST-10 a lever the Check does not measure). "How to run": steps 1, 2, 6, 7 (P13), 8, 9 and 10
  changed as above; P13's provenance row names checks that end with the move.

## 2026-11-28 — sweep 4: four cases

- **Covered:** four cases from sources published between 2025-12 and 2026-08: ServiceTitan's
  reporting metrics moved to dbt MetricFlow by agents checked against a report simulator (a QCon
  talk, InfoQ transcript); monday.com's 527 micro-frontend repositories moved to a newer Node.js
  version by scripts and an agent fleet run from a shared board (a GitNation talk); LaunchDarkly's
  flag-targeting UI rewritten from legacy React into TypeScript with Claude Code (a seller's
  account: it promotes its flag platform as the control layer of the agents' work); Meltwater's
  Rails tool rebuilt as a React front end and a small Elixir service ported to Java (one post).
  Dropped: ZoomInfo (its terms sit behind a bot check and reportedly bar automated collection).
  Held for a later sweep: OpenAI Habitat. One field report is collected (relation unstated, not a
  migration); no independent report exists, so none changed anything here.
- **Mix:** one data move, one library upgrade, two mixed moves (language and framework); three
  users of the tools, one seller (LaunchDarkly); all four assertion-only.
- **Added:** the four case files; 9 new lessons.
- **Rules:** `docs/case-format.md`: a company whose non-AI product the case used, promoted in the
  source as the way to do the work in an AI workflow (not as one option among any), counts as
  `seller-of-tool`, and the Source section says which test the case met; a period whose work ended
  before publication, with no end given, ends at the publication month, not its year; own words
  also means the source's mood: a talk's warning, typical case or rationale is never written as
  what happened. Elixir and Erlang join the languages; phase, customer, metric and database join
  the units.
- **Scope:** monday.com's is the first runtime upgrade among the cases, a Node.js version bump
  across a fleet of repositories whose target version the talk does not name. It is in scope as a
  migration done with AI because agents fixed the code the bump broke in each repository (scripts
  made the bump itself); its Context says so. A version bump with no AI step would not be.
- **Sources kept privately:** ServiceTitan's transcript is on InfoQ, whose terms bar reposting a
  work in full, not private storage: the archive keeps the full text, the case is a summary with
  links. engineering.monday.com answers scripts with a JavaScript challenge, so no monday.com post
  was read; the case rests on the talk's full transcript.

### Checklist and lessons impact

- **New lessons:** PLN-14, TST-16, VER-13, ROL-12, CST-10, TOL-11, CTX-14, ORC-7, AGF-10.
- **Changed lessons:** PLN-1, PLN-2, PLN-3, PLN-7, PLN-9, PLN-11, TST-6, TST-12, VER-1, VER-3,
  VER-7, VER-9, REV-9, ROL-2, ROL-3, OPS-6, CST-6, TEM-1, TOL-6, CTX-1, CTX-2, CTX-4, CTX-5,
  CTX-8, ORC-2, ORC-6, OVS-2, OVS-3, MSR-1.
- **Checklist:** questions 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11 and 12 changed, all through their guides (each "Cases, in our words"
  names what the new cases add). Checks changed in questions 2 (run the tests more than once where
  a result may vary; list those that pass only on a rerun: TST-16), 7 (say how an agent's list of
  what the old code does was rechecked: AGF-10), 8 (test data a person would look at; whether
  everyone driving agents uses one model: CTX-14, TOL-11) and 9 (rerun the whole move when its
  design changes; recheck units passed under an earlier check: both marked "(ours)", PLN-14 and
  VER-13 being our inferences; ORC-7 added). The
  Lessons lines of questions 11 (ROL-12) and 12 (CST-10) grew. No question added, merged or
  dropped; no sentence left (the sentence diff shows only rewordings that extend a line: Q2's "run
  them once", the Q8 and Q9 Checks and the Lessons lines; Q5's guide line on PLN-11 now names
  Shopify's author for the maintainability claim and the other cases for stopping short). No
  field report was behind any change. "How to run" step 3 adds that a part of a Check no command
  measures (how agents are kept apart) is answered from the files read, named, or said to have
  nothing to read and why: in two of three behaviour-check runs an agent left such a part as "not
  measured" with neither.
- **Strength:** PLN-11 weak to medium (ServiceTitan and Meltwater join Shopify and Pokémon; its
  "Disagree:" line keeps Bun, Ladybird and Pokémon, and now LaunchDarkly, whose one-system attempt
  failed but whose working phases were whole features of thousands of lines); VER-9 weak to medium
  (at monday.com a repository without tests got tests first or went to a person). Other citations
  change no grade: each new case is assertion-only. All nine
  new lessons are weak: eight rest on one case, and AGF-10 on two sellers' accounts (LaunchDarkly,
  GitLab), only one of which shows agents calling a list complete.
- **Against and "None found":** new Against lines on PLN-2, PLN-3, PLN-11, ORC-2 and ORC-6
  (LaunchDarkly), OVS-2, ROL-3 and TST-6 (monday.com), VER-3 and CTX-5 (ServiceTitan), CTX-1 and
  CTX-8 (Meltwater: its early trials needed step-by-step instructions, model not named). "None
  found" lines went from 61 to 68, seven new lessons' stated limits (plain ones stay 32);
  "Disagree:" lines stay 20.
- **Re-checks:** TOL-2 and AGF-8 stay marked "may be outdated". monday.com's scripts bump versions
  before agents fix what broke, but the talk gives the model no notes from the rules and claims no
  anchoring (TOL-2); Meltwater lost its people's Elixir expertise, not a model's (AGF-8). No model
  family is new: Meltwater's Claude Sonnet 4.6 is in Claude Sonnet 4.x, whose "By model" row
  gains PLN-7, PLN-11, TEM-1 and TOL-11 through it (27 to 31 lessons); the post does not say
  when the team settled on that model, so the case's Context asks for its release date to be
  checked before the era is read from it; their Meltwater
  citations show the same behaviour as the lessons' other cases; LaunchDarkly, monday.com and
  ServiceTitan name no model.
- **Sceptic pass:** a read-only pass on every lesson this entry touched changed four grades or
  tags (ORC-2, AGF-10, PLN-14, CTX-14), moved two citations from Cases to Against (ORC-6, PLN-3)
  and added one (PLN-1). ORC-2 stays weak: LaunchDarkly's phases were already separate, and
  it blames building them in parallel through one autonomous system, a limit (now in Against), not
  support. AGF-10 is weak, says agents "may" call the list complete, and no longer offers repeated
  passes as the fix, which still missed work. PLN-14 is `[ours]`: the talk calls a rerun a good
  thing to be able to do and does not say the team reran. LaunchDarkly moved from Cases to Against
  in ORC-6 (a person steered each phase, not fixed code) and PLN-3 (skipped work, not inflow);
  CTX-14's oracle is partly (the report simulator judged its success); monday.com's one reliable
  agent before the fleet joined PLN-1. Reworded: ROL-3's and OVS-2's monday.com lines, TOL-11's
  GitHub line (a limit: one engineer drove there), ORC-7's Against (Asana's tracked tickets did
  worse). Kept: PLN-2's LaunchDarkly line as a plain Against (its year of groundwork fits the
  lesson), Meltwater on CST-6, and the raises of PLN-11 and VER-9. No lesson compares vendors.
- **Outside review:** before publishing, an outside review found five places where a lesson, guide
  or case stated as an event or motive what a source gives as a warning, a rationale or not at
  all, all fixed: VER-3's ServiceTitan line (a warning that agents run for days on a flawed
  checker), TOL-11 and the Meltwater case (style drift is the reason for the one-model rule, not
  something that happened), CTX-8 (the step-by-step trials are not tied to Claude Sonnet 4.6, so
  its "Disagree:" went), and the Q1 and Q12 guides' Meltwater lines. Also fixed: Q9's two new
  checks marked "(ours)"; LaunchDarkly in PLN-11 and Meltwater in CTX-1 moved to Against; SEC-2
  no longer cites ServiceTitan (a precaution, no incident), so it is unchanged by this entry;
  monday.com's auto-merge issues "did not affect users in a big way", in the speaker's words, its
  rollback mechanism told apart from advised alerts, its 87% counted in repos with the merged or
  planned doubt kept, and its start versions "not given"; ServiceTitan's rerun is a claimed
  ability and its typical results are the speaker's, not the team's; Meltwater's case now states
  its advice to weigh shelved rewrites again, which PLN-7 cites.
- **By case:**
  - ServiceTitan: questions 2, 5, 6, 8 and 9; lessons CTX-14, PLN-14, VER-13 (new), PLN-1, PLN-2,
    PLN-11, TST-12, VER-3, VER-7, CTX-2, CTX-4, CTX-5.
  - monday.com: questions 2, 9, 10, 11 and 12; lessons TST-16, CST-10, ORC-7 (new), OVS-2, ROL-3,
    TST-6, VER-1, VER-3, VER-9, OVS-3, OPS-6, PLN-1.
  - LaunchDarkly: questions 1, 3, 4, 5, 6, 7, 10 and 11; lessons AGF-10 (new), PLN-2, PLN-3,
    PLN-9, PLN-11, ORC-2, ORC-6, REV-9, ROL-2, TOL-6, TEM-1.
  - Meltwater: questions 1, 5, 8, 11 and 12; lessons TOL-11, ROL-12 (new), CTX-8, PLN-1, PLN-7,
    PLN-11, CTX-1, MSR-1, CST-6, TEM-1.

## 2026-11-28 — sentence diff public

- **Covered:** no new sources; tooling only.
- **Sentence diff:** `scripts/check-moved.mjs <old file> <new files...>` prints each sentence of the
  old file found word for word in no new file, so anyone cutting or moving text can show no rule was
  lost; `docs/maintaining.md` "Sizes and format limits" points to it (it was a maintainer-only script).
- **Validator:** each report template in `docs/report-formats.md` must keep its "Path:" line, its
  "Next step" block with the step 2 file links and the owner's reply, and (first reviews) "Prevents:",
  "Costs the owner:" and "Other findings". A quoted owner's reply that names findings, or a range of
  steps, no longer counts as a threshold needing a provenance marker.

### Checklist and lessons impact

- **New lessons:** none.
- **Changed lessons:** none.
- **Checklist:** no question changed.

## 2026-11-21 — recommend by the cost seen

- **Covered:** no new sources. Why: in another collection's review method, gaps graded against
  the idea rather than against a cost in the project led agents to lean "do" on everything, and
  the rules applied that way were barely followed afterwards; on large real projects, web fetches
  summarised the files, findings held only in a session were lost at a compaction, and trims
  dropped sentences that still drove behaviour. Our two routes had the same openings. Also three
  wording points from the maintainer's own project (a change of engine under stored work; never a
  lesson source).
- **Recommend by the cost seen:** each option the agent favours gives "Prevents:" (the cost seen,
  "seen here: <evidence>" or "seen in cases <X, Y>") and "Costs the owner:" (what it adds each
  week). An option that adds a running cost (a prompt, a gate, a weekly step) needs a cost seen
  in the project; without one the lean is "later", naming the event that would make it "do". A
  one-off step before something hard to undo may rest on the cases. Where to look: git history
  (reverts, fix-after-fix, rework), issues and CI failures, session logs, rules the owner wrote
  more than once. Checklist "How to run" step 7, `docs/applying-lessons.md` step 5, both report
  templates.
- **Step 2's filter:** "Apply what you recommended" first drops each favoured option whose reason
  the agent would not defend if the owner pushed back, naming it, never because it expects the
  check to fail (so the stop at the first failing check still holds). Before changing a file
  outside the project, the agent shows the exact text and waits for a yes; a shared user-level
  file changes for one project at a time. Checklist step 9, `docs/applying-lessons.md` step 6.
- **Saved report:** step 1 saves its report to a file outside the project before asking, so step 2
  can run in a fresh session from it; a long review may send the measuring to fresh subagents and
  save their findings to the file as they arrive. Checklist step 8, `docs/applying-lessons.md`
  step 5, llms.txt, README.
- **Retired:** a revisit counts each applied rule's trigger events since the record's date; a rule
  used in few of them is offered as retire or apply again, each with its trade-off; one with no
  trigger yet stays waiting for first use. The record's statuses gain "retired" (the validator
  checks the list). Checklist step 10, `docs/applying-lessons.md` step 7.
- **Record:** a "Run by:" line (agent, model, and the building session, a fresh session or fresh
  subagents), and the "Log entry:" line said as the entry read, both as the field-report form asks.
  An option that cuts or moves text gives as its "Check now" each sentence that leaves, where it
  goes and whether it still drives behaviour. "Leave as it is" carries its trade-off too, what the
  problem goes on costing: two test reviews left it bare. Every finding carries every line of the
  form, the last as the first (test reviews wrote the first findings in full and cut the later
  ones); a finding not written out goes under "Other findings", one line.
- **Corrections:** "How a revisit uses it" recognises an affected project by the publication
  window first, then by the log entry its record names; reads the files each role loads where it
  starts; a repair proposes only the repair (other gaps, new or changed questions included, one line
  each); the record says who repaired it, and a shared file another project repaired is recorded,
  not proposed again.
- **README:** both step 1 prompts start by downloading llms.txt with curl into a temporary folder
  and reading it from disk; older prompts still work, since llms.txt says the same. Step 2 may run
  in a fresh session from the saved report.
- **Session logs:** `docs/applying-lessons.md` step 4 points to the field-report counting rules.
- **Not run:** checklist "How to run" step 3 says the command is the line you would type, and an
  estimate for the target is labelled one (test runs gave "a cross-compile" as a command).
- **Questions:** Q2's Check adds stored output of the old system proved unchanged on a copy (old
  and new code over every stored item, outputs compared); Q8's search covers prompts written for
  the old engine, which fail quietly; Q10 asks whether a fresh reader reads each large change
  before the merge. Each is marked "(ours)", its guide saying it comes from the maintainer's own
  project.

### Checklist and lessons impact

- **New lessons:** none.
- **Changed lessons:** none.
- **Checklist:** questions 2, 8 and 10 changed (their Checks and guides); "How to run" steps 7,
  8, 9 and 10 changed, and step 3.

## 2026-11-21 — sizes reported, not capped

- **Covered:** no new sources. Why: none of our byte caps was measured; the 8 KB cap on
  `AGENTS.md` came from advice its giver, the karpathy-ideas coordinator, has withdrawn; and trims
  to fit `checklist.md`'s cap dropped five working instructions in sweeps 1 and 2. On the owner's
  work setup the same kind of limits cut 21 of 49 sentences that drove behaviour.
- **Sizes reported:** the five byte caps are gone as checks (`AGENTS.md`, `checklist.md`, each
  lesson page, `lessons/index.md`, `llms.txt`). The validator prints a size report instead: the
  bytes of each file an agent may read whole and its growth since the sizes the previous log
  entry recorded (each entry's `changes/` file now records them), with no effect on the exit code.
  The structural checks stay: `llms.txt` lists no cases, and only `lessons/evidence.md` and
  `llms-full.txt` list every lesson.
- **Format limits kept:** the 15-word quote (licence and fair use), the four-word quoted span (our
  own words), the 160-character case summary (one index line) and the 200-character lesson and
  practice line (one line each in the generated lists). The line limits fail with the fix named in
  the message: never drop a qualifier to fit; split the line or move detail to a sub-item. The
  question count (5 to 12) and the summary paragraph (40 to 150 words) are now notes, not failures.
- **Remove for a reason:** the trim rule is replaced everywhere it appeared. A sentence is removed
  only when it duplicates a live line or is stale, never for a size; a moved line keeps a pointer
  from a file that loads at the start; every cut or move lists each sentence that leaves, where it
  went and whether it still drives behaviour. "Size caps" in `docs/maintaining.md` is now "Sizes
  and format limits", saying what is reported and what is still enforced, with provenance.
- **Five instructions checked:** the worktree reason, the `wc -l` fallback, the "Other findings"
  slot (once "Other gaps"), the read-only line of step 9 and Q11's "what must exist before the
  first release" are all present after the guide move.
- **No correction:** the caps were rules for the maintainer's own files, never advice to readers,
  so `corrections.md` gets no entry.
- **Field reports:** the form asks who ran the review (the session that built the work, a fresh
  session, fresh subagents or a person), the log entry the run read, and how each outcome was
  measured, one line per ID; reports are counted by reviewer next to relation, and older reports
  count these as "unstated". `docs/field-reports.md` says how to count from session logs.

### Checklist and lessons impact

- **New lessons:** none.
- **Changed lessons:** none.
- **Checklist:** no question changed.

## 2026-11-15 — one review prompt per route

- **Covered:** no new sources. Why: each route had a step 1 prompt for the first review and a
  separate, long step 3 prompt for revisits; a reader had to know which to paste, and the long
  prompts held rules that belonged in the files they point to.
- **One prompt:** README step 1 of each route is now a short prompt that does the first review and
  every revisit. `llms.txt` sends the agent by the route's record: no `docs/migration-review.md` (or
  `docs/ai-lessons-review.md`) means a first review; a record means a revisit, corrections.md
  first. The agent says in one line which path it took and why (a "Path:" line in each report
  template). The old step 3 prompts are gone; their links land on step 1, and an old prompt still
  works. The rerun notice for a correction now says to run the review prompt again.
- **Download, then read:** `llms.txt` asks the agent to download the files it needs (curl or a
  shallow clone) into a temporary folder, read them in full from disk and delete the folder after,
  since fetch tools summarise pages and drop parts.
- **Apply:** step 2 is a short prompt ("Apply what you recommended", "Apply 1A and 3B; 2 later;
  skip 5", "Apply none; write the record"); its rules moved into checklist "How to run" step 9 and
  `docs/applying-lessons.md` step 6, with two new ones: one proposal at a time on a branch, and stop
  at the first failing check and report. Each report template ends with a "Next step" block that
  says so, so the agent meets the rule in its own answer when the apply prompt comes.
- **Closed items:** a skipped item, or an owner's choice recorded against a lesson (date, reason,
  the owner's words), is proposed again only for a new or changed lesson or a changed measurement,
  and the agent says which. `docs/report-formats.md` gains a revisit template and a "Links:" field
  on each finding.

### Checklist and lessons impact

- **New lessons:** none.
- **Changed lessons:** none.
- **Checklist:** no question changed; "How to run" steps 1 (record first, the path line), 9 (apply
  and record) and 10 (revisit report), and the report format line (the revisit report).

## 2026-11-15 — a guide, not rules; corrections

- **Covered:** no new sources. Why: the checklist read as the maintainer's rules (a "gap" or
  "blocker" verdict, a one-word recommendation the agent chose); it should walk an agent through
  what the cases show and leave each choice to the project's owner. And a reader who ran an
  earlier version needs a way to learn what we published wrong.
- **Guide:** each checklist question keeps its Check (what to measure and report) and its lessons,
  and links a guide, `guide/q<n>.md`, read only for the question in use: the lessons behind it in
  our words with links, what it looks like in a project, questions to ask of this one, the
  trade-offs and when not to apply it; the maintainer's reading is marked "(ours)". The Evidence
  lines moved into the guides. Findings replace "gap" and "blocker" verdicts; proposals are
  options for the owner, each with its trade-off; do, later or skip is the owner's choice (both
  README routes, `docs/report-formats.md`, `docs/applying-lessons.md`, `llms.txt`).
- **Also changed, after an outside review:** a decision only the owner can make (an approval, a
  change to a project rule) is never assumed from a default; a revisit re-checks applied items only
  (it used to reopen a skipped item whose check failed, which a never-applied item always does);
  the agent labels its own reading "agent's reading", apart from the maintainer's "(ours)"; the
  owner names or confirms each row's owner and check-by date; process lessons need no re-check for
  a newer model, rather than "apply as they are".
- **Corrections:** `corrections.md` lists what we published wrong, how a project that applied it
  recognises and repairs it; every revisit reads it first, and the record names the entries it
  checked. It has no entry yet: no published threshold or hard rule was found to read stronger
  than its evidence in a way a project would act on (`corrections.md` says how entries are made).

### Checklist and lessons impact

- **New lessons:** none.
- **Changed lessons:** none.
- **Checklist:** every question: each now links its guide, and its Evidence line moved there;
  questions 1 and 10 reworded a verdict ("blocker", "partial gap") as a finding; the "How to run"
  steps 5 to 8 and 10 and the starting thresholds now ask for findings and options.

## 2026-11-15 — provenance of thresholds and hard rules

- **Covered:** no new sources. Why: a size limit of 12 KB, picked in another project without a
  measurement, spread through a published checklist into skills that sessions then pruned by it.
  A reader's agent applies a number as written, so every threshold and hard rule here now says
  where it comes from.
- **Rules:** each threshold and each item that tells the reader or its agent to cut, cap, delete,
  forbid or stop, in `checklist.md`, `docs/applying-lessons.md` and `docs/report-formats.md`,
  carries a marker such as (P3); the file's Provenance table gives its source (a case or lesson
  ID), its evidence level (`published case`, `published cases`, `others' measurement`,
  `vendor guidance` or `ours`), what it prevents and how it fails applied blindly. The validator
  refuses a threshold or hard rule without one (`docs/lesson-rules.md` "Provenance"). Our own size
  caps have the same four parts in `docs/maintaining.md` "Size caps": all are numbers we picked,
  none measured, and a trim to meet one moves text and proves no rule lost.
- **Moved:** the report and record templates of both routes into `docs/report-formats.md`, to make
  room in `checklist.md`; no rule was dropped (the rule sentences were compared before and after).
- **Records:** each row waiting for first use names an owner and a check-by date; a revisit lists
  the rows past their date first, and a row past its date makes the record due (both README
  routes, `docs/applying-lessons.md` and `llms.txt`).

### Checklist and lessons impact

- **New lessons:** none.
- **Changed lessons:** none.
- **Checklist:** questions 1, 2, 3, 4, 5, 6 and 9 carry provenance markers (questions 2 and 5
  reworded only where a description read as a rule); the "How to run" steps 1, 3, 8 and 9 and the
  starting thresholds carry them too; the report and record formats moved to
  `docs/report-formats.md`.

## 2026-11-14 — third update

- **Covered:** eight cases from engineering posts published between 2025-08 and 2026-09: a
  personal blog moved from Gatsby to Next.js after a failed first run (Robert Marshall); Ladybird's
  JavaScript front end ported from C++ to Rust, checked against the C++ pipeline in lockstep;
  PagerDuty's Rundeck moved to Grails 7 by a product manager with an agent, engineers finishing;
  Datadog's routing store moved from FoundationDB to PostgreSQL after a schema redesign; Mindstone's
  86 Go targets (55 of them services) rewritten as one TypeScript service by agents under an assert-everything harness;
  GitLab's rate limiter moved into a shared gem (a seller's account); Checkly's Node.js worker
  rewritten in Go overnight, then fixed for production's queue layout; Temporal's billing reads
  moved to ClickHouse behind a shadow comparison. One field report was open (relation to the
  collection unstated, not a migration); it is not independent evidence and changed nothing here.
- **Mix:** two language moves, one mixed move (language and architecture), two framework moves,
  two data-store moves and one restructuring; one author sells a tool the case used (GitLab).
- **Added:** the eight case files; 12 new lessons; in `pitfalls.md`, a section for data-store
  moves (access patterns kept on a new engine, sums that overflow at real volumes) and an
  equality item under library upgrades.
- **Rules:** new units (service, target, queue, key, cohort and others) and Groovy among the
  languages; a number after "day" or "week" is a label; `lessons/index.md` is capped at 12 KB
  (12,288 bytes), so model families with the same lessons share a row in "By model" and "Where
  the cases disagree" lists IDs per page; "Codex 5.3" and "GPT-5.3 Codex" form one family (OpenAI
  Codex 5.x). `llms.txt` lists no cases any more: one line points to `index.md`, which now also
  holds "Moves covered", so `llms.txt` stops growing with each case (23,385 bytes before, 8,990
  now) and is capped at 20 KB (20,480 bytes). The revisit prompts in the README read the record
  and `llms.txt` first and stop there when nothing is due (an item waiting or open, with commits
  since the record's date). The checklist's step 10 now points to the revisit step of
  `docs/applying-lessons.md` instead of listing its parts.
- **Review fixes:** an outside review before publishing corrected question 11 (GitLab's shadow
  run flagged the divergence; its labels did not set it apart), PagerDuty's cost ratio (the post
  gives no method), Temporal's AI share (`unstated`: the posts state none) and Mindstone's scope
  (86 targets, not 86 services), and took back grades raised faster than the cases support.
- **Sources kept as notes:** the sites of seven cases forbid storing their text (Mindstone, GitLab,
  and from this update also Airbnb, Asana, Datadog, Intel and Shopify), so the private archive keeps
  notes only. Each such case says so in its Source section and carries no quote (Shopify's quote
  was dropped); it counts toward a lesson's strength like any other. GitLab's page was fetched
  once by script before its terms were read; the maintainer kept the case on its notes.

### Checklist and lessons impact

- **Checklist:** no question added, merged or dropped. New evidence reached questions 2
  (Ladybird's lockstep run and its edited expected outputs, Checkly's harness that passed while
  production retries failed; TST-13, TST-14, TST-15), 6 (PLN-13: Gatsby and Datadog built the
  target's architecture or schema first), 7 (PagerDuty's equality
  change), 8 (CTX-12, CTX-13), 9 (KNW-5), 10 (TEM-6) and 11 (Temporal's compare-then-cut-over
  order, GitLab's ramp past a divergence its shadow run flagged but did not label; ROL-10,
  ROL-11, OPS-8). Questions 3 and 8 were trimmed in wording; the case list at the top keeps the
  names and points to the index for each move, and the lesson IDs point to `lessons/evidence.md`.
  The file grew from 20,051 to 20,418 bytes, under its 20,480-byte cap. No field report was
  behind any change.
- **New lessons:** PLN-13, TST-13, TST-14, TST-15, VER-12, ROL-10, ROL-11, OPS-8, TEM-6, CTX-12, CTX-13, KNW-5.
  Two merges: GitLab's shadow-mode lesson and Temporal's "aim the comparison at the largest
  inputs" became ROL-10; Mindstone's and GitLab's notes on the people's cost of agent work became
  TEM-6.
- **Changed lessons:** PLN-5, PLN-6, PLN-7, PLN-9, PLN-11, PLN-12, TST-1, TST-2, TST-5, TST-7,
  TST-9, TST-12, VER-1, VER-7, REV-1, REV-3, REV-5, REV-9, REV-10, REV-11, ROL-1, ROL-2, ROL-3,
  OPS-3, CST-2, TEM-1, TEM-2, TOL-6, CTX-1, CTX-4, CTX-5, CTX-10, AGF-5, AGF-6, AGF-9, OVS-1,
  OVS-3, KNW-1, KNW-4, MSR-1, MSR-9, VER-4 (Datadog's verbose test output). Strength raised:
  TST-1 to strong (seven cases), now worded as a suite fixed before the port with every edit to
  it reviewed, since three of its cases changed their suite during the move; PLN-12, TST-7,
  TST-12, CTX-5, REV-11 and KNW-4 to medium. Among the new lessons, TEM-6 is weak (each half rests
  on one case), OPS-8 is `[ours]` (the source does not tie the returning limit to running both
  paths), and TST-13 is medium with Pokémon's seeded side-by-side runs as a second case. Reworded: REV-3 (equality), TST-7 (numeric
  types and sums, not only widening), TST-12 (query answers). The sceptic pass changed oracle
  tags on TST-14 and ROL-11 (partly to no) and REV-10 (yes to no), the model tag on TST-5 (no to
  partly), corrected OVS-1 (Ladybird's pull request was approved by another contributor) and
  REV-1 (no engineer passed GitLab's failing change), and kept CTX-10 and PLN-13 weak. OVS-1 and
  TST-1 now carry the cases where the suite or its owner moved with the port: OVS-1 opens with
  "Disagree:" (Mindstone's script-guarded tests). KNW-4 dropped its clause against a growing notes
  file, which PagerDuty's pattern file contradicted; PLN-13's limit now names the language ports
  that translated the old design first (Ladybird, Mindstone). "None found" lines went from 53 to 60
  (plain ones from 34 to 32), mostly the new lessons' stated limits; "Disagree:" lines from 19 to
  20.
- **Re-checks:** TOL-2 and AGF-8 stay marked "may be outdated": no new case shows a codemod
  feeding a model or a language the model handled poorly. New model families (OpenAI Codex
  5.x, and Claude Opus and Fable with no version) come from Mindstone and Checkly, whose
  citations show the same behaviour (gamed tests in AGF-5 and TST-14, a harness built to what the
  tests show in TST-15).
- **By case:**
  - Gatsby: question 6; lessons PLN-13 (new), PLN-5, PLN-9, CTX-4, AGF-6.
  - Ladybird: question 2; lessons TST-13, PLN-13 (new), PLN-5, PLN-11, TST-1, TST-9, REV-1,
    REV-10, TEM-1, ROL-1, OVS-1.
  - PagerDuty: question 7; lessons KNW-4, TEM-1, VER-1, REV-3, AGF-9, TEM-2, MSR-1, CST-2, KNW-1.
  - Datadog: questions 6, 7 and 8; lessons PLN-13, CTX-12 (new), PLN-5, TST-1, TST-12, CTX-5,
    CTX-1, REV-11, KNW-4, VER-4.
  - Mindstone: questions 2 and 10; lessons TST-14, TEM-6, PLN-13, CTX-12 (new), ROL-1, OVS-1, TST-5, TST-1,
    TST-13, PLN-5, AGF-5, AGF-9, KNW-1, REV-1, OPS-3, CTX-4, MSR-1, PLN-12.
  - GitLab: questions 10 and 11; lessons ROL-10, OPS-8, TEM-6, VER-12 (new), REV-1, ROL-2, REV-9,
    VER-7, CTX-4, OVS-3, ROL-3, REV-5.
  - Checkly: question 2; lessons TST-15 (new), TST-1, PLN-5, TST-5, TST-2, TST-13, ROL-2, KNW-1.
  - Temporal: questions 7, 8, 9 and 11; lessons ROL-10, ROL-11, CTX-13, KNW-5 (new), KNW-4, PLN-7,
    CTX-10, TST-7, TST-12, PLN-6, TOL-6, MSR-9.

## 2026-11-14 — second update

- **Covered:** three cases from sources published between 2026-01 and 2026-10: Pokémon Showdown
  (one engineer's port of a TypeScript battle engine to Rust with Claude Code, checked on seeded
  battles; a personal blog post and the port's repository), Spartacus (one developer's move of 44
  Angular form components in a fork of SAP's storefront to Signal Forms with Claude Code
  sub-agents; a dev.to post with its pull request and plan files; not SAP's migration) and ts-rust
  (Ping.gg's port of the Go TypeScript 7 compiler to Rust, a first attempt that stalled and a
  restart; the repository's README, partly written by models, and a history page; unaudited). No
  field reports were open.
- **Mix:** two language moves (TypeScript and Go to Rust) and one framework move; one blog post,
  one dev.to post and one repository; no author sells an AI tool the case used. All three are one-person
  efforts: two personal projects, and ts-rust, where one person directed every agent.
- **Added:** the three case files; 4 new lessons; a pitfall item each under JavaScript runtime to
  a compiled language (objects that point at each other) and under library or framework moves
  (built-ins that check differently; that section now holds a case-backed item, so its heading
  dropped "(ours)").
- **Rules:** `also` may hold the project's official repository when the source links it; when part
  of a source was written by a model, the case's Source section says which parts and each claim
  is cited from the part that says it; seed, battle and thread are units. The README disclosure
  now counts models the source names without the word Claude (Opus, Sonnet, Haiku) and cases
  that used Claude Code with the model unstated, and names the cases that also used other
  vendors' models.

### Checklist and lessons impact

- **Checklist:** no question added, merged or dropped. The record format gains a "Log entry"
  line and a "Baseline" column, and says which status a later, declined or failed proposal gets. Question 3 now asks to build and test two
  clones at once (not only build); question 8 cites CTX-11, question 9 KNW-4 and OVS-5, question
  10 AGF-9. New evidence reached questions 2 (ts-rust's pinned-revision
  comparison, Pokémon's seeded battles), 3 (Spartacus's worktrees where tests could not start), 8
  (Pokémon split files the agent would not open), 9 (ts-rust's first attempt with no stop rule,
  Spartacus's waves) and 12 (ts-rust's list-price token figures); the file grew to 19,856 bytes,
  under its 20,480-byte cap, after the review fixes to its record format and step 9. Questions 1 and 7 were trimmed in wording only. No field report was behind any change.
- **New lessons:** AGF-9, CTX-11, KNW-4, OVS-5.
- **Changed lessons:** strength raised for AGF-6 (to medium); the raises of TST-5 (to strong)
  and REV-11 (to medium) were undone after the outside review, since the Pokémon case does not
  carry them (it moved to TST-5's Against only, and splits REV-11);
  oracle tag changed from no to partly on VER-1 and MSR-6 in the sceptic pass; REV-3 reworded
  (old and new code, not two languages; built-in validators added); new citations or Against
  lines on AGF-1, PLN-1, PLN-4, PLN-5, PLN-9, PLN-11, TST-1, TST-2, TST-6, VER-1, VER-5, VER-7,
  REV-2, REV-5, OVS-1, OVS-2, AGF-5, KNW-1, SEC-1, SEC-3, TEM-1, TEM-2, TEM-5, CST-2, CST-4,
  MSR-2, MSR-6, ORC-1, OPS-2 and TOL-1. Five "Against: None found" lines now carry
  counter-evidence (KNW-1, PLN-4, REV-11, TEM-5, TST-6) and four state a limit instead (AGF-6,
  REV-3, SEC-3, VER-5); with the new lessons' limits, "None found" lines went from 54 to 53
  (plain ones from 43 to 34). PLN-4, PLN-11 and REV-11 now open their Against with "Disagree:"
  (PLN-11's cites Bun and the Pokémon port); "Disagree:" lines went from 16 to 19. After the
  update, every lesson gained the model-ability tag and a derived Era, and the sceptic pass moved
  oracle tags on REV-5, AGF-3 and AGF-5 ("Lesson tags" below): a revisit from an older record
  re-reads every lesson once.
- **By case:**
  - Pokémon: questions 2, 8, 9 and 10; lessons AGF-9, CTX-11, KNW-4 (new), AGF-1,
    TST-5, AGF-6, REV-11, TEM-5, PLN-4, PLN-5, PLN-11, SEC-1, SEC-3, AGF-5, OVS-1, KNW-1, MSR-6,
    TEM-1, TEM-2, VER-1, VER-7, TOL-1.
  - Spartacus: questions 3 and 9; lessons OVS-5 (new), AGF-6, REV-3, TST-6, VER-5, VER-1, VER-7,
    TST-2, REV-5, MSR-2, ORC-1, PLN-1, OPS-2.
  - ts-rust: questions 2, 9 and 12; lessons TEM-5, PLN-9, OVS-2, REV-2, MSR-6, CST-2, CST-4,
    PLN-5, TST-1, TST-2.

### Lesson tags (same day, after the update)

- **New tag:** every lesson now says whether it depends on model ability (`yes`: it states what
  models or agents can or cannot do; `partly`: a process whose need comes from such a behaviour;
  `no`: it holds whatever the model). Lessons about model limits age fast, process lessons barely.
- **Era in one form:** the years and the models of the cases a lesson cites, derived from the
  cases and checked by the validator, so lessons compare in time.
- **May be outdated:** `lessons/index.md` and `llms.txt` mark a lesson tagged `yes` whose most
  recent case is more than a year older than the build; today TOL-2 and AGF-8.
- **Sceptic pass:** of 15 lessons sampled at random among those tagged "Old system as oracle: no",
  2 flipped to partly (REV-5, AGF-3), and AGF-5 with them; 10 model-ability tags moved from no
  to partly.
- **By model:** `lessons/index.md` groups the cases' models into families with the lessons tagged
  `yes` or `partly` per family; llms.txt and the lessons route say how to use it with a specific
  or new model; the field-report form asks which models ran; Google's model is one name again.
- **Route fixes:** reports split "Check that proves it" into "Check now" and "Event that proves it", one change per proposal (rows 3a, 3b), unanswered owner questions take the stated default, and `lessons/evidence.md` gives every lesson in one line with its cases for and against.
- **Revisit and share:** step 3 of both routes stops at once when the record's log entry is the
  newest and nothing is due; else it re-checks the record against its baselines (proven, still
  waiting, stopped holding, not shown), reads the generated `changes/` file of each newer entry
  (lesson IDs and questions added, changed or removed), measures only those, lints the record
  for applied lessons a newer one contradicts, and updates the record in its existing layout. The
  field report is an optional step 4. The validator fails when an entry's impact part misses an
  ID or question its changes file lists; it found questions 1, 4 and 6 (first update) and 1 and 7
  (this entry) reworded but unnamed, now named above.

## 2026-11-13 — first update

- **Covered:** four cases from sources published between 2025-02 and 2026-11, picked from
  sources set aside during the first collection and for kinds of move not yet covered: Zalando
  (one in-house UI component library to another with GPT-4o, an engineering post and a talk),
  Asana (Enzyme to React Testing Library with Codex agents, written in partnership with OpenAI,
  so it counts as a seller's case), Shopify (React Native apps rebuilt natively for iOS and Android, two posts)
  and Bloomberg (Python packaging and C++ builds moved across thousands of repositories, a paper
  with outcome tables). No field reports were open.
- **Mix:** one language move, one framework, one test-framework and one mixed; three engineering
  posts (Zalando's with a talk) and one paper; one author sells or promotes an AI tool the case
  used (Asana).
- **Added:** the four case files; 15 new lessons; a pitfalls section each for UI component
  library moves, cross-platform mobile apps moved to native, and build or packaging moves; a
  Shopify seam and an Asana item under "Any move" in the pitfalls.
- **Rules:** a source written with the tool's vendor counts as `seller-of-tool` (a text search of
  the other cases' sources found no such partnership, so no earlier case changed); units accept
  plurals in "-ies" (repositories, dependencies), and app, application and screen are units.

### Checklist and lessons impact

- **Checklist:** question 2 now asks how late a wrong change first fails (build, tests, or only
  once deployed); question 3 asks how an agent drives an app and how long one test takes;
  question 8 asks for a search of docs and agent instructions that still favour the old stack;
  question 10 asks, when changes land in other teams' code, how many teams own it, whether they
  asked for the move and who carries the deploy risk. New evidence reached questions 2, 3, 5, 7,
  8, 9, 10 and 12; the file was trimmed to stay under its size limit, which reworded questions 1,
  4 and 6. No question was added,
  merged or dropped; no field report was behind any change.
- **New lessons:** PLN-11, PLN-12, TST-11, TST-12, VER-10, VER-11, REV-11, ROL-9, TEM-5, TOL-8,
  TOL-9, TOL-10, CTX-10, OVS-4, MSR-10.
- **Changed lessons:** strength raised for PLN-10 and CTX-3 (to medium), VER-1, REV-9 and OPS-3
  (to strong); reworded PLN-10, CTX-3, REV-9, CST-6 and CST-8; new citations or
  Against lines on PLN-5, PLN-6, PLN-8, TST-8, VER-3, VER-8, REV-2, ROL-1, ROL-3, OPS-1, OPS-6,
  SEC-9, CST-1, CST-4, TEM-4, TOL-4, TOL-6, CTX-1, CTX-2, CTX-4, CTX-5, CTX-6, ORC-1, ORC-2, ORC-6,
  AGF-2, AGF-4, AGF-7, OVS-3, KNW-1, MSR-2 and MSR-8. Ten "Against: None found" lines now
  carry counter-evidence (PLN-8, OPS-1, OPS-3, OPS-6, REV-9, CST-1, TOL-6, CTX-3, CTX-5, CTX-8),
  and ORC-2 gained one in the sceptic pass.
- **By case:**
  - Zalando: questions 7, 8 and 9; lessons TST-11, TEM-5 (new), PLN-6, VER-1, VER-8, CST-1,
    TOL-4, CTX-1 to CTX-6, REV-2, TST-12, AGF-2, AGF-4, AGF-7, KNW-1, MSR-2.
  - Asana: questions 3, 8 and 10; lessons CTX-10 (new), TST-8, REV-9, OPS-1, OPS-3, CST-4,
    CTX-1, CTX-3, CTX-6, CTX-8, ORC-2, ORC-6.
  - Shopify: questions 2, 3, 5 and 10; lessons PLN-11, TST-12, REV-11, TOL-8, OVS-4 (new),
    PLN-5, VER-10, REV-2, ROL-1, OPS-3, TOL-6, CTX-2, ORC-1, ORC-6, KNW-1.
  - Bloomberg: questions 2, 8, 10 and 12; lessons PLN-12, VER-10, VER-11, ROL-9, TOL-9, TOL-10,
    MSR-10 (new), PLN-8, PLN-10, VER-1, VER-3, VER-8, REV-9, ROL-3, OPS-6, SEC-9, CST-8, TEM-4,
    CTX-2, ORC-6, AGF-7, OVS-3, KNW-1, MSR-2, MSR-8.

## 2026-11-13 — first collection

- **Covered:** nine cases from sources published between 2024-05 and 2026-09. Eight are
  migrations done with AI: Slack and Airbnb (Enzyme to React Testing Library), Google (int32 to
  int64 IDs, a paper), Spotify (many library and framework moves by background agents),
  1Password (a Go monolith split, failure-heavy), Bun (Zig to Rust), Intel (C to safe Rust,
  partial) and GitHub (a TypeScript runtime to Rust). One is a contrast case: Uber (JUnit 4 to
  JUnit 5 with rule-based recipes, after an AI attempt failed).
- **Mix:** three language moves, three test-framework moves, one data, one architecture and one
  mixed; eight engineering posts and one paper; five authors sell or promote an AI tool the case
  used, so those cases weigh less (a lesson that rests only on them is never rated strong).
- **Added:** the case files, lessons by aspect drawn from them, the before-you-migrate
  checklist with its pitfalls page, and the generated `index.md`, `lessons/index.md`, `llms.txt`
  and `llms-full.txt`.
- **Checklist impact:** first version; nothing to revisit yet.
