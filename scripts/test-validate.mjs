// SPDX-License-Identifier: MIT
// Broken-copy tests for scripts/validate.mjs: copy the repository's cases, checklist and scripts
// into .test-tmp/ (git-ignored), break one thing per test, and check the validator's exit code.
// Usage: node scripts/test-validate.mjs [--jobs N]   (exit 1 when a test fails; .test-tmp/ is removed)
// The tests run in N worker processes, by default three quarters of the processors, 16 at most; --jobs 1 runs them
// one after the other. This process registers the tests, hands their numbers out one at a time and prints the results
// in the order of this file; each worker loads this same file (--worker) and runs the numbers it is given.
import { cpSync, mkdirSync, readFileSync, readdirSync, rmdirSync, rmSync, writeFileSync, existsSync, appendFileSync } from 'node:fs';
import { once } from 'node:events';
import { availableParallelism } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { fork, spawnSync } from 'node:child_process';
import { ROOT, parseCase, expectedEra, eraText, LOG, logEntries, modelFamily, parseChanges, byteSize } from './lib.mjs';

const TMP = join(ROOT, '.test-tmp');
const [flag, value, ...rest] = process.argv.slice(2);
const WORKER = flag === '--worker';
if (!WORKER && flag !== undefined && (flag !== '--jobs' || !/^[1-9]\d*$/.test(value ?? '') || rest.length)) {
  console.error('Usage: node scripts/test-validate.mjs [--jobs N]   (N: 1 or more)');
  process.exit(2);
}
const JOBS = flag === '--jobs' ? Number(value) : Math.min(16, Math.max(1, Math.floor(availableParallelism() * 0.75)));
const RUN = WORKER ? value : join(TMP, `run-${process.pid}`); // one folder per run, so two runs never share one
const PARTS = ['scripts', 'cases', 'lessons', 'checklist.md', 'pitfalls.md', 'NOTICE.md', 'index.md', 'llms.txt', 'llms-full.txt',
  'README.md', 'CONTRIBUTING.md', 'docs', 'changes', 'LICENSE-CONTENT.md', '.github', 'lychee.toml', 'log.md', 'AGENTS.md',
  'guide', 'corrections.md'];
const ONEPW = '2026-04-20-1password-monolith-refactor.md';
const INTEL = '2026-08-24-intel-ideas-c-to-rust.md';
const BUN = '2026-07-08-bun-zig-to-rust.md';
const tests = [];
const failed = [];

// A fresh copy of the repository; returns its root.
function copy(name) {
  const dir = join(RUN, name);
  for (const p of PARTS) if (existsSync(join(ROOT, p))) cpSync(join(ROOT, p), join(dir, p), { recursive: true });
  return dir;
}
const edit = (file, from, to) => {
  const t = readFileSync(file, 'utf8').replace(/\r\n/g, '\n'); // a Windows checkout may hold CRLF
  if (!t.includes(from)) throw new Error(`test setup: "${from}" not in ${file}`);
  writeFileSync(file, t.replace(from, to));
};
const node = (dir, script, args) => spawnSync(process.execPath, [join(dir, 'scripts', script), ...args], { cwd: dir, encoding: 'utf8' });
const run = (dir, args = []) => node(dir, 'validate.mjs', args);
// expect: 0 (valid), 1 (problems), 2 (usage); `want` (a string, or a list of them) must appear in the output when given.
// `script` runs another script than validate.mjs (build.mjs for the --check tests).
// It only registers the test; a worker runs it.
function test(name, expect, setup, args, want, script = 'validate.mjs') {
  tests.push({ name, expect, setup, args, want, script });
}
// Runs test number i in its own copy; returns its line, and the reason when it failed.
function runTest(i) {
  const { name, expect, setup, args, want, script } = tests[i];
  const dir = copy(String(i + 1));
  let r;
  try { r = node(dir, script, setup(dir) || args || []); } catch (e) {
    return { line: `FAIL ${name} (setup)`, failure: `${name}: ${e.message}` };
  }
  const out = r.stdout + r.stderr;
  const ok = r.status === expect && (!want || [want].flat().every(w => out.includes(w)));
  return { line: `${ok ? 'ok  ' : 'FAIL'} ${name} (exit ${r.status})`,
    failure: ok ? null : `${name}: wanted exit ${expect}${want ? ` with "${want}"` : ''}, got ${r.status}\n${out}` };
}
// Runs every registered test in `jobs` workers; resolves when all workers have ended. A worker that dies fails the
// run, as does a test left without a result, so a crash never reads as a pass.
function runAll(jobs) {
  const results = [];
  let next = 0, printed = 0, live = Math.min(jobs, tests.length);
  return new Promise(resolve => {
    const start = () => {
      const child = fork(fileURLToPath(import.meta.url), ['--worker', RUN], { stdio: ['ignore', 'ignore', 'pipe', 'ipc'] });
      let current = null, finished = false, ended = false, errors = '';
      child.stderr.setEncoding('utf8').on('data', d => { errors += d; });
      const give = () => {
        if (next < tests.length) child.send(current = next++);
        else { current = null; finished = true; child.disconnect(); }
      };
      const end = how => {
        if (ended) return;
        ended = true;
        if (!finished || how !== 'exit code 0') {
          failed.push(`a worker died (${how}) ${current === null ? 'outside a test' : `while running "${tests[current].name}"`}\n${errors}`);
        }
        if (--live) return;
        const missing = tests.filter((_, i) => !results[i]).map(t => t.name);
        if (missing.length) failed.push(`${missing.length} test(s) gave no result:\n${missing.join('\n')}`);
        for (const r of results.slice(printed)) if (r) console.log(r.line); // those after a gap a dead worker left
        resolve(results.filter(Boolean).length);
      };
      child.on('message', r => {
        if (ended) return;
        if (r.ready) return give();
        results[current] = r;
        if (r.failure) failed.push(r.failure);
        while (results[printed]) console.log(results[printed++].line);
        give();
      });
      child.on('error', e => end(e.message));
      // Not the child's own 'close' event: after a disconnect() in a message handler, Node 22 never sends it.
      const closed = once(child.stderr, 'close');
      child.on('exit', (code, signal) => closed.then(() => end(signal ? `signal ${signal}` : `exit code ${code}`)));
    };
    for (let k = live; k > 0; k--) start();
  });
}
// Removes the folders of runs that ended without cleaning up (a killed process); a live run keeps its own.
function removeDeadRuns() {
  for (const name of existsSync(TMP) ? readdirSync(TMP) : []) {
    const pid = name.match(/^run-(\d+)$/)?.[1];
    try { if (pid) { process.kill(Number(pid), 0); continue; } } catch (e) { if (e.code !== 'ESRCH') continue; }
    rmSync(join(TMP, name), { recursive: true, force: true });
  }
}
const caseFile = (dir, f) => join(dir, 'cases', f);
const sourceOf = (dir, f) => readFileSync(caseFile(dir, f), 'utf8').match(/^source_url: (\S+)/m)[1];

test('baseline copy is valid', 0, () => {});

// Digit-led names: "1Password" is a name, "1password" is a number with no unit.
test('digit-led name in lower case is a bare number', 1,
  d => edit(caseFile(d, ONEPW), '1Password used AI agents', '1password used AI agents'), null, 'number "1password" has no unit');

// kind: architecture is allowed (baseline); an unknown kind is not.
test('unknown kind is rejected', 1,
  d => edit(caseFile(d, ONEPW), 'kind: architecture', 'kind: restructuring'), null, 'kind must be one of');

// UNITS: each added unit word passes; a word that is not a unit fails.
const added = ['method', 'task', 'rule', 'instruction', 'zone', 'office', 'symbol', 'project', 'library', 'cent'];
test('added units are accepted', 0, d => {
  const url = sourceOf(d, INTEL);
  appendFileSync(caseFile(d, INTEL), `- Units: ${added.map(w => `7 ${w}s,`).join(' ')} 2 libraries ([source](${url})).\n`);
});
test('a number before a non-unit word fails', 1, d => {
  appendFileSync(caseFile(d, INTEL), `- Units: 7 gizmos ([source](${sourceOf(d, INTEL)})).\n`);
}, null, 'number "7" has no unit');

// Names with numbers: inside a bracket, and the second of a pair after a name.
test('a name inside a bracket and a version pair are not quantities', 0, d => {
  appendFileSync(caseFile(d, INTEL), `- Names: moved from JUnit 4 and 5 to Java 17 or 21 with help from (Claude 2.1) ([source](${sourceOf(d, INTEL)})).\n`);
});
test('a pair with no name before it still needs a unit', 1, d => {
  appendFileSync(caseFile(d, INTEL), `- Pair: between them 4 and 5 were moved ([source](${sourceOf(d, INTEL)})).\n`);
}, null, 'number "4" has no unit');

