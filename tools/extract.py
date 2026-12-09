"""Extrai questões dos HTMLs salvos de resultados do Google Forms."""
import bs4, sys, json, re, glob, os

def clean(t):
    t = t.replace('​', '').replace('\xa0', ' ')
    return re.sub(r'[ \t]+', ' ', t).strip()

SEP = ', resposta para '

def parse_grid(it, title, corr_box, got, total, path):
    rows, cols, sel, corr = [], [], {}, {}
    for o in it.find_all(attrs={'role': ['radio', 'checkbox']}):
        lab = clean(o.get('aria-label') or '')
        if SEP not in lab: continue
        col, row = lab.split(SEP, 1)
        if row not in rows: rows.append(row)
        if col not in cols: cols.append(col)
        if o.get('aria-checked') != 'true': continue
        if id(o) in corr_box: corr.setdefault(row, set()).add(col)
        else: sel.setdefault(row, set()).add(col)
    answer = {}
    for r in rows:
        a = corr.get(r) or sel.get(r)
        answer[r] = sorted(a) if a else None
    return dict(type='match', q=title, rows=rows, cols=cols, answer=answer, pts=f'{got}/{total}',
                src=os.path.basename(path), feedback=[])

def parse(path):
    s = bs4.BeautifulSoup(open(path, encoding='utf-8').read(), 'html.parser')
    for t in s(['script', 'style']): t.decompose()
    out = []
    top = [i for i in s.select('[role=listitem]') if not i.find_parent(attrs={'role': 'listitem'})]
    for it in top:
        note = it.find(attrs={'role': 'note'}, class_='RGoode')
        if not note: continue
        got, total = map(int, note.get_text().split('/'))
        heads = [h for h in it.find_all(attrs={'role': 'heading'})]
        title_el = heads[0]
        title = '\n'.join(clean(x) for x in title_el.get_text('\n').split('\n') if clean(x) and clean(x) != '*')
        corr_head = next((h for h in heads if clean(h.get_text()) in ('Resposta correta', 'Respostas corretas')), None)
        corr_box = set(map(id, corr_head.find_all_next(attrs={'role': ['radio', 'checkbox']}))) if corr_head else set()
        opts, sel, corr_shown = [], [], []
        for o in it.find_all(attrs={'role': ['radio', 'checkbox']}):
            lab = clean(o.get('aria-label') or o.get('data-value') or o.get_text())
            if id(o) in corr_box:
                corr_shown.append(lab); continue
            if lab not in opts: opts.append(lab)
            if o.get('aria-checked') == 'true': sel.append(lab)
        fb = [clean(x.get_text(' ')) for x in it.find_all(class_=re.compile('^(sIQxvc|NkWtfc)$'))]
        if any(', resposta para ' in o for o in opts):
            out.append(parse_grid(it, title, corr_box, got, total, path)); continue
        if corr_shown: correct = corr_shown
        elif got == total: correct = sel
        else: correct = None
        out.append(dict(q=title, options=opts, correct=correct, selected=sel, pts=f'{got}/{total}', src=os.path.basename(path), feedback=fb))
    return out

if __name__ == '__main__':
    allq = []
    for p in sorted(glob.glob(os.path.join(sys.argv[1], '*.html'))):
        r = parse(p); print(os.path.basename(p), len(r), 'sem gabarito:', sum(1 for x in r if x.get('correct', 1) is None or (x.get('type')=='match' and None in x['answer'].values())), file=sys.stderr)
        allq += r
    json.dump(allq, open(sys.argv[2], 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
