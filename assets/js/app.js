(() => {
  'use strict';

  const QUESTIONS = window.QUESTIONS || [];
  const CONCEPTS = window.CONCEPTS || [];
  const CBYID = Object.fromEntries(CONCEPTS.map(c => [c.id, c]));
  const LETTERS = 'ABCDEFGH';
  const STORE = 'aifc01-progress-v1';

  const $ = sel => document.querySelector(sel);
  const el = (tag, attrs = {}, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k === 'class') n.className = v;
      else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v === true ? '' : v);
    }
    for (const k of kids.flat()) if (k != null && k !== false) n.append(k.nodeType ? k : document.createTextNode(k));
    return n;
  };

  // progresso: { "q:12": "know" | "dont", "c:rag": ... }
  let progress = {};
  try { progress = JSON.parse(localStorage.getItem(STORE)) || {}; } catch { progress = {}; }
  const save = () => { try { localStorage.setItem(STORE, JSON.stringify(progress)); } catch { /* modo privado */ } };

  const state = {
    mode: 'q', text: '', cat: '', status: 'all', concept: '',
    shuffled: { q: false, c: false }, order: { q: null, c: null },
    idx: { q: 0, c: 0 }, list: [], flipped: false, sel: null,
  };

  const qCats = q => [...new Set(q.c.map(id => CBYID[id]?.cat).filter(Boolean))];
  const keyOf = item => (state.mode === 'q' ? 'q:' : 'c:') + item.id;
  const isMulti = q => q.t === 'mc' && q.ans.length > 1;
  const norm = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

  function textOf(item) {
    if (state.mode === 'c') return [item.title, item.cat, item.ana, ...item.pts].join(' ');
    return [item.q, ...(item.o || []), ...(item.rows || []), ...(item.cols || []), ...item.c.map(id => CBYID[id]?.title || '')].join(' ');
  }

  function shuffle(a) {
    const r = a.slice();
    for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; }
    return r;
  }

  function source() {
    const all = state.mode === 'q' ? QUESTIONS : CONCEPTS;
    if (!state.order[state.mode]) state.order[state.mode] = all.map((_, i) => i);
    return state.order[state.mode].map(i => all[i]);
  }

  function applyFilters(keepCurrent) {
    const cur = state.list[state.idx[state.mode]];
    const t = norm(state.text.trim());
    state.list = source().filter(item => {
      if (t && !norm(textOf(item)).includes(t)) return false;
      if (state.cat && (state.mode === 'q' ? !qCats(item).includes(state.cat) : item.cat !== state.cat)) return false;
      if (state.mode === 'q' && state.concept && !item.c.includes(state.concept)) return false;
      const st = progress[keyOf(item)];
      if (state.status === 'new' && st) return false;
      if ((state.status === 'know' || state.status === 'dont') && st !== state.status) return false;
      return true;
    });
    let i = keepCurrent && cur ? state.list.indexOf(cur) : -1;
    state.idx[state.mode] = i >= 0 ? i : Math.min(state.idx[state.mode], Math.max(state.list.length - 1, 0));
    if (!keepCurrent) state.idx[state.mode] = 0;
    render();
  }

  function fillCats() {
    const cats = [...new Set(CONCEPTS.map(c => c.cat))].sort((a, b) => a.localeCompare(b, 'pt'));
    const sel = $('#cat');
    sel.replaceChildren(el('option', { value: '' }, 'Todos os temas'), ...cats.map(c => el('option', { value: c }, c)));
    sel.value = state.cat;
  }

  function updateStats() {
    const all = state.mode === 'q' ? QUESTIONS : CONCEPTS;
    const pre = state.mode === 'q' ? 'q:' : 'c:';
    let know = 0, dont = 0;
    for (const it of all) { const s = progress[pre + it.id]; if (s === 'know') know++; else if (s === 'dont') dont++; }
    const label = state.mode === 'q' ? 'questões' : 'conceitos';
    $('#statsText').textContent = `${all.length} ${label} · Sabia: ${know} · Não sabia: ${dont} · Não vistas: ${all.length - know - dont}`;
    $('#bar').style.width = `${(100 * know / Math.max(all.length, 1)).toFixed(1)}%`;
  }

  function renderChip() {
    const chip = $('#chip');
    if (state.mode === 'q' && state.concept) {
      chip.hidden = false;
      chip.replaceChildren('Conceito: ' + (CBYID[state.concept]?.title || state.concept),
        el('button', { 'aria-label': 'Remover filtro de conceito', onclick: () => { state.concept = ''; applyFilters(); } }, '✕'));
    } else chip.hidden = true;
  }

  // ---------- renderização ----------
  function render() {
    renderChip();
    updateStats();
    const stage = $('#stage');
    const n = state.list.length, i = state.idx[state.mode];
    $('#counter').textContent = n ? `${i + 1} / ${n}` : '0 / 0';
    $('#prev').disabled = i <= 0;
    $('#next').disabled = i >= n - 1;
    state.flipped = false;
    state.sel = null;
    if (!n) {
      stage.replaceChildren(el('div', { class: 'empty' }, 'Nenhum cartão encontrado com esses filtros.'));
      return;
    }
    const item = state.list[i];
    const card = state.mode === 'q' ? questionCard(item) : conceptCard(item);
    stage.replaceChildren(card);
  }

  function statusTag(item) {
    const s = progress[keyOf(item)];
    if (s === 'know') return el('span', { class: 'tag status-know' }, '✓ Sabia');
    if (s === 'dont') return el('span', { class: 'tag status-dont' }, '✗ Não sabia');
    return null;
  }

  function paragraphs(text) { return text.split('\n').filter(Boolean).map(t => el('p', {}, t)); }

  function rateButtons(item) {
    return el('div', { class: 'actions' },
      el('button', { class: 'btn dont', onclick: () => rate(item, 'dont') }, 'Não sabia (1)'),
      el('button', { class: 'btn know', onclick: () => rate(item, 'know') }, 'Sabia (2)'));
  }

  function faceFooter(...right) {
    return el('footer', {}, el('span', {}, 'AWS Certified AI Practitioner (AIF-C01)'), el('div', { class: 'actions' }, ...right));
  }

  function questionCard(q) {
    state.sel = q.t === 'mc' ? new Set() : {};
    const front = el('section', { class: 'face front' },
      el('header', {}, el('h2', {}, `Questão ${q.id}`),
        el('div', { class: 'actions' }, statusTag(q), el('span', { class: 'tag' }, q.src.join(' · ')))),
      el('div', { class: 'body' }, paragraphs(q.q), q.t === 'mc' ? mcOptions(q) : matchTable(q)),
      faceFooter(el('button', { class: 'btn flip', onclick: flip }, 'Ver resposta (Espaço)')));
    const back = el('section', { class: 'face back', 'aria-hidden': 'true' });
    const card = el('article', { class: 'card' }, front, back);
    card._fillBack = () => back.replaceChildren(...questionBack(q));
    return card;
  }

  function mcOptions(q) {
    const multi = isMulti(q);
    const list = el('ul', { class: 'opts' }, q.o.map((o, i) => el('li', {},
      el('button', {
        'aria-pressed': 'false',
        onclick: e => {
          const b = e.currentTarget;
          if (!multi) { state.sel.clear(); list.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', 'false')); }
          if (state.sel.has(i)) { state.sel.delete(i); b.setAttribute('aria-pressed', 'false'); }
          else { state.sel.add(i); b.setAttribute('aria-pressed', 'true'); }
        },
      }, el('span', { class: 'letter' }, LETTERS[i]), el('span', {}, o)))));
    return [multi ? el('p', { class: 'multi' }, `Selecione ${q.ans.length} opções.`) : null, list];
  }

  function matchTable(q) {
    return el('table', { class: 'match' }, el('tbody', {}, q.rows.map((r, ri) => el('tr', {},
      el('td', {}, r),
      el('td', {}, el('select', {
        'aria-label': r,
        onchange: e => { state.sel[ri] = e.target.value === '' ? undefined : +e.target.value; },
      }, el('option', { value: '' }, '— escolha —'), q.cols.map((c, ci) => el('option', { value: ci }, c))))))));
  }

  function questionBack(q) {
    const answered = q.t === 'mc' ? state.sel.size > 0 : Object.values(state.sel).some(v => v !== undefined);
    let right = true, left;
    if (q.t === 'mc') {
      const correct = new Set(q.ans);
      right = correct.size === state.sel.size && [...state.sel].every(i => correct.has(i));
      left = el('ul', { class: 'answers' }, q.o.map((o, i) => {
        const ok = correct.has(i), picked = state.sel.has(i);
        if (!ok && !picked) return null;
        return el('li', { class: ok ? 'ok' : 'bad' }, el('span', { class: 'mark' }, ok ? '✓' : '✗'), `${LETTERS[i]}) ${o}`,
          !ok ? el('small', {}, 'sua escolha') : null);
      }));
    } else {
      left = el('ul', { class: 'answers' }, q.rows.map((r, ri) => {
        const corr = q.ans[String(ri)] || [];
        const pick = state.sel[ri];
        const ok = pick === undefined || corr.includes(pick);
        if (!corr.includes(pick)) right = false;
        return el('li', { class: 'ok' }, el('small', {}, r), el('span', { class: 'mark' }, '✓'), corr.map(c => q.cols[c]).join(' / '),
          !ok ? el('small', { style: `color:var(--bad)` }, `sua escolha: ${q.cols[pick]}`) : null);
      }));
    }
    const result = answered ? el('p', { class: 'result ' + (right ? 'ok' : 'bad') }, right ? 'Você acertou!' : 'Resposta incorreta.') : null;
    const ana = q.c.slice(0, 2).map(id => analogyBox(CBYID[id], true));
    const recap = q.q.split('\n').filter(Boolean).pop();
    return [
      el('header', {}, el('h2', {}, `Questão ${q.id} — Resposta`), statusTag(q)),
      el('div', { class: 'body' }, el('div', { class: 'back-grid' },
        el('div', {}, el('p', { class: 'qrecap' }, recap), result, left),
        el('div', {}, ana))),
      faceFooter(el('button', { class: 'btn flip', onclick: flip }, 'Voltar'), rateButtons(q)),
    ];
  }

  function analogyBox(c, withLink) {
    if (!c) return null;
    const count = QUESTIONS.filter(q => q.c.includes(c.id)).length;
    return el('div', { class: 'analogy' },
      el('h3', {}, 'Analogia'),
      el('p', { class: 'svc' }, c.title),
      el('p', {}, c.ana),
      el('details', {}, el('summary', {}, 'O que é'), el('ul', {}, c.pts.map(p => el('li', {}, p)))),
      withLink && count > 1 ? el('button', { class: 'rel', onclick: () => goConcept(c.id) }, `Ver as ${count} questões sobre ${c.title}`) : null);
  }

  function conceptCard(c) {
    const count = QUESTIONS.filter(q => q.c.includes(c.id)).length;
    const front = el('section', { class: 'face front' },
      el('header', {}, el('h2', {}, c.cat), el('div', { class: 'actions' }, statusTag(c), c.pdf ? el('span', { class: 'tag' }, 'Dicas (PDF)') : null)),
      el('div', { class: 'body concept-front' },
        el('p', { class: 'big' }, c.title),
        el('p', { class: 'cat' }, 'Qual a função e a analogia deste serviço/conceito?')),
      faceFooter(el('button', { class: 'btn flip', onclick: flip }, 'Virar (Espaço)')));
    const back = el('section', { class: 'face back', 'aria-hidden': 'true' },
      el('header', {}, el('h2', {}, c.title), statusTag(c)),
      el('div', { class: 'body concept-back' },
        el('ul', {}, c.pts.map(p => el('li', {}, p))),
        el('div', {}, el('div', { class: 'analogy' }, el('h3', {}, 'Analogia'), el('p', {}, c.ana)),
          count ? el('button', { class: 'ghost', onclick: () => goConcept(c.id) }, `Praticar ${count} questões`) : null)),
      faceFooter(el('button', { class: 'btn flip', onclick: flip }, 'Voltar'), rateButtons(c)));
    return el('article', { class: 'card' }, front, back);
  }

  // ---------- ações ----------
  function flip() {
    const card = $('#stage .card');
    if (!card) return;
    if (!state.flipped && card._fillBack) card._fillBack();
    state.flipped = !state.flipped;
    card.classList.toggle('flipped', state.flipped);
    card.querySelector('.front').setAttribute('aria-hidden', String(state.flipped));
    card.querySelector('.back').setAttribute('aria-hidden', String(!state.flipped));
    const target = card.querySelector(state.flipped ? '.back .btn.flip' : '.front .btn.flip');
    target && target.focus({ preventScroll: true });
  }

  function rate(item, value) {
    progress[keyOf(item)] = value;
    save();
    const filtered = state.status !== 'all';
    if (filtered) { applyFilters(true); return; }
    move(1, true);
  }

  function move(d, force) {
    const n = state.list.length;
    const i = state.idx[state.mode] + d;
    if (i < 0 || i >= n) { if (force) render(); return; }
    state.idx[state.mode] = i;
    render();
  }

  function setMode(mode) {
    state.mode = mode;
    document.querySelectorAll('.tabs button').forEach(b => b.setAttribute('aria-selected', String(b.dataset.mode === mode)));
    $('#shuffle').textContent = state.shuffled[mode] ? 'Ordem original' : 'Embaralhar';
    $('#search').placeholder = mode === 'q' ? 'Buscar (ex.: Guardrails, RAG, Clarify)…' : 'Buscar conceito…';
    applyFilters(true);
  }

  function goConcept(id) {
    state.concept = id; state.text = ''; state.cat = ''; state.status = 'all';
    $('#search').value = ''; $('#cat').value = ''; $('#status').value = 'all';
    if (state.mode !== 'q') setMode('q'); else applyFilters();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // ---------- eventos ----------
  document.querySelectorAll('.tabs button').forEach(b => b.addEventListener('click', () => setMode(b.dataset.mode)));
  $('#search').addEventListener('input', e => { state.text = e.target.value; applyFilters(); });
  $('#cat').addEventListener('change', e => { state.cat = e.target.value; applyFilters(); });
  $('#status').addEventListener('change', e => { state.status = e.target.value; applyFilters(); });
  $('#shuffle').addEventListener('click', () => {
    const m = state.mode, len = (m === 'q' ? QUESTIONS : CONCEPTS).length;
    state.shuffled[m] = !state.shuffled[m];
    const base = [...Array(len).keys()];
    state.order[m] = state.shuffled[m] ? shuffle(base) : base;
    $('#shuffle').textContent = state.shuffled[m] ? 'Ordem original' : 'Embaralhar';
    applyFilters();
  });
  $('#prev').addEventListener('click', () => move(-1));
  $('#next').addEventListener('click', () => move(1));
  $('#reset').addEventListener('click', () => {
    if (!confirm('Zerar todo o progresso (Sabia / Não sabia) salvo neste navegador?')) return;
    progress = {}; save(); applyFilters(true);
  });
  document.addEventListener('keydown', e => {
    const tag = e.target.tagName;
    if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA' || e.ctrlKey || e.metaKey || e.altKey) return;
    const item = state.list[state.idx[state.mode]];
    if (e.key === ' ' || (e.key === 'Enter' && tag !== 'BUTTON')) { e.preventDefault(); flip(); }
    else if (e.key === 'ArrowRight') move(1);
    else if (e.key === 'ArrowLeft') move(-1);
    else if (e.key === '1' && item) rate(item, 'dont');
    else if (e.key === '2' && item) rate(item, 'know');
  });

  fillCats();
  applyFilters();
})();