// --cases-dir: a staged case outside cases/ links to published cases.
const stage = d => { mkdirSync(join(d, 'staged')); cpSync(caseFile(d, BUN), join(d, 'staged', BUN)); rmSync(caseFile(d, BUN)); return join(d, 'staged', BUN); };
test('staged case without --cases-dir has broken links', 1, d => [stage(d)], null, 'broken link');
test('staged case with --cases-dir is valid', 0, d => ['--cases-dir', join(d, 'cases'), stage(d)]);
test('staged case with --cases-dir still catches a missing case', 1, d => {
  const p = stage(d);
  edit(p, '(2026-09-16-github-copilot-runtime-rust.md)', '(2026-09-16-no-such-case.md)');
  return ['--cases-dir', join(d, 'cases'), p];
}, null, 'broken link 2026-09-16-no-such-case.md');
test('--cases-dir needs a folder', 2, d => ['--cases-dir', join(d, 'nowhere'), caseFile(d, BUN)]);

// Sizes (docs/maintaining.md "Sizes and format limits"): no byte cap fails; the validator reports each
// file's bytes and its growth since the sizes the previous log entry's changes file recorded.
const prevSizes = () => {
  const e = logEntries(readFileSync(LOG, 'utf8'))[1];
  return parseChanges(readFileSync(join(ROOT, 'changes', `${e.slug}.md`), 'utf8')).sizes;
};
const fmt = n => n.toLocaleString('en-US');
const grown = (rel, add) => {
  const now = byteSize(readFileSync(join(ROOT, rel), 'utf8')) + Buffer.byteLength(add), d = now - prevSizes().get(rel);
  return `  ${rel} ${fmt(now)} (${d >= 0 ? '+' : '-'}${fmt(Math.abs(d))})`;
};
const PAD = {
  'checklist.md': `\n${'Padding words for the size test. '.repeat(700)}\n`, 'lessons/review.md': `\n[pad]: ../index.md${' '.repeat(21000)}\n`,
  'lessons/index.md': `\n${' '.repeat(13000)}\n`, 'llms.txt': `\n${' '.repeat(21000)}\n`, 'AGENTS.md': `\n${' '.repeat(9000)}\n`,
};
test('files past the old byte caps pass, and the report shows each one\'s growth', 0,
  d => { for (const [rel, add] of Object.entries(PAD)) appendFileSync(join(d, rel), add); }, null,
  ['a report, never a failure; growth since', ...Object.entries(PAD).map(([rel, add]) => grown(rel, add))]);
test('a previous entry with no recorded sizes is reported as such', 0, d => {
  const e = logEntries(readFileSync(join(d, 'log.md'), 'utf8'))[1];
  const f = join(d, 'changes', `${e.slug}.md`);
  writeFileSync(f, readFileSync(f, 'utf8').replace(/\r\n/g, '\n').split('## Sizes after this entry')[0]);
}, null, 'recorded no sizes');
test('a changed AGENTS.md puts the newest changes file out of date', 1,
  d => { appendFileSync(join(d, 'AGENTS.md'), '\nOne more line.\n'); return ['--check']; }, null, 'out of date: changes/', 'build.mjs');
test('a long summary paragraph is a note, not a failure', 0, d => {
  const c = parseCase(caseFile(d, BUN));
  edit(caseFile(d, BUN), `# ${c.meta.title}\n\n`, `# ${c.meta.title}\n\n${'Extra words here. '.repeat(55)}`);
}, null, 'summary paragraph has');

// checklist.md: reference links, every question cites a case.
test('checklist with CRLF line ends measures as LF', 0, d => {
  const p = join(d, 'checklist.md');
  writeFileSync(p, readFileSync(p, 'utf8').replace(/\r?\n/g, '\r\n'));
});
test('checklist reference to a missing case fails', 1,
  d => edit(join(d, 'checklist.md'), '[Bun]: cases/2026-07-08-bun-zig-to-rust.md', '[Bun]: cases/2026-07-08-bun-missing.md'), null, 'broken link cases/2026-07-08-bun-missing.md');
test('checklist question with no lesson fails', 1,
  d => edit(join(d, 'checklist.md'), '   Lessons: PLN-7, PLN-8, PLN-9, SEC-7.\n', ''), null, 'cites no lesson');
test('checklist citing an unknown lesson fails', 1,
  d => edit(join(d, 'checklist.md'), 'Lessons: PLN-7, PLN-8,', 'Lessons: PLN-7, PLN-99,'), null, 'cites lesson PLN-99, which no lesson page holds');
test('a model name outside "Lessons:" is not a lesson ID', 0,
  d => edit(join(d, 'checklist.md'), 'as numbers where possible.\n', 'as numbers where possible; GPT-5 is a model name.\n'));
test('a model name on a line after "Lessons:" is not a lesson ID', 0,
  d => edit(join(d, 'checklist.md'), '   Lessons: PLN-7, PLN-8, PLN-9, SEC-7.\n', '   Lessons: PLN-7, PLN-8, PLN-9, SEC-7.\n   Note: GPT-5 and SHA-256 are not lessons.\n'));

// Lessons (docs/lesson-rules.md "Lessons"): one broken copy per rule.
const L = (d, page) => join(d, 'lessons', `${page}.md`);
const REV1 = '- **REV-1** [stated] '; // the lesson's start, so the tests survive a rewording
test('lesson with an unknown tag fails', 1,
  d => edit(L(d, 'review'), '- **REV-1** [stated]', '- **REV-1** [maybe]'), null, 'REV-1: tag must be [stated] or [ours]');
test('lesson text over 200 characters fails', 1,
  d => edit(L(d, 'review'), REV1, `${REV1}${'and then some more words '.repeat(8)}`), null, ['REV-1: lesson text must be one line of 1 to 200 characters', 'never drop a qualifier to fit']);
test('lesson text with a number fails', 1,
  d => edit(L(d, 'review'), REV1, `${REV1}In 3 changes, `), null, 'REV-1: lesson text holds a number');
test('duplicate lesson ID fails', 1,
  d => edit(L(d, 'review'), '- **REV-2** [stated]', '- **REV-1** [stated]'), null, 'REV-1 is used twice');
test('lesson ID with the wrong prefix for its page fails', 1,
  d => edit(L(d, 'review'), '- **REV-2** [stated]', '- **TST-99** [stated]'), null, 'prefix TST already belongs to lessons/testing.md');
test('malformed lesson ID fails', 1,
  d => edit(L(d, 'review'), '- **REV-2** [stated]', '- **REV-02** [stated]'), null, 'must be three capital letters');
test('lesson without "Against" fails', 1, d => {
  const p = L(d, 'review');
  writeFileSync(p, readFileSync(p, 'utf8').replace(/\n {2}- Against: [^\n]*/, ''));
}, null, 'REV-1: sub-items must be, in order');
test('lesson sub-items out of order fails', 1, d => {
  const p = L(d, 'review');
  writeFileSync(p, readFileSync(p, 'utf8').replace(/(\n {2}- Cases: [^\n]*)(\n {2}- Against: [^\n]*)/, '$2$1'));
}, null, 'REV-1: sub-items must be, in order');
test('unknown sub-item fails', 1,
  d => edit(L(d, 'review'), '  - Against: None found.\n', '  - Against: None found.\n  - Note: an extra line.\n'), null, 'sub-items must be, in order');
test('bad oracle value fails', 1,
  d => edit(L(d, 'review'), 'Old system as oracle: partly. Depends', 'Old system as oracle: maybe. Depends'), null, 'REV-1: oracle must be one of');
test('bad strength value fails', 1,
  d => edit(L(d, 'review'), 'ability: partly. Strength: medium. Era: 2026;', 'ability: partly. Strength: huge. Era: 2026;'), null, 'REV-1: strength must be one of');
// "Depends on model ability" and the Era (docs/lesson-rules.md "Lessons").
test('bad model-ability value fails', 1,
  d => edit(L(d, 'review'), 'Depends on model ability: partly. Strength: medium. Era: 2026;', 'Depends on model ability: maybe. Strength: medium. Era: 2026;'),
  null, 'REV-1: "Depends on model ability" must be one of');
test('lesson without the model-ability tag fails', 1,
  d => edit(L(d, 'review'), 'Old system as oracle: partly. Depends on model ability: partly. Strength', 'Old system as oracle: partly. Strength'),
  null, 'REV-1: write "Old system as oracle:');
test('Era in free form fails', 1, d => {
  const p = L(d, 'review');
  writeFileSync(p, readFileSync(p, 'utf8').replace(/(\*\*REV-1\*\*[^\n]*\n[^\n]*Era: )[^\n]*/, '$1all model eras.'));
}, null, 'REV-1: write the Era as "YYYY" or "YYYY–YYYY"');
test('Era whose years do not match its cases fails', 1,
  d => edit(L(d, 'review'), 'Strength: medium. Era: 2026; newest: Claude Opus 5.x.', 'Strength: medium. Era: 2025–2026; newest: Claude Opus 5.x.'),
  null, 'REV-1: the Era must give the years and the newest model family of the cases in "Cases": "Era: 2026; newest: Claude Opus 5.x."');
test('Era naming another family than the newest fails', 1,
  d => edit(L(d, 'review'), 'Strength: medium. Era: 2026; newest: Claude Opus 5.x.', 'Strength: medium. Era: 2026; newest: Claude Opus 4.x.'),
  null, 'REV-1: the Era must give the years and the newest model family');
