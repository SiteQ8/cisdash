const $ = (id) => document.getElementById(id);
const all = (selector, root = document) => [...root.querySelectorAll(selector)];
let lang = 'en';
const say = (ar, en) => (lang === 'ar' ? ar : en);
const safe = (text) => String(text ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const states = {
  compliant: { ar: 'مطبق', en: 'In place', value: 1 },
  partial: { ar: 'مطبق جزئيا', en: 'Partly in place', value: 0.5 },
  'non-compliant': { ar: 'غير مطبق', en: 'Not in place', value: 0 },
  'not-assessed': { ar: 'بلا تقييم', en: 'Not assessed', value: 0 }
};

let work = {};
let past = [];
let isExample = false;

function empty() {
  work = Object.fromEntries(controls.map((c) => [c.id, { state: 'not-assessed', checks: c.checks.map(() => false) }]));
  past = [];
  isExample = false;
}

/* ---------- what follows from the ticks ---------- */
function stateFromChecks(checks) {
  const done = checks.filter(Boolean).length;
  if (!done) return 'not-assessed';
  if (done === checks.length) return 'compliant';
  return done >= checks.length / 2 ? 'partial' : 'non-compliant';
}
const valueOf = (id) => states[work[id].state].value;
const percent = (list) => (list.length ? Math.round(list.reduce((a, b) => a + b, 0) / list.length * 100) : 0);
const score = () => percent(controls.map((c) => valueOf(c.id)));
const assessed = () => controls.filter((c) => work[c.id].state !== 'not-assessed').length;

// Every requirement of a framework with the controls that serve it
function requirements(framework) {
  const found = {};
  controls.forEach((c) => (c.refs[framework.id] || []).forEach((r) => { (found[r] = found[r] || []).push(c); }));
  const key = (r) => r.replace(/^A\./, '').split('.').map(Number);
  return Object.entries(found)
    .map(([ref, behind]) => ({ ref, behind, value: percent(behind.map((c) => valueOf(c.id))) }))
    .sort((a, b) => { const [x, y] = [key(a.ref), key(b.ref)]; return x[0] - y[0] || x[1] - y[1] || (x[2] || 0) - (y[2] || 0); });
}
const reachOf = (framework) => { const r = requirements(framework); return Math.round(r.reduce((a, b) => a + b.value, 0) / r.length); };
const titleOf = (framework, ref) => (framework.titles?.[ref] ? framework.titles[ref][lang === 'ar' ? 0 : 1] : '');

/* ---------- overview ---------- */
function ring(control) {
  const { state, checks } = work[control.id];
  const around = 2 * Math.PI * 27;
  let share = checks.filter(Boolean).length / checks.length;
  if (state === 'partial' && !share) share = 0.5;
  if (state === 'non-compliant' && !share) share = 1;
  const arc = state === 'compliant' || state === 'not-assessed' ? '' : `<circle class="arc" cx="32" cy="32" r="27" stroke-dasharray="${(share * around).toFixed(1)} ${around.toFixed(1)}" transform="rotate(-90 32 32)"/>`;
  return `<svg viewBox="0 0 64 64" class="ring ${state}" aria-hidden="true"><circle class="base" cx="32" cy="32" r="27"/>${arc}<text x="32" y="38.5">${control.id}</text></svg>`;
}

function showOverview() {
  const count = (s) => controls.filter((c) => work[c.id].state === s).length;
  $('first').hidden = assessed() > 0;
  $('exampleNote').hidden = !isExample;
  $('summary').innerHTML = `
    <p class="score"><strong>${score()}%</strong> <span>${say(`النتيجة، بعد تقييم ${assessed()} من 18 ضابطا`, `the score, with ${assessed()} of the 18 controls assessed`)}</span></p>
    <ul>${Object.entries(states).map(([key, s]) => `<li class="${key}"><i></i>${s[lang]} <b>${count(key)}</b></li>`).join('')}</ul>`;
  $('board').innerHTML = controls.map((c) => `<li><button type="button" data-go="${c.id}">${ring(c)}<span>${c[lang]}</span><small>${states[work[c.id].state][lang]}</small></button></li>`).join('');
  $('reach').innerHTML = frameworks.map((f) => `<button type="button" class="reach" data-framework="${f.id}"><span>${f.name}</span><b>${reachOf(f)}%</b><i class="bar"><i style="transform:scaleX(${reachOf(f) / 100})"></i></i></button>`).join('');
  $('history').innerHTML = past.length
    ? `<ul class="past">${past.slice(-8).reverse().map((h) => `<li><span>${day(h.date)}</span><span>${say(`${Number(h.assessed)} من 18 ضابطا`, `${Number(h.assessed)} of 18 assessed`)}</span><b>${Number(h.score)}%</b></li>`).join('')}</ul>`
    : `<p class="under">${say('احفظ عملك في ملف بعد كل تقييم، ثم افتحه في المرة القادمة فترى هنا كيف تغيرت النتيجة.', 'Save your work to a file after each assessment. Open it next time and you see here how the score has changed.')}</p>`;
}

/* ---------- checklist ---------- */
const stateOptions = (now) => Object.entries(states).map(([key, s]) => `<option value="${key}"${key === now ? ' selected' : ''}>${s[lang]}</option>`).join('');

function showChecklist() {
  const words = $('controlSearch').value.trim().toLowerCase();
  const wanted = $('statusFilter').value;
  const shown = controls.filter((c) => {
    const text = `${c.id} ${c.en} ${c.ar} ${c.checks.map((k) => `${k.en} ${k.ar}`).join(' ')}`.toLowerCase();
    return (wanted === 'all' || work[c.id].state === wanted) && (!words || text.includes(words));
  });
  $('controlsList').innerHTML = shown.map((c) => `<section class="control" id="control-${c.id}" data-id="${c.id}">
      <div class="head">
        <h2><span>${c.id}</span> ${c[lang]}</h2>
        <select aria-label="${say('حالة الضابط', 'State of control')} ${c.id}">${stateOptions(work[c.id].state)}</select>
        <p class="refs">${frameworks.map((f) => (c.refs[f.id]?.length ? `<span>${f.name}: <bdi>${c.refs[f.id].join(', ')}</bdi></span>` : '')).join('')}</p>
      </div>
      <ul>${c.checks.map((k, i) => `<li><label><input type="checkbox" data-check="${i}"${work[c.id].checks[i] ? ' checked' : ''}> <span>${k[lang]}</span></label></li>`).join('')}</ul>
    </section>`).join('') || `<p class="lead">${say('لا يوجد ضابط بهذه الصفة.', 'No control fits this search.')}</p>`;
}

/* ---------- other frameworks ---------- */
let chosen = frameworks[0].id;

function showFrameworks() {
  const f = frameworks.find((x) => x.id === chosen);
  $('tabs').innerHTML = frameworks.map((x) => `<button type="button" class="tab" data-framework="${x.id}" aria-pressed="${x.id === chosen}">${x.name}</button>`).join('');
  $('needs').classList.toggle('bare', !f.titles);
  $('needs').innerHTML = `
    <thead><tr><th scope="col">${say('المتطلب', 'Requirement')}</th><th scope="col">${say('ضوابط CIS التي تخدمه', 'CIS Controls behind it')}</th><th scope="col">${say('ما وصلت إليه', 'How far')}</th></tr></thead>
    <tbody>${requirements(f).map((r) => `<tr>
      <th scope="row"><bdi>${r.ref}</bdi> ${titleOf(f, r.ref)}</th>
      <td><ul>${r.behind.map((c) => `<li>${c.id}. ${c[lang]}${say('،', ',')} <span>${states[work[c.id].state][lang].toLowerCase()}</span></li>`).join('')}</ul></td>
      <td><b>${r.value}%</b><i class="bar"><i style="transform:scaleX(${r.value / 100})"></i></i></td>
    </tr>`).join('')}</tbody>`;
}

/* ---------- report ---------- */
// The date where the visitor is. In UTC it would still be yesterday in Kuwait until three in the morning
const today = () => { const d = new Date(); return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, '0')).join('-'); };
function day(iso) {
  const date = new Date(`${iso}T00:00`);
  return Number.isNaN(date.getTime()) ? safe(iso) : date.toLocaleDateString(say('ar-KW-u-nu-latn', 'en-GB'), { day: 'numeric', month: 'long', year: 'numeric' });
}

