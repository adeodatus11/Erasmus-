'use strict';
const DATA = window.ERASMUS_DATA;
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const STORAGE = 'zsz5-erasmus-2027-v1';
let state = { checks: {}, offers: [] };
let storageNotice = '';
const offerFields = ['name','country','sector','role','type','participants','dates','cost','source','date','program','conditions','notes'];
function validateState(candidate) {
  if (!candidate || typeof candidate !== 'object' || Array.isArray(candidate)) throw new Error('Niepoprawny format danych.');
  if (!candidate.checks || typeof candidate.checks !== 'object' || Array.isArray(candidate.checks) || !Array.isArray(candidate.offers) || candidate.offers.length > 200) throw new Error('Brak checklisty lub poprawnej listy ofert (maks. 200).');
  const checks = {};
  for (const [id] of DATA.checks) {
    if (candidate.checks[id] !== undefined && typeof candidate.checks[id] !== 'boolean') throw new Error('Niepoprawna wartość checklisty.');
    checks[id] = candidate.checks[id] === true;
  }
  const offers = candidate.offers.map((item, index) => {
    if (!item || typeof item !== 'object') throw new Error('Niepoprawna oferta.');
    const clean = { id: `L-${String(index + 1).padStart(3, '0')}` };
    for (const field of offerFields) {
      const value = item[field] ?? '';
      if (typeof value !== 'string' || value.length > 5000) throw new Error('Niepoprawna lub zbyt długa treść oferty.');
      clean[field] = value.trim();
    }
    if (!clean.name || !clean.country) throw new Error('Oferta musi mieć nazwę i kraj.');
    if (clean.source && !safeUrl(clean.source)) throw new Error('Źródło musi być adresem HTTP lub HTTPS.');
    clean.status = 'Nowa — niezweryfikowana';
    return clean;
  });
  return {checks, offers};
}
function safeUrl(value) {
  try { const url = new URL(value); return ['https:','http:'].includes(url.protocol) ? url.href : null; } catch { return null; }
}
try { const stored = localStorage.getItem(STORAGE); if (stored) state = validateState(JSON.parse(stored)); } catch { storageNotice = 'Nie udało się odczytać lokalnego zapisu. Dane bazowe są nadal dostępne.'; }
function toast(message) { const el = $('#toast'); el.textContent = message; el.hidden = false; clearTimeout(toast.timer); toast.timer = setTimeout(() => { el.hidden = true; }, 6500); }
function persist() { try { localStorage.setItem(STORAGE, JSON.stringify(state)); return true; } catch { toast('Nie udało się zapisać danych w przeglądarce. Zachowaj je przez eksport.'); return false; } }
function route() {
  const hash = location.hash.slice(1);
  const id = ['overview','projects','calendar','partners','preparation','rules'].includes(hash) ? hash : 'overview';
  $$('.view').forEach(el => { el.classList.toggle('active', el.id === id); });
  $$('.nav-link').forEach(el => { const active = el.hash === `#${id}`; el.classList.toggle('active', active); if(active) el.setAttribute('aria-current','page'); else el.removeAttribute('aria-current'); });
  $('#page-label').textContent = $(`.nav-link[href="#${id}"]`).textContent.replace(/\s+/g,' ').replace(/^[^\p{L}]+/u,'').replace(/\s+3$/,'').trim();
  document.title = `${$('#page-label').textContent} · Erasmus+ 2027 · ZSZ nr 5`;
  window.scrollTo({top:0, behavior:'instant'});
}
window.addEventListener('hashchange', route);
let sector = 'all';
function renderProjects() {
  const query = $('#project-search').value.toLocaleLowerCase('pl').trim();
  const projects = DATA.projects.filter(p => (sector === 'all' || p.sector === sector) && `${p.id} ${p.title} ${p.description} ${p.audience}`.toLocaleLowerCase('pl').includes(query));
  $('#project-empty').hidden = projects.length > 0;
  $('#project-grid').innerHTML = projects.map(p => `<article class="project-card"><div class="project-art ${p.color}"><span>${p.id}</span><div class="project-glyph" aria-hidden="true">${p.glyph}</div></div><div class="project-body"><div class="card-meta"><span class="sector-label">${p.sector}</span><span class="badge amber">Hipoteza</span></div><h3>${p.title}</h3><p>${p.description}</p><dl class="project-facts"><div><dt>Uczestnicy</dt><dd>${p.audience}</dd></div><div><dt>Forma</dt><dd>${p.activity}</dd></div></dl><button class="button secondary" data-project="${p.id}">Szczegóły koncepcji</button></div></article>`).join('');
}
$$('[data-sector]').forEach(button => button.addEventListener('click', () => { sector = button.dataset.sector; $$('[data-sector]').forEach(el => { el.classList.toggle('active', el === button); el.setAttribute('aria-pressed', String(el === button)); }); renderProjects(); }));
$('#project-search').addEventListener('input', renderProjects);
$('#project-grid').addEventListener('click', event => {
  const button = event.target.closest('[data-project]'); if (!button) return;
  const p = DATA.projects.find(item => item.id === button.dataset.project);
  const related = DATA.offers.filter(o => o.projectIds.includes(p.id));
  $('#project-detail').innerHTML = `<div class="dialog-content"><p class="eyebrow">${p.id} · ${p.sector} · HIPOTEZA PROJEKTOWA</p><h2 id="project-dialog-title">${p.title}</h2><p>${p.description}</p><dl><div><dt>Grupa</dt><dd>${p.audience}</dd></div><div><dt>Forma</dt><dd>${p.activity}</dd></div><div><dt>Ścieżka finansowania</dt><dd>Do ustalenia po kontroli akredytacji</dd></div><div><dt>Budżet / liczba osób</dt><dd>Nie ustalono</dd></div></dl><h3>Co musimy ustalić?</h3><ul>${p.needs.map(n => `<li>${n}</li>`).join('')}</ul><h3>Możliwi partnerzy do rozmowy</h3><p>${related.map(o => `${o.id}: ${o.name}`).join('; ')}. Powiązanie jest wstępne — szczegóły w rejestrze.</p><h3>Ważne przy planowaniu</h3><p>${p.note}</p></div>`;
  $('#project-dialog').setAttribute('aria-labelledby','project-dialog-title');
  $('#project-dialog').showModal();
});
$('#timeline').innerHTML = DATA.timeline.map(([date,label,title,description]) => `<div class="timeline-item"><span class="timeline-node" aria-hidden="true"></span><div><time datetime="${date}">${label}</time><strong>${title}</strong><p>${description}</p></div></div>`).join('');
$('#sources').innerHTML = DATA.sources.map(([title,description,url]) => `<a href="${url}" target="_blank" rel="noreferrer">${title}<small>${description}</small></a>`).join('');
function renderChecks() {
  const done = DATA.checks.filter(([id]) => state.checks[id]).length;
  $('#check-progress').textContent = `${done} z ${DATA.checks.length} wykonanych`;
  $('#progress').value = done; $('#progress').max = DATA.checks.length;
  $('#checklist').innerHTML = DATA.checks.map(([id,title,description]) => `<label class="check-row"><input type="checkbox" data-check="${id}" ${state.checks[id] ? 'checked' : ''}><span><strong>${title}</strong><small>${description}</small></span></label>`).join('');
}
$('#checklist').addEventListener('change', event => { const id = event.target.dataset.check; if(!id) return; state.checks[id] = event.target.checked; persist(); const done = DATA.checks.filter(([key]) => state.checks[key]).length; $('#check-progress').textContent = `${done} z ${DATA.checks.length} wykonanych`; $('#progress').value = done; });
function paragraph(label, value) { return value ? `<p><strong>${esc(label)}:</strong> ${esc(value)}</p>` : ''; }
function renderComparison() {
  const rows = [
    ['Kierunek', 'Irlandia i wiele deklarowanych lokalizacji', 'Teneryfa · Hiszpania'],
    ['Praktyki uczniów', 'Szeroki zakres; brak pracodawców dla ZSZ5', 'Branże i historyczne przykłady; brak miejsc dla ZSZ5'],
    ['Rozwój kadry', 'Job shadowing i kursy według maila', 'Staff weeks / outdoor learning według maila'],
    ['Program / cena', 'Do uzyskania', 'Do uzyskania'],
    ['Wizyta przygotowawcza', 'Deklarowana bezpłatna; warunki nieznane', 'Nie podano'],
    ['Rekomendacja', 'Rozmowa po doprecyzowaniu programu i gospodarzy', 'Rozmowa o praktykach zgodnych z zawodami szkoły']
  ];
  return `<div class="comparison-wrap"><table class="comparison"><caption>Dwie możliwości · porównanie wstępne</caption><thead><tr><th scope="col">Obszar</th><th scope="col">P-001 · WEA</th><th scope="col">P-002 · Tenerife</th></tr></thead><tbody>${rows.map(row => `<tr><th scope="row">${row[0]}</th><td>${row[1]}</td><td>${row[2]}</td></tr>`).join('')}</tbody></table></div>`;
}
function renderOffers() {
  const query = $('#offer-search').value.toLocaleLowerCase('pl').trim();
  const offers = [...DATA.offers, ...state.offers].filter(o => `${o.id} ${o.name} ${o.country} ${o.sector} ${o.type}`.toLocaleLowerCase('pl').includes(query));
  $('#offers-container').innerHTML = offers.length ? `<div class="section-title"><h2>Rejestr ofert</h2><span class="badge neutral">${DATA.offers.length + state.offers.length} ofert · 0 zweryfikowanych</span></div>${offers.map(o => `<article class="offer-item"><header><div><p class="eyebrow">${esc(o.id)} · ${esc(o.sector)}</p><h3>${esc(o.name)}</h3></div><span class="badge amber">${esc(o.status)}</span></header>${paragraph('Kierunek',o.country)}${paragraph('Zakres',o.type)}${paragraph('Koszt',o.cost || 'Nie podano')}<details><summary>Karta oferty, dopasowanie i pytania</summary>${paragraph('Rola',o.role)}${paragraph('Uczestnicy',o.participants)}${paragraph('Terminy',o.dates)}${paragraph('Deklaracje partnera',o.program)}${paragraph('Warunki i logistyka',o.conditions)}${paragraph('Kierunki szczegółowo',o.destinations)}${paragraph('Co sprawdzono',o.verified || 'Wpis własny; nie przeprowadzono weryfikacji')}${paragraph('Wstępna ocena dopasowania',o.assessment)}${paragraph('Braki i pytania',o.notes)}${paragraph('Pochodzenie danych',o.provenance || 'Własny wpis w tej przeglądarce')}${paragraph('Data oferty',o.date || 'Nie podano')}${(o.links || (safeUrl(o.source) ? [['Źródło oferty',o.source]] : [])).map(([label,url]) => safeUrl(url) ? `<p><a class="text-link" href="${esc(safeUrl(url))}" target="_blank" rel="noreferrer">${esc(label)}</a></p>` : '').join('')}${o.id.startsWith('L-') ? `<button class="remove-offer" data-remove="${esc(o.id)}">Usuń lokalną ofertę</button>` : ''}</details></article>`).join('')}` : `<div class="empty-state"><span class="empty-symbol" aria-hidden="true">◎</span><h2>Brak pasujących ofert</h2><p>Zmień wyszukiwane hasło lub dodaj własną ofertę.</p></div>`;
}
$('#offer-search').addEventListener('input', renderOffers);
$('#offers-container').addEventListener('click', event => { const button = event.target.closest('[data-remove]'); if (!button) return; state.offers = state.offers.filter(o => o.id !== button.dataset.remove); persist(); renderOffers(); toast('Usunięto lokalną ofertę.'); });
$('#add-offer').addEventListener('click', () => $('#offer-dialog').showModal());
$$('.dialog-close').forEach(button => button.addEventListener('click', () => button.closest('dialog').close()));
$$('dialog').forEach(dialog => dialog.addEventListener('click', event => { if (event.target !== dialog) return; const rect = dialog.getBoundingClientRect(); if(event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close(); }));
$('#offer-form').addEventListener('submit', event => {
  event.preventDefault();
  const raw = Object.fromEntries(new FormData(event.target));
  try { state = validateState({ checks: state.checks, offers: [...state.offers, raw] }); } catch(error) { toast(error.message); return; }
  const saved = persist(); renderOffers(); $('#offer-dialog').close(); event.target.reset(); if (saved) toast('Oferta zapisana lokalnie. Pamiętaj o eksporcie kopii.');
});
function exportData() {
  const payload = JSON.stringify({format:'zsz5-erasmus-2027',version:1,exportedAt:new Date().toISOString(),...state},null,2);
  const url = URL.createObjectURL(new Blob([payload],{type:'application/json'}));
  const link = document.createElement('a'); link.href = url; link.download = 'erasmus-zsz5-dane-lokalne.json'; link.click(); setTimeout(() => URL.revokeObjectURL(url),1000);
  toast('Wyeksportowano własne oferty i checklistę. Dwie oferty bazowe są zapisane w repozytorium.');
}
$('#export-data').addEventListener('click', exportData); $('#export-prep').addEventListener('click', exportData);
$('#import-data').addEventListener('click', () => $('#import-file').click());
$('#import-file').addEventListener('change', async event => {
  const file = event.target.files[0]; if(!file) return;
  try {
    if(file.size > 2_000_000) throw new Error('Plik jest zbyt duży (maks. 2 MB).');
    const parsed = JSON.parse(await file.text());
    if(parsed.format !== 'zsz5-erasmus-2027' || parsed.version !== 1) throw new Error('To nie jest obsługiwany eksport tego panelu.');
    const imported = validateState(parsed);
    const combined = [...state.offers];
    for (const offer of imported.offers) if(!combined.some(existing => offerFields.every(field => (existing[field] || '') === offer[field]))) combined.push(offer);
    const checks = Object.fromEntries(DATA.checks.map(([id]) => [id, state.checks[id] === true || imported.checks[id] === true]));
    state = validateState({checks, offers:combined});
    const saved = persist(); renderOffers(); renderChecks(); if(saved) toast('Połączono import z lokalnymi danymi. Zachowano wykonane punkty i pominięto duplikaty ofert.');
  } catch(error) { toast(`Import nie powiódł się: ${error.message}`); }
  event.target.value = '';
});
$('#partners .local-note').insertAdjacentHTML('beforebegin', renderComparison());
renderProjects(); renderChecks(); renderOffers(); route();
if(storageNotice) toast(storageNotice);