test('Era in the old long form (every model) fails', 1,
  d => edit(L(d, 'review'), 'Era: 2026; newest: Claude Opus 5.x.', 'Era: 2026; models: Claude Opus 4.8, Claude Opus 5.'),
  null, 'REV-1: write the Era as "YYYY" or "YYYY–YYYY" (en dash), then "; newest: "');
// The newest family: the most recent cited case that names a model; its highest version on several.
const metaOf = f => parseCase(join(ROOT, 'cases', f)).meta;
for (const [names, want] of [
  [['2024-05-22-slack-enzyme-to-rtl.md', BUN], '2024–2026; newest: Claude Fable 5.x'], // Bun is the newer case
  [[BUN, '2026-09-16-github-copilot-runtime-rust.md'], '2026; newest: Claude Opus 5.x'], // Opus 4.8 and 5 listed: 5; a tie with GPT-5.x keeps the first listed
  [['2026-10-07-ping-tsgo-to-rust.md'], '2026; newest: GPT-6.x'],
  [['2025-04-01-airbnb-enzyme-to-rtl.md', ONEPW], '2024–2026; newest: unstated'], // no case names a model
]) {
  const got = eraText(expectedEra(names.map(metaOf)));
  const ok = got === want;
  console.log(`${ok ? 'ok  ' : 'FAIL'} expectedEra of ${names.join(' + ')}`);
  if (!ok) failed.push(`expectedEra of ${names.join(' + ')}: wanted "${want}", got "${got}"`);
}
// Sceptic notes live in the private archive; the page keeps only the tag they changed.
test('a "Sceptic:" line on a lesson page fails', 1,
  d => edit(L(d, 'review'), '  - Against: None found.\n', '  - Against: None found.\n  - Sceptic: tag kept.\n'), null, 'a "Sceptic:" line belongs in the private archive');
test('"Cases" with no link fails', 1, d => {
  const p = L(d, 'review');
  writeFileSync(p, readFileSync(p, 'utf8').replace(/\n {2}- Cases: [^\n]*/, '\n  - Cases: Bun, GitHub.'));
}, null, 'REV-1: "Cases" needs at least one link');
test('lesson link to a missing case fails', 1,
  d => edit(L(d, 'review'), '[bun-checked]: ../cases/2026-07-08-bun-zig-to-rust.md#how-it-was-checked', '[bun-checked]: ../cases/2026-07-08-bun-gone.md#how-it-was-checked'), null, 'case not found: 2026-07-08-bun-gone.md');
test('lesson link to a missing case section fails', 1,
  d => edit(L(d, 'review'), '[bun-checked]: ../cases/2026-07-08-bun-zig-to-rust.md#how-it-was-checked', '[bun-checked]: ../cases/2026-07-08-bun-zig-to-rust.md#how-it-was-tested'), null, 'no section #how-it-was-tested');
test('lesson link to a case with no section fails', 1,
  d => edit(L(d, 'review'), '[bun-checked]: ../cases/2026-07-08-bun-zig-to-rust.md#how-it-was-checked', '[bun-checked]: ../cases/2026-07-08-bun-zig-to-rust.md'), null, 'link must go to a case section');
test('"Against" link to a missing section fails', 1,
  d => edit(L(d, 'review'), '[bun-wrong]: ../cases/2026-07-08-bun-zig-to-rust.md#what-went-wrong', '[bun-wrong]: ../cases/2026-07-08-bun-zig-to-rust.md#what-failed'), null, 'Against: no section #what-failed');
test('undefined reference label fails', 1,
  d => edit(L(d, 'review'), '[Bun: how it was checked][bun-checked], [Bun: what worked]', '[Bun: how it was checked][bun-nowhere], [Bun: what worked]'), null, 'has no reference definition');
test('"Related view" to another site fails', 1,
  d => edit(L(d, 'review'), '[k-llm-council-anonymous-peer-review]: https://github.com/ntroccoli/karpathy-ideas/blob/main/ideas/', '[k-llm-council-anonymous-peer-review]: https://example.com/ideas/'), null, '"Related view" links one idea file');
test('"Related view" without agrees or contradicts fails', 1,
  d => edit(L(d, 'review'), '[k-llm-council-anonymous-peer-review], agrees.', '[k-llm-council-anonymous-peer-review], related.'), null, 'ends with ", agrees." or ", contradicts: why."');
test('"Against" with a near-miss "Disagree" fails', 1,
  d => edit(L(d, 'review'), '  - Against: Disagree: at Slack', '  - Against: Disagrees: at Slack'), null, 'start a split with "Against: Disagree: ..."');
test('lesson page without an intro fails', 1,
  d => edit(L(d, 'review'), 'How agent-written changes were reviewed, by agents and by people.\n\n', ''), null, 'needs a one-paragraph intro');
test('lesson page without the evidence note fails', 1,
  d => edit(L(d, 'review'), 'Evidence base: every lesson here comes from', 'Evidence: every lesson here comes from'), null, 'needs the evidence note');
test('AGENTS.md pointing to a missing docs file fails', 1,
  d => edit(join(d, 'AGENTS.md'), '(docs/lesson-rules.md)', '(docs/lesson-rule.md)'), null, 'link to docs/lesson-rule.md does not resolve');
// One fixture per label word: in a shared sentence the other word, within three words, would pass the number.
test('a number after day is a label, not a quantity', 0,
  d => edit(join(d, 'cases', BUN), '\n## What worked\n', '\n## What worked\n\n- On day 5 the port ran ([source](https://bun.com/blog/bun-in-rust)).\n'), [join('cases', BUN)]);
test('a number after week is a label, not a quantity', 0,
  d => edit(join(d, 'cases', BUN), '\n## What worked\n', '\n## What worked\n\n- In week 2 the port ran ([source](https://bun.com/blog/bun-in-rust)).\n'), [join('cases', BUN)]);
test('bare number in a lesson sub-item fails', 1,
  d => edit(L(d, 'review'), '  - Against: None found.\n', '  - Against: None found in 7 gizmos.\n'), null, 'number "7" has no unit');
test('long quote in a lesson page fails', 1,
  d => edit(L(d, 'review'), '  - Against: None found.\n', '  - Against: None found; "these words are copied from the source".\n'), null, 'quoted span over four words');
test('stray line in a lesson list fails', 1,
  d => edit(L(d, 'review'), '  - Against: None found.\n', '  - Against: None found.\nA loose paragraph.\n'), null, 'not a lesson, a sub-item or a reference definition');
test('lesson page not in LESSON_PAGES fails', 1,
  d => cpSync(L(d, 'team'), L(d, 'extra')), null, 'lessons/extra.md: not listed in LESSON_PAGES');
test('lesson page in LESSON_PAGES but missing fails', 1,
  d => rmSync(L(d, 'team')), null, 'lessons/team.md: listed in LESSON_PAGES but missing');
test('a case that no lesson and no question cites fails', 1, d => {
  const c = caseFile(d, BUN);
  cpSync(c, caseFile(d, '2026-07-09-bun-copy.md'));
  edit(caseFile(d, '2026-07-09-bun-copy.md'), 'date: 2026-07-08', 'date: 2026-07-09');
}, null, '2026-07-09-bun-copy.md: no lesson and no checklist question cites this case');

// A [stated] lesson that cites only "Practices to copy" rests on a [stated] practice line.
const SPO = '2025-11-06-spotify-honk.md';
const SPO_ASK = '- [stated] Ask the agent after each session what its prompt was missing.';
test('[stated] lesson resting only on an [ours] practice fails', 1,
  d => edit(caseFile(d, SPO), SPO_ASK, SPO_ASK.replace('[stated]', '[ours]')), null,
  'CTX-7: [stated] but "Cases" links only "Practices to copy"');
test('[ours] lesson resting only on an [ours] practice passes', 0, d => {
  edit(caseFile(d, SPO), SPO_ASK, SPO_ASK.replace('[stated]', '[ours]'));
  edit(L(d, 'context'), '- **CTX-7** [stated]', '- **CTX-7** [ours]');
});
// Each practice link names the one practice line it rests on, in "Cases" and in "Against".
test('practice link without the practice it rests on fails', 1,
  d => edit(L(d, 'context'), '[spo-practices] (practice: "what its prompt")', '[spo-practices]'), null,
  'CTX-7 Cases: after "Spotify: practices to copy" name the practice line it rests on');
test('practice words found in no practice line fail', 1,
  d => edit(L(d, 'context'), '(practice: "what its prompt")', '(practice: "what its context")'), null,
  'CTX-7 Cases: practice "what its context" is in 0 practice lines');
test('practice words found in two practice lines fail', 1,
  d => edit(L(d, 'context'), '(practice: "what its prompt")', '(practice: "the agent")'), null,
  'CTX-7 Cases: practice "the agent" is in');
test('practice words matching only inside a longer word fail', 1,
  d => edit(L(d, 'context'), '(practice: "what its prompt")', '(practice: "what its promp")'), null,
  'CTX-7 Cases: practice "what its promp" is in 0 practice lines');