function showReport() {
  $('paper').innerHTML = `
    <h2>${say('تقييم ضوابط CIS', 'CIS Controls assessment')}</h2>
    <p>${isExample ? say('إجابات للمثال، ', 'Example answers, ') : ''}${day(today())}</p>
    <dl>
      <div><dt>${say('النتيجة', 'Score')}</dt><dd>${score()}%</dd></div>
      <div><dt>${say('ضوابط لها تقييم', 'Controls assessed')}</dt><dd>${say(`${assessed()} من 18`, `${assessed()} of 18`)}</dd></div>
      ${frameworks.map((f) => `<div><dt>${f.name}</dt><dd>${reachOf(f)}%</dd></div>`).join('')}
    </dl>
    <table>
      <thead><tr><th scope="col">${say('الضابط', 'Control')}</th><th scope="col">${say('الحالة', 'State')}</th><th scope="col">${say('البنود الباقية', 'Checks still open')}</th></tr></thead>
      <tbody>${controls.map((c) => { const left = c.checks.filter((k, i) => !work[c.id].checks[i]); return `<tr><th scope="row">${c.id}. ${c[lang]}</th><td>${states[work[c.id].state][lang]}</td><td data-label="${say('البنود الباقية', 'Checks still open')}">${left.length ? `<ul>${left.map((k) => `<li>${k[lang]}</li>`).join('')}</ul>` : ''}</td></tr>`; }).join('')}</tbody>
    </table>
    <p>${say('نسب الأطر متوسط ما وصلت إليه الضوابط التي تخدم متطلباتها، وليست قياسا للالتزام بها.', 'The figures for the frameworks are the average state of the controls behind their requirements. They do not measure compliance.')}</p>`;
}

