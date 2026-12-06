// CFA L3 hub — Start here: the original study-plan overview, now driven by the hub's own scheduler and shared state.
'use strict';
const SETUP_STEPS = [
  'Open the 2027 Level III Portfolio Management pathway material in the CFA Institute Learning Ecosystem. Only Ethics changed from 2026, so older provider notes work for everything else. Use 2027 notes for Ethics.',
  'Pick one prep provider for notes and a question bank. Keep the CFA Institute end-of-module questions as your second source.',
  'Open a plain spreadsheet as an error log, or use the Error log here: question, why you missed it, the rule that fixes it.',
  'Start a flashcard deck. Add formulas and lists as you go, never in bulk later.',
  'Skim the exam format: item sets plus constructed response. Learn how a constructed-response answer is marked before you study the first module.'
];
const PHASE_TEXT = {
  'First pass': 'Every module once, with questions and constructed-response practice, plus a checkpoint after each block.',
  'Buffer': 'Open days. Catch up on anything that slipped, or begin revising early.',
  'Revision 1': 'Topic by topic: formulas, lists, and rewriting your error log. Constructed response daily.',
  'Mocks': 'Full timed mock exams, each followed by a day of review. Use the CFA Institute mocks plus your provider.',
  'Final stretch': 'Ethics, weak topics and light formula review. Protect your sleep.'
};
function startToggle(i, on) { const s = LS.get('cfa3_start', {}); if (on) s[i] = 1; else delete s[i]; LS.set('cfa3_start', s); renderStart(); }
function renderStart() {
  const p = plan(), c = getCfg(), now = todayMs();
  $('st-lede').textContent = 'From ' + fshort(p.start) + ' to the syllabus deadline of ' + fshort(p.deadline - DAY) + ' you have ' + p.days.length + ' study days and ' + Math.round(p.capHours) + ' hours. Below is the whole route. Set your pace in Daily plan and everything here recalculates.';
  let pill, line;
  if (p.done) {
    pill = p.slackDays >= 21 ? '<span class="pill good">On track with room to spare</span>' : p.slackDays >= 7 ? '<span class="pill warn">On track, thin cushion</span>' : '<span class="pill warn">On track, almost no cushion</span>';
    line = '<div class="big">Syllabus done by ' + fshort(p.finish) + '</div><div class="note">That is ' + p.slackDays + ' days (about ' + Math.round(p.slackHours) + ' hours) before the deadline. Use the cushion for missed days, travel and a first revision pass.</div>';
  } else { pill = '<span class="pill bad">Short by ' + Math.round(p.remaining) + ' hours</span>'; line = '<div class="big">Not finished by the deadline</div><div class="note">Add weekday hours, lower the depth multiplier, or move the deadline closer to the exam.</div>'; }
  const free = Math.max(0, p.capHours - p.need);
  $('st-verdict').innerHTML = pill + line + '<div class="legend"><span><b style="background:var(--accent)"></b>Planned ' + Math.round(p.need) + 'h</span><span><b style="background:var(--surface2);border:1px solid var(--border)"></b>Spare ' + Math.round(free) + 'h</span><span>Pace: ' + hh(c.wd) + ' weekdays, ' + hh(c.sat) + ' Sat, ' + hh(c.sun) + ' Sun, depth ' + Number(c.depth).toFixed(1) + 'x</span></div><div class="hrbar"><i style="width:' + Math.min(100, p.need / p.capHours * 100) + '%"></i></div>';
  const first = p.done ? p.finish + DAY : p.deadline, rev = Math.max(0, Math.round((p.exam - p.deadline) / DAY)), r1 = Math.round(rev * .4), mk = Math.round(rev * .45), dl = p.deadline;
  const seg = [
    { n: 'First pass', a: p.start, b: first, c: '#6aa7ff' }, { n: 'Buffer', a: first, b: dl, c: '#64748b' },
    { n: 'Revision 1', a: dl, b: dl + r1 * DAY, c: '#4fc9c0' }, { n: 'Mocks', a: dl + r1 * DAY, b: dl + (r1 + mk) * DAY, c: '#ee73a0' }, { n: 'Final stretch', a: dl + (r1 + mk) * DAY, b: p.exam, c: '#f2b84b' }
  ].filter(s => s.b > s.a), tot = p.exam - p.start;
  $('st-tl').innerHTML = seg.map(s => '<div style="width:' + ((s.b - s.a) / tot * 100) + '%;background:' + s.c + '">' + ((s.b - s.a) / tot > .09 ? s.n : '') + '</div>').join('');
  $('st-phases').innerHTML = seg.map(s => '<div class="phase" style="--c:' + s.c + '"><h3>' + s.n + '</h3><span class="d">' + fshort(s.a) + ' → ' + fshort(s.b - DAY) + ' · ' + Math.round((s.b - s.a) / DAY) + ' days</span><p>' + PHASE_TEXT[s.n] + '</p></div>').join('');
  // syllabus at a glance
  const d = doneMap();
  $('st-cards').innerHTML = TOPICS3.map(t => {
    const its = p.items.filter(i => i.t === t.id && i.kind !== 'orient'), mods = its.filter(i => i.kind === 'mod'), dn = mods.filter(i => d[i.lm]).length, hrs = its.reduce((s, i) => s + i.h, 0);
    const s = Math.min.apply(null, its.map(i => i.start == null ? Infinity : i.start)), e = Math.max.apply(null, its.map(i => i.end || 0));
    return '<div class="topic-card" onclick="switchView(\'syllabus\')" style="border-top:3px solid ' + t.color + '"><div class="tc-icon">' + t.icon + '</div><div class="tc-name">' + esc(t.label) + '</div><div class="tc-weight">' + t.weight + '</div><div class="meter" style="--c:' + t.color + '"><i style="width:' + (mods.length ? dn / mods.length * 100 : 0) + '%"></i></div><div class="tc-status">' + mods.length + ' modules · ' + hh(hrs) + ' planned<br>' + (e && isFinite(s) ? fshort(s) + ' → ' + fshort(e) : 'not scheduled') + '</div></div>';
  }).join('');
  // setup checklist
  const sc = LS.get('cfa3_start', {});
  $('st-check').innerHTML = SETUP_STEPS.map((t, i) => '<label class="chk-row"><input type="checkbox" ' + (sc[i] ? 'checked ' : '') + 'onchange="startToggle(' + i + ',this.checked)"><span>' + esc(t) + '</span></label>').join('') + '<p class="mut">' + Object.keys(sc).length + ' of ' + SETUP_STEPS.length + ' done. Saved and synced with your other progress.</p>';
  // next three study days (from today, or the first three if the plan has not started)
  const idx = Math.max(0, p.days.findIndex(x => x.t >= now)), from = now < p.start || idx < 0 ? 0 : idx;
  $('st-next-h').textContent = now <= p.start ? 'Your first three days' : 'Your next three days';
  $('st-days').innerHTML = p.days.slice(from, from + 3).map(x => '<div class="day' + (x.dow === 0 || x.dow === 6 ? ' we' : '') + (x.t === now ? ' today' : '') + '"><div class="dt">' + fday(x.t) + '<small>' + new Date(x.t).getUTCFullYear() + '</small></div><div class="hr">' + hh(x.cap) + '</div><div class="tasks">' + (x.buffer ? '<div class="t buf"><span class="x">Buffer day.</span></div>' : x.tasks.map(taskHtml).join('')) + '</div></div>').join('') || '<div class="note">The syllabus window has ended.</div>';
}
VIEWS.start = renderStart;