test('practice words over four words fail as a quote', 1,
  d => edit(L(d, 'context'), '(practice: "what its prompt")', '(practice: "what its prompt was missing")'), null,
  'quoted span over four words');
test('practice link in "Against" names its practice too', 1,
  d => edit(L(d, 'verification'), '[bun-practices] (practice: "fix the workflow prompt")', '[bun-practices]'), null,
  'VER-3 Against: after "Bun" name the practice line it rests on');

// from_languages: an inline list of names from LANGUAGES (scripts/lib.mjs).
test('from_languages missing fails', 1,
  d => edit(caseFile(d, BUN), 'from_languages: [Zig]\n', ''), null, 'missing key "from_languages"');
test('from_languages with an unknown language fails', 1,
  d => edit(caseFile(d, BUN), 'from_languages: [Zig]', 'from_languages: [zig]'), null, 'from_languages: "zig" is not in LANGUAGES');
test('from_languages listing a language twice fails', 1,
  d => edit(caseFile(d, BUN), 'from_languages: [Zig]', 'from_languages: [Zig, Zig]'), null, 'from_languages: a language is listed twice');
test('from_languages mixing unstated and a language fails', 1,
  d => edit(caseFile(d, BUN), 'from_languages: [Zig]', 'from_languages: [Zig, unstated]'), null, 'from_languages: [unstated] stands alone');
test('from_languages: [unstated] passes', 0,
  d => edit(caseFile(d, BUN), 'from_languages: [Zig]', 'from_languages: [unstated]'));

// Strength ceiling: the cases behind a lesson cap its strength. The tests add a fixture lesson
// (TEM-99) citing chosen cases, so they do not hang on the live cases behind real lessons, which
// change as cases arrive.
const FIXTURE_CASES = {
  airbnb: '2025-04-01-airbnb-enzyme-to-rtl.md', // user-of-tool, assertion-only
  bun: BUN, // seller-of-tool, shown-in-source
  github: '2026-09-16-github-copilot-runtime-rust.md', // seller-of-tool, shown-in-source
  slack: '2024-05-22-slack-enzyme-to-rtl.md', // user-of-tool, shown-in-source
  uber: '2026-04-07-uber-junit4-to-junit5.md', // contrast case (ai_share: little), user-of-tool
};
// The fixture's Era is computed from the cases it cites, so these tests test the strength alone.
const fixture = (strength, names, model = 'no') => d => {
  const f = L(d, 'team');
  const t = readFileSync(f, 'utf8').replace(/\r\n/g, '\n');
  const cites = names.map(k => `[Fixture ${k}][fx-${k}]`).join(', ');
  const era = eraText(expectedEra(names.map(k => parseCase(caseFile(d, FIXTURE_CASES[k])).meta)));
  const lesson = `- **TEM-99** [ours] A fixture lesson for the strength tests.\n`
    + `  - Old system as oracle: no. Depends on model ability: ${model}. Strength: ${strength}. Era: ${era}.\n`
    + `  - Cases: ${cites}.\n  - Against: None found.\n`;
  const refs = names.map(k => `[fx-${k}]: ../cases/${FIXTURE_CASES[k]}#what-went-wrong`).join('\n');
  const i = t.search(/^\[[a-z0-9-]+\]: /m); // the first reference definition; the lessons end before it
  if (i < 0) throw new Error('test setup: lessons/team.md has no reference definitions');
  writeFileSync(f, `${t.slice(0, i).replace(/\n+$/, '\n')}${lesson}\n${t.slice(i).replace(/\n*$/, '\n')}${refs}\n`);
  // The fixture is a new lesson: the newest log entry names it, as the validator asks.
  const log = join(d, 'log.md');
  writeFileSync(log, readFileSync(log, 'utf8').replace(/^(- \*\*New lessons:\*\* )none\.$|^(- \*\*New lessons:\*\* [^\n]*?)\.$/m,
    (_, none, list) => none ? `${none}TEM-99.` : `${list}, TEM-99.`));
};
test('fixture lesson at its ceiling passes', 0, fixture('weak', ['airbnb']));
test('medium on one assertion-only case fails', 1, fixture('medium', ['airbnb']),
  null, 'TEM-99: strength medium needs more evidence; its cases allow at most weak');
test('strong on cases only from sellers of the tool fails', 1, fixture('strong', ['bun', 'github']),
  null, 'TEM-99: strength strong needs more evidence; its cases allow at most medium');
test('strong on two cases, one not from a seller, passes', 0, fixture('strong', ['bun', 'airbnb']));
test('a contrast case does not raise a lesson to strong', 1, fixture('strong', ['bun', 'github', 'uber']),
  null, 'TEM-99: strength strong needs more evidence; its cases allow at most medium');
test('one case that shows its data, not from a seller, allows strong', 0, fixture('strong', ['slack']));
test('fixture Era years that miss a cited case fail', 1, d => {
  fixture('strong', ['bun', 'slack'])(d);
  const p = L(d, 'team');
  writeFileSync(p, readFileSync(p, 'utf8').replace(/(\*\*TEM-99\*\*[^\n]*\n[^\n]*Era: )2024–2026;/, '$12026;'));
}, null, 'TEM-99: the Era must give the years and the newest model family of the cases in "Cases": "Era: 2024–2026; newest: Claude Fable 5.x."');

// "May be outdated" (build.mjs): a lesson tagged yes for model ability whose most recent case is more than
// OUTDATED_MONTHS old at the reference date. Bun is dated 2026-07-08 (work 2026-05); --today fixes the date.
const outdatedRun = (model, today) => d => {
  fixture('medium', ['bun'], model)(d);
  const r = node(d, 'build.mjs', ['--today', today]);
  if (r.status !== 0) throw new Error(r.stdout + r.stderr);
  return generated(d);
};
const generated = d => Object.fromEntries([['index', 'lessons/index.md'], ['llms', 'llms.txt'], ['evidence', 'lessons/evidence.md']]
  .map(([k, f]) => [k, readFileSync(join(d, f), 'utf8')]));
const marked = o => /^- \*\*TEM-99\*\*[^\n]*; may be outdated\. Cases:/m.test(o.evidence) && /Marked now: [^\n]*TEM-99/.test(o.llms)
  && /^## May be outdated\n(?:(?!## )[^\n]*\n)*- \*\*TEM-99\*\*/m.test(o.index);
test('a model-dependent lesson with an old newest case is marked may be outdated', 0, d => {
  if (!marked(outdatedRun('yes', '2027-07-09')(d))) throw new Error('TEM-99 not marked in lessons/index.md and llms.txt');
  return ['--check', '--today', '2027-07-09'];
}, null, null, 'build.mjs');
test('a model-dependent lesson with a recent case is not marked', 0, d => {
  if (marked(outdatedRun('yes', '2027-07-07')(d))) throw new Error('TEM-99 marked although its case is under a year old');
});
test('a lesson tagged partly is never marked', 0, d => {
  if (marked(outdatedRun('partly', '2030-01-01')(d))) throw new Error('TEM-99 marked although not tagged yes');
});
// Without --today the reference date is the newest log.md entry, never the clock.
const newLogEntry = (d, date) => edit(join(d, 'log.md'), '\n## ', `\n## ${date} — a test update\n\n- A test entry.\n\n## `);
test('the reference date is the newest log entry', 0, d => {
  fixture('medium', ['bun'], 'yes')(d);
  newLogEntry(d, '2027-07-09');
  node(d, 'build.mjs', []);
  const o = generated(d);
  if (!marked(o)) throw new Error('TEM-99 not marked at the log date 2027-07-09');
  return ['--check'];
}, null, null, 'build.mjs');
test('build --check fails after a new log entry moves a lesson past the line, until rebuilt', 1, d => {
  fixture('medium', ['bun'], 'yes')(d);
  newLogEntry(d, '2027-07-07');
  node(d, 'build.mjs', []);
  newLogEntry(d, '2027-07-09');
  return ['--check'];
}, null, 'lessons/index.md', 'build.mjs');
test('build refuses a log.md without a dated entry', 1,
  d => { writeFileSync(join(d, 'log.md'), '# Update log\n'); return []; }, null, 'log.md needs an entry', 'build.mjs');
test('build refuses a bad --today', 2, () => ['--today', 'tomorrow'], null, '--today takes a date', 'build.mjs');

// build.mjs --check: generated files must match the sources.
test('build --check passes on the repository', 0, () => ['--check'], null, null, 'build.mjs');
test('build --check fails after hand-editing llms.txt', 1,
  d => { appendFileSync(join(d, 'llms.txt'), '\nA hand edit.\n'); return ['--check']; }, null, 'out of date: llms.txt', 'build.mjs');
test('build --check fails after a lesson change without a rebuild', 1,
  d => { edit(L(d, 'review'), '- **REV-2** [stated]', '- **REV-2** [ours]'); return ['--check']; }, null, 'lessons/index.md', 'build.mjs');
test('build refuses a case that does not parse', 1,
  d => { edit(caseFile(d, BUN), 'kind: language\n', 'kind language\n'); return []; }, null, 'cannot build', 'build.mjs');