function download(text, type, name) {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  a.click();
  URL.revokeObjectURL(url);
}

function saveFile() {
  past = past.filter((h) => h.date !== today()).concat({ date: today(), score: score(), assessed: assessed(), total: controls.length });
  download(JSON.stringify({ version: '1.1', date: new Date().toISOString(), controls: controls.map((c) => ({ id: `CIS.${c.id}`, status: work[c.id].state, checks: work[c.id].checks })), history: past }, null, 2), 'application/json', `cis-assessment-${today()}.json`);
}

function saveTable() {
  const cell = (x) => `"${String(x).replace(/"/g, '""')}"`;
  const lines = [[say('رقم الضابط', 'Control'), say('اسمه', 'Name'), say('الحالة', 'State'), say('المطبق', 'In place'), say('البنود الباقية', 'Checks still open'), ...frameworks.map((f) => f.name)]]
    .concat(controls.map((c) => {
      const pick = (done) => c.checks.filter((k, i) => work[c.id].checks[i] === done).map((k) => k[lang]).join('; ');
      return [c.id, c[lang], states[work[c.id].state][lang], pick(true), pick(false), ...frameworks.map((f) => (c.refs[f.id] || []).join('; '))];
    }));
  download('\ufeff' + lines.map((l) => l.map(cell).join(',')).join('\r\n'), 'text/csv', `cis-assessment-${today()}.csv`);
}

