"""Gera data/questions.js e data/concepts.js a partir dos HTMLs de resultados.

Uso (na raiz do projeto):  python tools/build.py
Os HTMLs de resultado do Google Forms devem estar na raiz (não são versionados).
"""
import difflib, glob, json, os, re, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'tools'))
from extract import parse  # noqa: E402

EN_WORDS = set('the a company wants which what to of and is that for with'.split())
DROP = {259: 74, 319: 196}          # duplicatas: id -> id mantido
ANSWER_FIX = {246: {'1': [3]}}      # "decisões explicáveis" -> Transparência
FORCE_LANG = {315: 'en'}
GENERIC = {'fm', 'bedrock', 'lifecycle', 'genaiuse', 'respai', 'sagemaker'}


def norm(t):
    return ' '.join(re.sub(r'[^a-z0-9à-ú ]', ' ', t.lower()).split())


def load_items():
    raw = []
    for p in sorted(glob.glob(os.path.join(ROOT, '*.html'))):
        if os.path.basename(p) == 'index.html':
            continue
        raw += parse(p)
    items = []
    for x in raw:
        if x.get('type') == 'match':
            cols = x['cols']
            ans = {str(i): [cols.index(c) for c in x['answer'][r]] for i, r in enumerate(x['rows'])}
            it = dict(t='match', q=x['q'], rows=x['rows'], cols=cols, ans=ans)
        else:
            o = x['options']
            it = dict(t='mc', q=x['q'], opts=o, ans=sorted(o.index(c) for c in x['correct']))
        w = norm(x['q']).split()
        it['lang'] = 'en' if sum(t in EN_WORDS for t in w) / max(len(w), 1) > 0.12 else 'pt'
        it['src'] = [x['src']]
        it['_k'] = norm(x['q'] + ' ' + ' '.join(sorted(it.get('opts') or it['cols'])))
        items.append(it)
    uniq = []
    for it in items:
        for u in uniq:
            if u['lang'] == it['lang'] and difflib.SequenceMatcher(None, it['_k'], u['_k']).ratio() > 0.92:
                u['src'] += it['src']
                break
        else:
            uniq.append(it)
    for i, u in enumerate(uniq):
        u['id'] = i + 1
    return uniq


def load_translations():
    tr, cur = {}, None
    for p in sorted(glob.glob(os.path.join(ROOT, 'tools', 'translations', '*.txt'))):
        for line in open(p, encoding='utf-8').read().splitlines():
            m = re.match(r'#(\d+) (.*)', line)
            if m:
                cur = tr[int(m.group(1))] = dict(q=[m.group(2)], opts=[], rows=[], cols=[])
                continue
            m = re.match(r'  (R|C)?(\d+)\) (.*)', line)
            if m:
                key = {'R': 'rows', 'C': 'cols', None: 'opts'}[m.group(1)]
                cur[key].append(m.group(3))
            elif line.strip():
                cur['q'].append(line)
    return tr