test('build refuses a lesson without its oracle line', 1,
  d => {
    const p = L(d, 'review');
    writeFileSync(p, readFileSync(p, 'utf8').replace(/\n {2}- Old system as oracle: [^\n]*(?=\n {2}- Cases: \[GitHub: who did what\])/, ''));
    return [];
  }, null, 'REV-2: no "Old system as oracle" line', 'build.mjs');
test('build --check fails after a from_languages change (index.md "Moves covered")', 1,
  d => { edit(caseFile(d, INTEL), 'from_languages: [C]', 'from_languages: [C, Python]'); return ['--check']; }, null, 'out of date: index.md', 'build.mjs');
test('llms-full.txt carries each reference definition once', 0, d => {
  node(d, 'build.mjs', []);
  const defs = readFileSync(join(d, 'llms-full.txt'), 'utf8').match(/^\[[^\]]+\]:/gm) || [];
  const dup = defs.filter((x, i) => defs.indexOf(x) !== i);
  if (!defs.length || dup.length) throw new Error(`definitions: ${defs.length}, repeated: ${dup.join(' ')}`);
  return ['--check'];
}, null, null, 'build.mjs');
test('build --check fails after hand-editing lessons/index.md', 1,
  d => { appendFileSync(join(d, 'lessons', 'index.md'), '\nA hand edit.\n'); return ['--check']; }, null, 'out of date: lessons/index.md', 'build.mjs');