function openFile(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      if (!Array.isArray(data.controls)) throw new Error('no controls');
      empty();
      data.controls.forEach((saved) => {
        const id = Number(String(saved.id).replace('CIS.', ''));
        if (!work[id]) return;
        work[id].checks = work[id].checks.map((x, i) => saved.checks?.[i] === true);
        work[id].state = states[saved.status] ? saved.status : stateFromChecks(work[id].checks);
      });
      past = Array.isArray(data.history) ? data.history : [];
      openView('overview');
      toast(say('عاد عملك المحفوظ', 'Your saved work is back'));
    } catch (e) {
      toast(say('تعذرت قراءة الملف، فاختر ملفا حفظته من هذه الأداة', 'The file could not be read. Choose one saved from this tool'));
    }
  };
  reader.readAsText(file);
}

function toast(message) {
  $('toast').textContent = message;
  $('toast').classList.add('show');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => $('toast').classList.remove('show'), 3500);
}

// The number of checks ticked in each control, in order
function fillExample() {
  empty();
  isExample = true;
  [4, 2, 2, 3, 3, 3, 2, 3, 1, 3, 2, 2, 0, 2, 1, 0, 2, 0].forEach((n, i) => {
    const c = controls[i];
    work[c.id].checks = c.checks.map((x, k) => k < n);
    work[c.id].state = stateFromChecks(work[c.id].checks);
  });
}

/* ---------- views and language ---------- */
const draw = { overview: showOverview, checklist: showChecklist, frameworks: showFrameworks, report: showReport };
let view = 'overview';

function openView(name) {
  view = name;
  all('.view').forEach((v) => v.classList.toggle('active', v.id === name));
  all('.view-link').forEach((l) => { if (l.dataset.view === name) l.setAttribute('aria-current', 'page'); else l.removeAttribute('aria-current'); });
  draw[name]();
  scrollTo(0, 0);
}

function setLanguage(next) {
  lang = next;
  document.documentElement.lang = lang;
  document.documentElement.dir = say('rtl', 'ltr');
  document.title = say('CISDash: حالة ضوابط CIS الثمانية عشر', 'CISDash: the state of the 18 CIS Controls');
  $('langToggle').textContent = say('English', 'العربية');
  $('langToggle').lang = say('en', 'ar');
  all('option[data-ar]').forEach((o) => { o.textContent = o.dataset[lang]; });
  draw[view]();
}

/* ---------- wiring ---------- */
document.addEventListener('click', (e) => {
  const at = (s) => e.target.closest(s);
  if (at('[data-view]')) openView(at('[data-view]').dataset.view);
  else if (at('[data-go]')) {
    $('controlSearch').value = '';
    $('statusFilter').value = 'all';
    openView('checklist');
    $(`control-${at('[data-go]').dataset.go}`).scrollIntoView();
  } else if (at('[data-framework]')) { chosen = at('[data-framework]').dataset.framework; if (view === 'frameworks') showFrameworks(); else openView('frameworks'); }
  else if (at('[data-open]')) $('importFile').click();
  else if (at('[data-clear]')) {
    if (!isExample && !confirm(say('هل تمسح الإجابات والتقييمات السابقة؟', 'Clear the answers and the earlier assessments?'))) return;
    empty();
    openView('overview');
  }
});
$('controlsList').addEventListener('change', (e) => {
  const box = e.target.closest('.control');
  const mine = work[box.dataset.id];
  if (e.target.dataset.check !== undefined) {
    mine.checks[e.target.dataset.check] = e.target.checked;
    mine.state = stateFromChecks(mine.checks);
    box.querySelector('select').value = mine.state;
  } else mine.state = e.target.value;
});
$('controlSearch').addEventListener('input', showChecklist);
$('statusFilter').addEventListener('change', showChecklist);
$('example').addEventListener('click', () => { fillExample(); showOverview(); });
$('print').addEventListener('click', () => print());
$('csv').addEventListener('click', saveTable);
$('save').addEventListener('click', saveFile);
$('importFile').addEventListener('change', (e) => { if (e.target.files[0]) openFile(e.target.files[0]); e.target.value = ''; });
$('langToggle').addEventListener('click', () => setLanguage(say('en', 'ar')));

empty();
setLanguage(new URLSearchParams(location.search).get('lang') === 'ar' ? 'ar' : 'en');