# Correções nas questões que já vieram em português (tradução automática do formulário)
PT_FIXES = [
    (r'Cartões de Serviço AWS AI', 'AWS AI Service Cards'),
    (r'AWS AI Cartões de Serviço', 'AWS AI Service Cards'),
    (r'Configuração AWS', 'AWS Config'),
    (r'Amazon Q em Amazon EC2', 'Amazon Q in Amazon EC2'),
    (r'Amazon Q no Chatbot AWS', 'Amazon Q in AWS Chatbot'),
    (r'K-médias', 'K-means'),
    (r'K-Nearest Neighbors\(k-NN\)', 'K-Nearest Neighbors (k-NN)'),
    (r'Pontuação do Substituto Orientado para Recordação na Avaliação de Gisting \(ROUGE\)',
     'Recall-Oriented Understudy for Gisting Evaluation (ROUGE)'),
    (r'Substituto orientado para a recordação para avaliação de resumo \(ROUGE\)',
     'Recall-Oriented Understudy for Gisting Evaluation (ROUGE)'),
    (r'Avaliação Bilíngue - Aluno Substituto \(BLEU\)', 'Bilingual Evaluation Understudy (BLEU)'),
    (r'Erro quadrático médio \(RMSE\)', 'Raiz do erro quadrático médio (RMSE)'),
    (r'Amazon Armazenamento de Blocos Elástico \(Amazon EBS\)', 'Amazon Elastic Block Store (Amazon EBS)'),
    (r'Amazon Sistema de Arquivos Elástico \(Amazon EFS\)', 'Amazon Elastic File System (Amazon EFS)'),
    (r'notebooks do Studio Amazon SageMaker', 'notebooks do Amazon SageMaker Studio'),
    (r'dos notebooks Amazon S3 para', 'do Amazon S3 para'),
    (r'Difusão Estável', 'Stable Diffusion'),
    (r'^Incorporações$', 'Embeddings (incorporações)'),
    (r'^Fichas$', 'Tokens'),
    (r'Amazon Inspetor', 'Amazon Inspector'),
    (r'AWS Gerente de Segredos', 'AWS Secrets Manager'),
    (r'AWS Troca de Dados', 'AWS Data Exchange'),
    (r'modelo Titan Amazon \(FM\)', 'modelo Amazon Titan (FM)'),
    (r'uma base de conhecimento Amazon Bedrock', 'uma Amazon Bedrock Knowledge Base'),
    (r'Amazon Bedrock parques infantis', 'Amazon Bedrock playgrounds'),
    (r'Inferência Sem Servidor Amazon SageMaker', 'Amazon SageMaker Serverless Inference'),
    (r'Modelo de incorporação multimodal', 'Modelo de embeddings multimodal'),
    (r'Modelo de incorporação de texto', 'Modelo de embeddings de texto'),
    (r'Registro de Modelos Amazon SageMaker', 'Amazon SageMaker Model Registry'),
    (r'Matriz de Escopo de Segurança Generativa AI', 'Generative AI Security Scoping Matrix'),
    (r'Construindo um aplicativo usando um gerador de terceiros existente AI foundation model \(FM\)\.',
     'Construindo um aplicativo usando um foundation model (FM) de IA generativa de terceiros já existente.'),
    (r'que possui recursos generativos incorporados', 'que possui recursos de IA generativa incorporados'),
    (r'Amazon SageMaker pontos finais', 'Amazon SageMaker endpoints'),
    (r'Amazon EC2 Série (\w+)', r'Instâncias Amazon EC2 \1'),
    (r'receita Amazon Personalize de Tendências Atuais', 'receita Trending-Now do Amazon Personalize'),
    (r'Detector de Fraudes Amazon', 'Amazon Fraud Detector'),
    (r'^Repintura$', 'Inpainting (repintura)'),
    (r'^Do menor para o maior prompting$', 'Least-to-most prompting'),
    (r'^Cadeia de pensamento prompting$', 'Chain-of-thought prompting'),
    (r'Qual ataque prompting', 'Qual ataque de prompt'),
    (r'Trocas de persona solicitadas', 'Troca de persona via prompt'),
    (r'o modelo prompt', 'o template de prompt'),
    (r'Crie um modelo prompt', 'Crie um template de prompt'),
    (r'Engenharia de recursos', 'Feature engineering (engenharia de features)'),
    (r'Adicione mais recursos aos dados', 'Adicione mais features aos dados'),
    (r'termos \(embeddings\)', 'embeddings'),
    (r'Amazon RedShift', 'Amazon Redshift'),
    (r'modelo fundamental \(FM\)', 'foundation model (FM)'),
    (r'modelo foundation model \(FM\)', 'foundation model (FM)'),
    (r'Pontuação da Área Sob a Curva ROC \(AUC\)', 'Área sob a curva ROC (AUC)'),
    (r'Pontuação R-squared', 'R-quadrado (R²)'),
    (r'entrada prompt', 'entrada (prompt)'),
    (r'saída tokens', 'saída em tokens'),
    (r'entradas tokens', 'tokens de entrada'),
    (r'usuário prompt', 'prompt do usuário'),
    (r'contexto prompt', 'contexto do prompt'),
    (r'resposta prompt', 'resposta'),
    (r'conjuntos de dados prompt', 'conjuntos de dados de prompts'),
    (r'técnicas prompt engineering', 'técnicas de prompt engineering'),
    (r'técnica prompt engineering', 'técnica de prompt engineering'),
    (r'estratégia prompt engineering', 'estratégia de prompt engineering'),
    (r'aprendizado com poucos exemplos', 'aprendizado com poucos exemplos (few-shot)'),
    # "AI" -> "IA" (mantendo nomes oficiais)
    (r'modelos generativos AI', 'modelos de IA generativa'),
    (r'modelo generativo AI', 'modelo de IA generativa'),
    (r'modelo generativo \(AI\)', 'modelo de IA generativa'),
    (r'aplicativos generativos AI', 'aplicativos de IA generativa'),
    (r'aplicativo generativo AI', 'aplicativo de IA generativa'),
    (r'solução generativa baseada em AI', 'solução baseada em IA generativa'),
    (r'o AI generativo', 'a IA generativa'),
    (r'Uma empresa AI', 'Uma empresa de IA'),
    (r'usar o AI', 'usar a IA'),
    (r'do AI', 'de IA'),
    (r'\b(solução|soluções|aplicativo|aplicativos|ferramenta|processo) AI\b', r'\1 de IA'),
    (r'baseado em AI', 'baseado em IA'),
    (r'profissional AI', 'profissional de IA'),
    (r'operacionais AI', 'de IA em operação'),
    (r'modelo AI\b', 'modelo de IA'),
    (r'garantir IA responsável', 'garantir IA responsável'),
    (r'(?<!SageMaker )(?<!Augmented )(?<!AWS )(?<!Generative )\bAI\b', 'IA'),
    (r'\b(modelos?|algoritmos?|equipe|pipeline|pesquisa|estratégia|móvel|prescritivos|sistema) ML\b', r'\1 de ML'),
    (r'\bmodelo de IA\b', 'modelo de IA'),
    (r'serviços AWS', 'serviços da AWS'),
    (r'serviço do AWS', 'serviço da AWS'),
    (r'serviço AWS', 'serviço da AWS'),
    (r'recurso do AWS', 'recurso da AWS'),
    (r'recurso de AWS', 'recurso da AWS'),
    (r'recurso AWS', 'recurso da AWS'),
    (r'solução AWS', 'solução da AWS'),
    (r'Qual serviço \(AWS\)', 'Qual serviço da AWS'),
]