// lessons/evidence.md: one line per lesson, with tags, strength, cases and the cases its Against cites.
const evidenceOf = d => { node(d, 'build.mjs', []); return readFileSync(join(d, 'lessons', 'evidence.md'), 'utf8'); };
test('evidence.md has one line per lesson', 0, d => {
  const lessons = readdirSync(join(d, 'lessons')).filter(f => !['index.md', 'evidence.md'].includes(f))
    .reduce((s, f) => s + (readFileSync(join(d, 'lessons', f), 'utf8').match(/^- \*\*[A-Z]{3}-\d+\*\*/gm) || []).length, 0);
  const lines = (evidenceOf(d).match(/^- \*\*[A-Z]{3}-\d+\*\*/gm) || []).length;
  if (!lessons || lines !== lessons) throw new Error(`evidence.md: ${lines} lines for ${lessons} lessons`);
  return ['--check'];
}, null, null, 'build.mjs');
test('evidence.md gives a lesson its tags, cases and "none found"', 0, d => {
  fixture('strong', ['bun', 'slack'])(d);
  const line = evidenceOf(d).match(/^- \*\*TEM-99\*\*.*$/m)?.[0] || '';
  if (!line.endsWith('Oracle no; model no; strong. Cases: Bun, Slack. Against: none found.')) throw new Error(`line: ${line}`);
  return ['--check'];
}, null, null, 'build.mjs');
test('evidence.md shortens a Disagree line to its case names', 0, d => {
  fixture('strong', ['bun', 'slack'])(d);
  edit(L(d, 'team'), '[fx-slack].\n  - Against: None found.\n', '[fx-slack].\n  - Against: Disagree: Airbnb saw otherwise ([Fixture airbnb][fx-airbnb]).\n');
  appendFileSync(L(d, 'team'), `[fx-airbnb]: ../cases/${FIXTURE_CASES.airbnb}#what-went-wrong\n`);
  const line = evidenceOf(d).match(/^- \*\*TEM-99\*\*.*$/m)?.[0] || '';
  if (!line.endsWith('Against: disagree: Airbnb.')) throw new Error(`line: ${line}`);
  return ['--check'];
}, null, null, 'build.mjs');
// modelFamily: a name the source writes two ways lands in one family; GPT chat names stay GPT.
// Kimi's K before the version, Gemma, Hunyuan, Doubao and Seed (taken from ai-interfaces, 2026-11-15).
for (const [name, want] of [['GPT-5.3 Codex', 'OpenAI Codex 5.x'], ['Codex 5.3', 'OpenAI Codex 5.x'], ['GPT-5.3', 'GPT-5.x'], ['GPT-4o', 'GPT-4o'],
  ['Kimi K2.6', 'Kimi K2.x'], ['Kimi', 'Kimi (version unstated)'], ['Gemma 4 (31B)', 'Gemma 4.x'], ['Hunyuan-T1', 'Hunyuan (version unstated)'],
  ['Doubao 1.5 Pro', 'Doubao 1.x'], ['Seed-Coder 8B', 'Seed (version unstated)'], ['Qwen2.5-Coder', 'Qwen 2.x'], ['Seedance', undefined]]) {
  const got = modelFamily(name), ok = got === want;
  console.log(`${ok ? 'ok  ' : 'FAIL'} modelFamily("${name}") is ${want}`);
  if (!ok) failed.push(`modelFamily("${name}"): wanted ${want}, got ${got}`);
}
// "By model": families with the same newest case and the same lessons share one row, so no two rows match.
test('"By model" rows never repeat a newest case with the same lessons', 0, d => {
  const rows = (generated(d).index.split(/^## By model$/m)[1]?.split(/^## /m)[0].match(/^\| (?!Model family|---).*$/gm) || [])
    .map(r => r.split(' | ').slice(2).join(' | '));
  if (rows.length < 2 || new Set(rows).size !== rows.length) throw new Error(`rows: ${rows.length}, distinct: ${new Set(rows).size}`);
});
// One agent route (llms.txt, then evidence.md, then a page): no other short file lists every lesson.
test('lessons/index.md and llms.txt do not list every lesson', 0, d => {
  const o = generated(d);
  const total = (o.evidence.match(/^- \*\*[A-Z]{3}-\d+\*\*/gm) || []).length;
  const inIndex = (o.index.match(/^- \*\*[A-Z]{3}-\d+\*\*/gm) || []).length, inLlms = (o.llms.match(/\*\*[A-Z]{3}-\d+\*\*/g) || []).length;
  if (!total || inIndex >= total / 2 || inLlms) throw new Error(`lesson lines: index ${inIndex}, llms.txt ${inLlms}, of ${total}`);
});
test('build --check fails after hand-editing lessons/evidence.md', 1,
  d => { appendFileSync(join(d, 'lessons', 'evidence.md'), '\nA hand edit.\n'); return ['--check']; }, null, 'out of date: lessons/evidence.md', 'build.mjs');
test('a stray page in lessons/ still fails although evidence.md is skipped', 1,
  d => writeFileSync(join(d, 'lessons', 'stray.md'), '# Stray\n'), null, 'lessons/stray.md: not listed in LESSON_PAGES');

// Synced hand-written files: one repository slug, README's generated blocks.
const rename = d => edit(join(d, 'scripts', 'lib.mjs'), 'export const REPO_SLUGS = [', "export const REPO_SLUGS = ['someone/new-name', ");
test('build --check fails after a repository rename until rebuilt', 1,
  d => { rename(d); return ['--check']; }, null, 'lychee.toml', 'build.mjs');
test('a rebuild after a rename rewrites the old name and leaves other URLs', 0, d => {
  rename(d);
  edit(join(d, 'CONTRIBUTING.md'), 'Thanks for helping', 'See https://github.com/other/repo. Thanks for helping');
  node(d, 'build.mjs', []);
  const t = readFileSync(join(d, 'CONTRIBUTING.md'), 'utf8');
  if (t.includes('ntroccoli/ai-migrations') || !t.includes('someone/new-name/issues') || !t.includes('github.com/other/repo')) {
    throw new Error('rename not applied as expected');
  }
  return ['--check'];
}, null, null, 'build.mjs');
test('build --check fails after hand-editing the README disclosure', 1,
  d => { edit(join(d, 'README.md'), 'Disclosure: the cases', 'Disclosure: some cases'); return ['--check']; }, null, 'out of date: README.md', 'build.mjs');
test('build refuses a README without its block markers', 1,
  d => { edit(join(d, 'README.md'), '<!-- /contents -->', ''); return []; }, null, 'needs the markers', 'build.mjs');

// log.md: every entry but the oldest lists its new and changed lesson IDs, so a revisit can read only those.
const LOG_NEW = '- **New lessons:** AGF-9, CTX-11, KNW-4, OVS-5.';
test('a log entry without its impact part fails', 1,
  d => newLogEntry(d, '2026-11-15'), null, '2026-11-15 — a test update: needs a "### Checklist and lessons impact" part');
test('a log entry whose impact part lacks "New lessons" fails', 1,
  d => edit(join(d, 'log.md'), LOG_NEW, '- **Fresh lessons:** AGF-9.'), null, 'needs a "- **New lessons:**" line');
test('a log entry naming a lesson that does not exist fails', 1,
  d => edit(join(d, 'log.md'), LOG_NEW, '- **New lessons:** AGF-99.'), null, '"New lessons" names AGF-99, which no lesson page has');
test('a log entry with an empty "New lessons" line fails', 1,
  d => edit(join(d, 'log.md'), LOG_NEW, '- **New lessons:** to come.'), null, '"New lessons" names no lesson ID; write none');
test('a log entry that leaves out a lesson its changes file adds fails', 1,
  d => edit(join(d, 'log.md'), LOG_NEW, '- **New lessons:** AGF-9, CTX-11, KNW-4.'), null, 'the impact part misses OVS-5 (listed in changes/2026-11-14-second-update.md)');

// changes/<entry>.md: generated for the newest log entry from the previous entry's frozen state.
const SLUG = '2027-01-10-a-test-update';
const changes = (d, slug = SLUG) => readFileSync(join(d, 'changes', `${slug}.md`), 'utf8');
const impactEntry = (d, { checklist = 'no question changed', added = 'none', changed = 'none' } = {}) =>
  edit(join(d, 'log.md'), '\n## ', `\n## 2027-01-10 — a test update\n\n- A test entry.\n\n### Checklist and lessons impact\n\n` +
    `- **Checklist:** ${checklist}.\n- **New lessons:** ${added}.\n- **Changed lessons:** ${changed}.\n\n## `);
test('a new log entry with nothing changed gets an empty changes file and passes', 0, d => {
  impactEntry(d); node(d, 'build.mjs', []);
  if (!/- Added lessons: none\n- Changed lessons: none\n/.test(changes(d))) throw new Error(changes(d).slice(0, 600));
});
test('a lesson changed after the newest entry is listed, and the entry must name it', 1, d => {
  impactEntry(d); edit(L(d, 'review'), '- **REV-2** [stated]', '- **REV-2** [ours]'); node(d, 'build.mjs', []);
  if (!/^- Changed lessons: REV-2$/m.test(changes(d))) throw new Error(changes(d).slice(0, 600));
}, null, 'a test update: the impact part misses REV-2');
test('naming the changed lesson in the entry passes', 0, d => {
  impactEntry(d, { changed: 'REV-2 (tag)' }); edit(L(d, 'review'), '- **REV-2** [stated]', '- **REV-2** [ours]'); node(d, 'build.mjs', []);
});
test('a changed question must be named by number in the Checklist line', 1, d => {
  impactEntry(d); edit(join(d, 'checklist.md'), '5. **Can the work ship in small units', '5. **Can the work ship in tiny units');
  node(d, 'build.mjs', []);
  if (!/^- Changed questions: Q5$/m.test(changes(d))) throw new Error(changes(d).slice(0, 600));
}, null, 'its "- **Checklist:**" line misses question Q5');
test('a change to a question\'s guide alone lists it under Guide only, not Changed questions', 1, d => {
  impactEntry(d); appendFileSync(join(d, 'guide', 'q5.md'), '\nOne more line.\n');
  node(d, 'build.mjs', []);
  if (!/^- Changed questions: none\n- Guide only: Q5$/m.test(changes(d))) throw new Error(changes(d).slice(0, 900));
}, null, 'its "- **Checklist:**" line misses question Q5');
// A citation added to REV-2 (Slack), with the Era it then needs.
const addCitation = d => edit(L(d, 'review'), 'Era: 2026; newest: Claude Opus 5.x.\n  - Cases: [GitHub: who did what][gh-who], [Bun: how it was checked][bun-checked].',
  'Era: 2024–2026; newest: Claude Opus 5.x.\n  - Cases: [GitHub: who did what][gh-who], [Bun: how it was checked][bun-checked], [Slack: who did what][slk-who].');
test('a new citation alone lists the lesson under Citations only, and the entry need not name it', 0, d => {
  impactEntry(d); addCitation(d);
  node(d, 'build.mjs', []);
  if (!/^- Changed lessons: none\n- Citations only: REV-2$/m.test(changes(d))) throw new Error(changes(d).slice(0, 900));
});
test('a reworded lesson with a new citation is listed as changed', 1, d => {
  impactEntry(d); addCitation(d);
  edit(L(d, 'review'), '- **REV-2** [stated] ', '- **REV-2** [stated] Reworded: '); // survives a rewording of the lesson
  node(d, 'build.mjs', []);
  if (!/^- Changed lessons: REV-2\n- Citations only: none$/m.test(changes(d))) throw new Error(changes(d).slice(0, 900));
}, null, 'a test update: the impact part misses REV-2');
// --staged (a writer's scratch copy, #72): lessons changed after the newest entry fail its impact part
// without the flag; with it only that part is skipped, and other problems still fail.
const NEWEST = logEntries(readFileSync(LOG, 'utf8'))[0];
// A lesson added after the newest entry (a copy of REV-11 as REV-12): an added lesson is missed even when
// the entry's "Changed lessons" says "every lesson".
const changedAfterNewest = d => {
  const t = readFileSync(L(d, 'review'), 'utf8').replace(/\r\n/g, '\n');
  const block = t.match(/^- \*\*REV-11\*\*.*\n(?: {2}- .*\n)+/m)[0];
  writeFileSync(L(d, 'review'), t.replace(block, block + block.replace('REV-11', 'REV-12')));
  node(d, 'build.mjs', []);
};
test('a scratch copy with a lesson added after the newest entry fails without --staged', 1,
  d => { changedAfterNewest(d); }, null, `${NEWEST.head}: the impact part misses REV-12`);
test('--staged skips only the newest entry\'s impact part', 0,
  d => { changedAfterNewest(d); return ['--staged']; }, null, '--staged: the impact part of log.md\'s newest entry');
test('--staged still fails on other problems', 1,
  d => { changedAfterNewest(d); edit(caseFile(d, ONEPW), 'kind: architecture', 'kind: restructuring'); return ['--staged']; }, null, 'kind must be one of');
const NEWEST_SLUG = NEWEST.slug;
test('build --check fails after hand-editing the newest changes file', 1,
  d => { appendFileSync(join(d, 'changes', `${NEWEST_SLUG}.md`), '\nA hand edit.\n'); return ['--check']; },
  null, `out of date: changes/${NEWEST_SLUG}.md`, 'build.mjs');
test('build refuses a missing changes file of an older entry', 1,
  d => { rmSync(join(d, 'changes', '2026-11-13-first-update.md')); return []; }, null, 'changes/2026-11-13-first-update.md is missing', 'build.mjs');
test('an older changes file is frozen: build leaves it as it is', 0, d => {
  impactEntry(d, { changed: 'REV-2' }); edit(L(d, 'review'), '- **REV-2** [stated]', '- **REV-2** [ours]'); node(d, 'build.mjs', []);
  if (/- Changed lessons: REV-2\b/.test(changes(d, '2026-11-14-second-update'))) throw new Error('the older file was rebuilt');
  return ['--check'];
}, null, null, 'build.mjs');

// check-copy: the values of `tools:` and `models:` are verbatim by rule, so never a copied run; the body still is.
const BUN_TOOLS = 'Claude Code dynamic workflows, cargo check, Bun test suite, Buildkite CI, systemd-run';
const srcFile = (d, text) => { const p = join(d, 'source.txt'); writeFileSync(p, text); return p; };
test('check-copy skips the tools and models values', 0, d => [caseFile(d, BUN), srcFile(d, `${BUN_TOOLS}. Claude Fable 5 (pre-release version).`)],
  null, null, 'check-copy.mjs');
test('check-copy still flags the same run in the body', 1, d => {
  edit(caseFile(d, BUN), '\n## Source\n', `\n## Source\n\nIt used ${BUN_TOOLS}.\n`);
  return [caseFile(d, BUN), srcFile(d, BUN_TOOLS)];
}, null, null, 'check-copy.mjs');
// check-copy folds US/UK spellings (#67 missed behaviour/behavior), but never ordinary words that only look alike.
const inBody = (d, text) => edit(caseFile(d, BUN), '\n## Source\n', `\n## Source\n\n${text}\n`);
test('check-copy catches a near-copy that differs only in spelling', 1, d => {
  inBody(d, 'The team kept the old behaviour of the parser, organised its colour labelling by centre.');
  return [caseFile(d, BUN), srcFile(d, 'the team kept the old behavior of the parser, organized its color labeling by center.')];
}, null, 'the team kept the old behavior of the parser organized its color labeling by center', 'check-copy.mjs');
test('check-copy does not merge ordinary words that look like spellings', 0, d => {
  inBody(d, 'It took four hours of your time, and here were the acres.');
  return [caseFile(d, BUN), srcFile(d, 'It took for hors of yor time, and her wer the acers.')];
}, null, null, 'check-copy.mjs');
// check-moved (docs/maintaining.md "Sizes and format limits"): a sentence moved to another file is found,
// markers and markdown ignored; a sentence dropped is printed and the exit is 1.
const MOVED = 'Remove a sentence only when it duplicates a live line or is stale, never for a size.';
const movedCopy = (d, keep) => {
  const old = join(d, 'docs', 'maintaining.md'), a = join(d, 'a.md'), b = join(d, 'b.md');
  const t = readFileSync(old, 'utf8').replace(/\r\n/g, '\n');
  const i = t.indexOf('Removing or moving text');
  writeFileSync(a, t.slice(0, i));
  writeFileSync(b, t.slice(i).replace(MOVED, keep ? `**Remove** a sentence only when it duplicates a live line or is stale, never for a size (P1).` : ''));
  return [old, a, b];
};
test('check-moved finds a sentence moved to another file', 0, d => movedCopy(d, true), null, '0 of', 'check-moved.mjs');
test('check-moved prints a sentence dropped', 1, d => movedCopy(d, false), null, MOVED.toLowerCase(), 'check-moved.mjs');
// GENERATED_FILES (scripts/lib.mjs) must name exactly what the build writes: the private gate reads it.
test('build refuses a GENERATED_FILES list out of step', 1,
  d => edit(join(d, 'scripts', 'lib.mjs'), "'lessons/evidence.md', ", ''), ['--check'], 'GENERATED_FILES', 'build.mjs');

// Provenance (docs/lesson-rules.md "Provenance"): every threshold and hard rule has a marker and a full row.
const CL = d => join(d, 'checklist.md');
const AL = d => join(d, 'docs', 'applying-lessons.md');
const P8_ROW = '| P8 | [Bun][], PLN-1 | published case | a bulk run on an untried loop | taking three files as pilot enough for code of several kinds (Q8) |';
test('a hard rule without a provenance marker fails', 1,
  d => edit(CL(d), 'guess its result (P11).', 'guess its result.'), null, 'a hard rule without a provenance marker');
test('a threshold without a provenance marker fails', 1,
  d => edit(CL(d), 'before all 1,448 (P8).', 'before all 1,448.'), null, 'a threshold (a number) without a provenance marker');
test('a marker with no row fails', 1,
  d => edit(CL(d), 'guess its result (P11).', 'guess its result (P99).'), null, 'marker (P99) has no row');
test('a row no sentence carries fails', 1,
  d => edit(CL(d), `${P8_ROW}\n`, `${P8_ROW}\n| P99 | ours | ours | something | something else |\n`), null, 'no sentence carries (P99)');
test('a provenance row without its source fails', 1,
  d => edit(CL(d), P8_ROW, P8_ROW.replace('[Bun][], PLN-1', '')), null, 'P8: "Source" is empty');
test('a provenance row without its level fails', 1,
  d => edit(CL(d), P8_ROW, P8_ROW.replace('published case', '')), null, 'P8: Level must be one of');
test('a provenance row without what it prevents fails', 1,
  d => edit(CL(d), P8_ROW, P8_ROW.replace('a bulk run on an untried loop', '')), null, 'P8: "Prevents" is empty');
test('a provenance row without its blind failure fails', 1,
  d => edit(CL(d), P8_ROW, P8_ROW.replace('taking three files as pilot enough for code of several kinds (Q8)', '')), null, 'P8: "Blind failure" is empty');
// The row's Source is cut to one case link and no lesson, so the test does not depend on how many
// cases a lesson cites (sweep 4: PLN-3 briefly cited two and this test passed by accident).
test('"published cases" on one case fails', 1,
  d => edit(CL(d), '| P7 | [GitHub][], PLN-3 | published case |', '| P7 | [GitHub][] | published cases |'), null, 'P7: "published cases" needs two or more cases');
test('"others\' measurement" without a link fails', 1,
  d => edit(CL(d), '| P1 | ours | ours |', "| P1 | ours | others' measurement |"), null, 'needs a link to that measurement');
test('a provenance source naming an unknown lesson fails', 1,
  d => edit(CL(d), '| P4 | CTX-4, AGF-2, REV-4 |', '| P4 | CTX-99, AGF-2, REV-4 |'), null, 'P4: source names lesson CTX-99');
test('a cut rule in docs/applying-lessons.md without a marker fails', 1,
  d => edit(AL(d), 'shelved rewrites) (P2).', 'shelved rewrites).'), null, 'docs/applying-lessons.md: line');
test('a hard rule in a file with no Provenance table fails', 1,
  d => appendFileSync(join(d, 'docs', 'report-formats.md'), '\nNever reopen a skipped row.\n'), null, 'docs/report-formats.md: line');
test('a question that names stopping is not a rule', 0, d => {
  edit(CL(d), '9. **How will you work the long tail, stop, and learn from failures?**', '9. **How will you work the long tail, and when do you stop?**');
  edit(join(d, 'guide', 'q9.md'), '# Q9 guide: How will you work the long tail, stop, and learn from failures?', '# Q9 guide: How will you work the long tail, and when do you stop?');
});
test('a limit without its row in "Sizes and format limits" fails', 1,
  d => edit(join(d, 'docs', 'maintaining.md'), '| `SUMMARY_MAX_CHARS`', '| `SUMMARY_CHARS`'), null,
  ['"Sizes and format limits" has no row for SUMMARY_MAX_CHARS', 'SUMMARY_CHARS is not in LIMITS']);
test('a limit row whose Status is not what the validator does fails', 1,
  d => edit(join(d, 'docs', 'maintaining.md'), '| a lesson\'s text and a practice\'s text: 200 characters | enforced |', '| a lesson\'s text and a practice\'s text: 200 characters | warning |'),
  null, 'LINE_MAX_CHARS: Status must be "enforced"');
test('a limit row without its blind failure fails', 1,
  d => edit(join(d, 'docs', 'maintaining.md'), '| reading the mark as an order to drop the lesson; it asks for a re-check against newer cases |', '| |'), null, 'OUTDATED_MONTHS: "Blind failure" is empty');
test('a record table without Owner and Check by fails', 1,
  d => edit(join(d, 'docs', 'report-formats.md'), '| # | Lesson | Proposal | Baseline | Status | Owner | Check by |', '| # | Lesson | Proposal | Baseline | Status |'), null, 'needs "| Status | Owner | Check by |"');

test('a record template without "Corrections checked:" fails', 1, d => {
  const p = join(d, 'docs', 'report-formats.md');
  writeFileSync(p, readFileSync(p, 'utf8').replace(/^Corrections checked: </m, 'Checked: <'));
}, null, 'needs a "Corrections checked: " line');
test('a record template without "Run by:" fails', 1, d => {
  const p = join(d, 'docs', 'report-formats.md');
  writeFileSync(p, readFileSync(p, 'utf8').replace(/^Run by: </m, 'Reviewer: <'));
}, null, 'needs a "Run by: " line (found 1 of 2)');
test('a record status list without "retired" fails', 1,
  d => edit(join(d, 'docs', 'report-formats.md'), 'stopped holding, skipped, retired. A proposal', 'stopped holding, skipped. A proposal'), null, '"Status, one of:" must list "retired"');

// The report templates keep the lines step 2, revisits and behaviour checks read by label (#62).
const RF = d => join(d, 'docs', 'report-formats.md');
const RAW = 'https://raw.githubusercontent.com/ntroccoli/ai-migrations/main/';
test('a report template without "Path:" fails', 1,
  d => edit(RF(d), 'Path: first review — <no docs/ai-lessons-review.md', 'Route: first review — <no docs/ai-lessons-review.md'), null, 'the AI lessons review report template needs its "Path:" line');
test('a report template without "Prevents:" fails', 1,
  d => edit(RF(d), '   - Prevents: ', '   - Saves: '), null, 'the Migration review report template needs its "- Prevents:" line');
test('a report template without "Costs the owner:" fails', 1,
  d => edit(RF(d), '   - Costs the owner: ', '   - Costs: '), null, 'the Migration review report template needs its "- Costs the owner:" line');
test('a report template without "Other findings" fails', 1,
  d => edit(RF(d), '## Other findings\n- <A finding not written out in full, in one line; the owner can ask for it in full.>\n\n## Reminder line\nIn <the file this project\'s sessions read at the start>, <after which line or heading>: `AI lessons review',
    '## Reminder line\nIn <the file this project\'s sessions read at the start>, <after which line or heading>: `AI lessons review'), null, 'the AI lessons review report template needs its "## Other findings" line');
test('a record template without "Next review:" fails', 1,
  d => writeFileSync(RF(d), readFileSync(RF(d), 'utf8').replace(/^Next review: </m, 'Review: <')), null, 'needs a "Next review: ... Reminder line: " line (found 1 of 2)');
test('a report template without "Reminder line" fails', 1,
  d => edit(RF(d), '## Reminder line\n<The first review', '## Reminder\n<The first review'), null, 'the Revisit report template needs its "## Reminder line" line');
test('a report template without "Next step" fails', 1,
  d => edit(RF(d), `## Next step\nThis report is saved at <path outside the project>; step 2 can run in this session or in a fresh one that reads it. Step 2 follows checklist "How to run" step 9 (${RAW}checklist.md) or`,
    `## Then\nThis report is saved at <path outside the project>; step 2 can run in this session or in a fresh one that reads it. Step 2 follows checklist "How to run" step 9 (${RAW}checklist.md) or`), null, 'the Revisit report template needs its "## Next step" line');
test('a "Next step" without a step 2 file URL fails', 1,
  d => edit(RF(d), `Step 2 follows docs/applying-lessons.md step 6 (${RAW}docs/applying-lessons.md) and writes`, 'Step 2 follows docs/applying-lessons.md step 6 and writes'), null,
  `the AI lessons review report template's "Next step" must name docs/applying-lessons.md by its raw URL`);
test('a "Next step" without the owner\'s reply line fails', 1,
  d => edit(RF(d), 'Reply "Apply what you recommended", "Apply 1A and 3B; 2 later; skip 5" or "Apply none; write the record". I then follow checklist "How to run" step 9:', 'Then I follow checklist "How to run" step 9:'), null,
  'the Migration review report template\'s "Next step" needs the owner\'s reply line');

// Provenance: an owner's reply that names findings and a range of steps are not thresholds (#62); a number with a unit still is.
test('an apply example and a range of steps carry no marker', 0,
  d => appendFileSync(RF(d), '\nAfter steps 2 to 6, reply "Apply 1A and 3B; 2 later; skip 5".\n'));
test('a threshold beside an apply example still needs a marker', 1,
  d => appendFileSync(RF(d), '\nAfter 4 files, reply "Apply 1A and 3B; 2 later; skip 5".\n'), null, 'a threshold (a number) without a provenance marker');
test('a quoted "Apply" with a threshold inside still needs a marker', 1,
  d => appendFileSync(RF(d), '\nWrite "Apply a cap of 5 retries" in the record.\n'), null, 'without a provenance marker');

// The checklist's guide (docs/lesson-rules.md "Checklist"): one broken copy per rule.
const G = (d, n) => join(d, 'guide', `q${n}.md`);
test('a question without its "Guide:" line fails', 1,
  d => edit(join(d, 'checklist.md'), '   Guide: [guide/q1.md](guide/q1.md).\n', ''), null, 'needs a "Guide: [guide/q1.md](guide/q1.md)." line');
test('a question linking another question\'s guide fails', 1,
  d => edit(join(d, 'checklist.md'), '   Guide: [guide/q1.md](guide/q1.md).\n', '   Guide: [guide/q2.md](guide/q2.md).\n'), null, 'needs a "Guide: [guide/q1.md]');
test('a missing guide file fails', 1, d => rmSync(G(d, 3)), null, 'guide/q3.md: missing');
test('a guide no question has fails', 1, d => writeFileSync(join(d, 'guide', 'q13.md'), '# Q13 guide: none\n'), null, 'no checklist question has this guide');
test('a guide whose title is not its question fails', 1,
  d => edit(G(d, 1), '# Q1 guide: Is the move allowed, possible and worth it?', '# Q1 guide: Is the move worth it?'), null, 'the first line must be "# Q1 guide:');
test('a guide missing a part fails', 1,
  d => edit(G(d, 1), '## Trade-offs\n', '## Costs\n'), null, 'needs the parts');
test('a guide with its parts out of order fails', 1, d => {
  const p = G(d, 2), t = readFileSync(p, 'utf8').replace(/\r\n/g, '\n');
  const a = t.indexOf('## Trade-offs'), b = t.indexOf('## When not to apply it'), c = t.search(/\n\[[a-z]+\]: /);
  writeFileSync(p, t.slice(0, a) + t.slice(b, c) + '\n' + t.slice(a, b) + t.slice(c));
}, null, 'in that order');
test('a guide that leaves out a lesson its question cites fails', 1,
  d => edit(G(d, 1), '- [SEC-7](../lessons/security.md): each library', '- SEC-7: each library'), null, '"Lessons behind it" must name SEC-7');
test('a guide linking a lesson to the wrong page fails', 1,
  d => edit(G(d, 1), '[SEC-7](../lessons/security.md)', '[SEC-7](../lessons/planning.md)'), null, 'SEC-7 must link to ../lessons/security.md');
test('a guide bullet with no evidence fails', 1,
  d => edit(G(d, 1), '  (ours).\n- When the owner', '  for now.\n- When the owner'), null, 'names no evidence');
test('a statement among a guide\'s questions fails', 1,
  d => edit(G(d, 1), '- Who maintains the result, and do they read the target language?', '- Find who maintains the result.'), null, 'is not a question');
test('a hard rule in a guide without a marker fails', 1,
  d => edit(G(d, 4), '- A static analyzer lists every site', '- Never trust text search. A static analyzer lists every site'), null, 'guide/q4.md: line');
test('a hard rule in a guide may carry a checklist marker', 0,
  d => edit(G(d, 4), '- A static analyzer lists every site', '- Never trust text search alone (P3). A static analyzer lists every site'));
test('a guide marker with no row in the checklist fails', 1,
  d => edit(G(d, 4), '- A static analyzer lists every site', '- Never trust text search alone (P99). A static analyzer lists every site'), null, 'marker (P99) has no row');
test('a guide link to a missing case section fails', 1,
  d => edit(G(d, 4), 'google-int64-ids.md#what-went-wrong', 'google-int64-ids.md#no-such-section'), null, 'guide/q4.md: broken link');

// corrections.md (docs/maintaining.md "Corrections"): one broken copy per rule.
const COR = d => join(d, 'corrections.md');
const ENTRY = ['### COR-1: a size cap read as measured', '',
  '- **What was wrong:** a cap of ours read as a measured limit.',
  '- **Published:** 2026-11-13 to 2026-11-15 (releases 2026.11 and 2026.11.1).',
  '- **How to recognise it:** the record names the cap; a check fails on a file\'s size.',
  '- **How to find what it changed:** the record first, then the git history of each file the cap trimmed.',
  '- **What to propose:** restore the lines that left, or keep the trim; the project\'s owner decides.'].join('\n');
const withEntry = (d, entry = ENTRY) => edit(COR(d), '## Entries\n\nNone yet.\n', `## Entries\n\n${entry}\n`);
test('corrections.md with "None yet." passes', 0, () => {});
test('corrections.md with a full entry passes', 0, d => withEntry(d));
test('a missing corrections.md fails', 1, d => rmSync(COR(d)), null, 'corrections.md: missing');
test('corrections.md without "## Entries" fails', 1, d => edit(COR(d), '## Entries\n', '## List\n'), null, 'needs a "## Entries" section');
test('corrections.md with an empty "## Entries" fails', 1, d => edit(COR(d), '\nNone yet.\n', '\n'), null, 'holds neither "None yet."');
for (const field of ['What was wrong', 'Published', 'How to recognise it', 'How to find what it changed', 'What to propose']) {
  test(`a correction without "${field}" fails`, 1,
    d => withEntry(d, ENTRY.split('\n').filter(l => !l.startsWith(`- **${field}:**`)).join('\n')), null, `COR-1 needs "- **${field}:**" filled`);
}
test('a correction numbered out of order fails', 1, d => withEntry(d, ENTRY.replace('COR-1:', 'COR-2:')), null, 'COR-2 out of order');
test('a correction whose "Published" names no span fails', 1,
  d => withEntry(d, ENTRY.replace('2026-11-13 to 2026-11-15 (releases 2026.11 and 2026.11.1)', 'last week')), null, '"Published" needs the first and last date');
test('a correction that does not leave the choice to the owner fails', 1,
  d => withEntry(d, ENTRY.replace("; the project's owner decides", '')), null, 'must say the project\'s owner decides');
test('a correction entry builds the rerun notice into llms.txt and README', 0, d => {
  withEntry(d);
  const r = node(d, 'build.mjs', []);
  if (r.status !== 0) throw new Error(`build failed: ${r.stderr}`);
  for (const f of ['llms.txt', 'README.md']) {
    if (!readFileSync(join(d, f), 'utf8').includes('Corrections published: COR-1 (a size cap read as measured; published 2026-11-13 to 2026-11-15'))
      throw new Error(`${f} lacks the rerun notice`);
  }
  return ['--check'];
}, null, null, 'build.mjs');
test('without a correction entry README carries no rerun notice', 0, d => {
  if (readFileSync(join(d, 'README.md'), 'utf8').includes('Corrections published:')) throw new Error('README names a correction');
  return ['--check'];
}, null, null, 'build.mjs');

// pitfalls.md: relative links resolve.
test('pitfalls broken link fails', 1,
  d => edit(join(d, 'pitfalls.md'), '[Intel]: cases/2026-08-24-intel-ideas-c-to-rust.md', '[Intel]: cases/2026-08-24-intel-gone.md'), null, 'pitfalls.md: broken link');

if (WORKER) {
  process.on('message', i => {
    const result = runTest(i);
    try { rmSync(join(RUN, String(i + 1)), { recursive: true, force: true }); } catch { /* a locked file: the end of the run removes it */ }
    process.send(result);
  });
  process.send({ ready: true });
} else {
  removeDeadRuns();
  rmSync(RUN, { recursive: true, force: true }); // a killed run may have had this process id
  mkdirSync(RUN, { recursive: true });
  let ran = 0;
  try {
    ran = await runAll(JOBS);
    if (failed.length) console.error(`\n${failed.length} failure(s):\n` + failed.join('\n\n'));
  } finally {
    rmSync(RUN, { recursive: true, force: true, maxRetries: 10, retryDelay: 200 });
    try { rmdirSync(TMP); } catch { /* another run still uses it */ }
  }
  console.log(failed.length ? `\nFAILED: ${ran} of ${tests.length} tests ran` : `\nall ${ran} tests passed`);
  process.exitCode = failed.length ? 1 : 0;
}
