'use strict';
// Sample records only. e = exposure, s = sensitivity, c = response capacity (0-10); age = days since update.
const COMMUNES = [
 ['K1','Sample commune A','Kandal',8,6,4,30],['K2','Sample commune B','Kandal',7,8,3,120],
 ['P1','Sample commune C','Phnom Penh',9,4,8,20],['P2','Sample commune D','Phnom Penh',6,5,7,60],
 ['T1','Sample commune E','Kampong Thom',5,9,2,45],['T2','Sample commune F','Kampong Thom',4,7,3,200]
].map(([id,name,province,e,s,c,age])=>({id,name,province,e,s,c,age}));
// Illustrative hazard level (0-10) per province.
const SCENARIOS = {
 'Flood forecast':{'Kandal':9,'Phnom Penh':6,'Kampong Thom':8},
 'Heat wave':{'Kandal':6,'Phnom Penh':7,'Kampong Thom':7},
 'Drought':{'Kandal':4,'Phnom Penh':2,'Kampong Thom':9},
 'Normal conditions':{'Kandal':2,'Phnom Penh':2,'Kampong Thom':2}
};
const ACTIONS = {
 'Flood forecast':['Check farmer groups and prepare feed support','Provincial Fisheries Administration with NGO partner'],
 'Heat wave':['Test water quality and advise on stocking','Provincial fisheries extension team'],
 'Drought':['Check water access and prepare seed and feed support','Provincial Fisheries Administration'],
 'Normal conditions':['Schedule a routine extension visit','Provincial fisheries extension team']
};
const STEPS = ['Threshold crossed','Exposed locations identified','Event verified by staff','Response package approved','Support delivered','Outcome recorded'];
const BASELINE = {'Kandal':'14,560 t','Phnom Penh':'18,000 t','Kampong Thom':'not stated in the assessment'};
const KEY = 'aqua-pilot-v1';
const $ = id => document.getElementById(id);

let done = {};
try { done = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { done = {}; }
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(done)); } catch (e) { /* storage unavailable */ } };

let selected = null;
const score = (r, sc) => r.e + SCENARIOS[sc][r.province] + r.s - r.c;
const confidence = r => r.age <= 90 ? 'Current (under 90 days)' : 'Low: data needs updating';
const stepKey = id => $('scenario').value + ':' + id;
const ranked = () => COMMUNES
 .filter(r => $('province').value === 'All' || r.province === $('province').value)
 .sort((a,b) => score(b,$('scenario').value) - score(a,$('scenario').value));

function render(){
 const sc = $('scenario').value, rows = ranked();
 if (!rows.some(r => r.id === selected)) selected = rows[0].id;
 $('list').innerHTML = rows.map((r,i) => `<button class="row" data-id="${r.id}" aria-pressed="${r.id===selected}">
  <strong>${i+1}. ${r.name}</strong>, ${r.province}: score ${score(r,sc)}${r.age>90?' (stale data)':''}
  <span class="meter"><i style="width:${r.e*3.3}%;background:var(--e)"></i><i style="width:${SCENARIOS[sc][r.province]*3.3}%;background:var(--h)"></i><i style="width:${r.s*3.3}%;background:var(--s)"></i></span></button>`).join('');
 const r = rows.find(x => x.id === selected), n = done[stepKey(r.id)] || 0, [action, owner] = ACTIONS[sc];
 $('detail').innerHTML = `<h2>${r.name}</h2>
  <p>${r.e} exposure + ${SCENARIOS[sc][r.province]} hazard + ${r.s} sensitivity − ${r.c} capacity = <strong>${score(r,sc)}</strong></p>
  <p><strong>Action:</strong> ${action}<br><strong>Responsible:</strong> ${owner}<br><strong>Confidence:</strong> ${confidence(r)}, updated ${r.age} days ago<br><strong>2011 provincial baseline:</strong> ${BASELINE[r.province]}</p>
  <h3>Response workflow</h3><ol>${STEPS.map((s,i)=>`<li>${i<n?'✓ ':''}${s}</li>`).join('')}</ol>
  <button id="next" ${n>=STEPS.length?'disabled':''}>${n>=STEPS.length?'Workflow complete':'Mark done: '+STEPS[n]}</button>
  <button id="undo" ${n?'':'disabled'}>Undo</button>`;
 $('next').onclick = () => { done[stepKey(r.id)] = n+1; save(); render(); };
 $('undo').onclick = () => { done[stepKey(r.id)] = n-1; save(); render(); };
}

const options = a => a.map(v => `<option>${v}</option>`).join('');
$('scenario').innerHTML = options(Object.keys(SCENARIOS));
$('province').innerHTML = options(['All', ...Object.keys(BASELINE)]);
$('scenario').onchange = $('province').onchange = render;
$('list').onclick = e => { const b = e.target.closest('[data-id]'); if (b) { selected = b.dataset.id; render(); } };
$('reset').onclick = () => { done = {}; selected = null; save(); render(); };
$('csv').onclick = () => {
 const sc = $('scenario').value;
 const lines = [['rank','commune','province','scenario','score','confidence','steps_done','data_type'],
  ...ranked().map((r,i)=>[i+1,r.name,r.province,sc,score(r,sc),confidence(r),done[stepKey(r.id)]||0,'demonstration'])];
 const a = document.createElement('a');
 a.href = URL.createObjectURL(new Blob([lines.map(l=>l.map(v=>`"${v}"`).join(',')).join('\n')],{type:'text/csv'}));
 a.download = 'priority-list.csv'; document.body.appendChild(a); a.click(); a.remove();
 setTimeout(()=>URL.revokeObjectURL(a.href), 1000);
};
document.querySelectorAll('[data-view]').forEach(b => b.onclick = () => {
 document.querySelectorAll('[data-view]').forEach(x => { x.setAttribute('aria-pressed', x===b); $(x.dataset.view).hidden = x!==b; });
});
render();