def fix_pt(t):
    for a, b in PT_FIXES:
        t = re.sub(a, b, t)
    return t[:1].upper() + t[1:] if t else t


def match_concepts(concepts, texts):
    found = []
    for c in concepts:
        for kw in c['kw']:
            if any(re.search(kw, t, flags=re.M) for t in texts):
                found.append(c['id'])
                break
    return found


def main():
    uniq = load_items()
    tr = load_translations()
    concepts = json.load(open(os.path.join(ROOT, 'tools', 'concepts.json'), encoding='utf-8'))
    out = []
    for u in uniq:
        if u['id'] in DROP:
            continue
        lang = FORCE_LANG.get(u['id'], u['lang'])
        if lang == 'en':
            t = tr.get(u['id'])
            assert t, f"sem tradução para #{u['id']}"
            if u['t'] == 'mc':
                assert len(t['opts']) == len(u['opts']), u['id']
                u['opts'] = t['opts']
            else:
                assert len(t['rows']) == len(u['rows']) and len(t['cols']) == len(u['cols']), u['id']
                u['rows'], u['cols'] = t['rows'], t['cols']
            u['q'] = '\n'.join(t['q'])
        else:
            u['q'] = '\n'.join(fix_pt(l) for l in u['q'].split('\n'))
            for k in ('opts', 'rows', 'cols'):
                if k in u:
                    u[k] = [fix_pt(o) for o in u[k]]
        if u['id'] in ANSWER_FIX:
            u['ans'].update(ANSWER_FIX[u['id']])
        if u['t'] == 'mc':
            correct = [u['opts'][i] for i in u['ans']]
        else:
            correct = [u['cols'][j] for v in u['ans'].values() for j in v]
        prim = match_concepts(concepts, correct)
        sec = [c for c in match_concepts(concepts, [u['q']]) if c not in prim]
        if prim:  # conceitos genéricos só entram se nada mais específico foi achado
            sec = [c for c in sec if c not in GENERIC]
        q = dict(id=u['id'], t=u['t'], q=u['q'], ans=u['ans'], c=prim + sec, src=sorted(set(
            re.sub(r'^.*?(Simulado.*)\.html$', r'\1', s) for s in u['src'])))
        if u['t'] == 'mc':
            q['o'] = u['opts']
        else:
            q['rows'], q['cols'] = u['rows'], u['cols']
        out.append(q)
    for c in concepts:
        c.pop('kw', None)
    os.makedirs(os.path.join(ROOT, 'data'), exist_ok=True)
    with open(os.path.join(ROOT, 'data', 'questions.js'), 'w', encoding='utf-8') as f:
        f.write('// Gerado por tools/build.py — não edite manualmente.\nwindow.QUESTIONS = ')
        json.dump(out, f, ensure_ascii=False, separators=(',', ':'))
        f.write(';\n')
    with open(os.path.join(ROOT, 'data', 'concepts.js'), 'w', encoding='utf-8') as f:
        f.write('// Gerado por tools/build.py a partir de tools/concepts.json.\nwindow.CONCEPTS = ')
        json.dump(concepts, f, ensure_ascii=False, indent=1)
        f.write(';\n')
    nocon = [q['id'] for q in out if not q['c']]
    print(f'{len(out)} questões ({sum(q["t"] == "match" for q in out)} de associação); '
          f'{len(concepts)} conceitos; sem conceito vinculado: {nocon}')


if __name__ == '__main__':
    main()
