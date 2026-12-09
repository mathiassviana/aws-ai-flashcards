# Flashcards AWS Certified AI Practitioner (AIF-C01)

Site estático de estudo com **415 questões** (sem repetições, todas em português, nomes de serviços AWS no original)
e **89 cartões de conceito com analogias**, no estilo flashcard.

## Como usar

### GitHub Codespaces
1. Abra o repositório em um Codespace (**Code → Codespaces → Create codespace**).
2. O servidor sobe sozinho na porta **8000** e a prévia abre automaticamente.
   Se não abrir, rode `python3 -m http.server 8000` e abra a aba **Ports**.

### Localmente
Abra `index.html` direto no navegador, ou rode `python -m http.server 8000` e acesse http://localhost:8000.

### GitHub Pages (opcional)
Settings → Pages → Deploy from a branch → `main` / raiz. Não há etapa de build.

## Funcionalidades
- **Questões**: escolha a alternativa (ou associe as colunas), vire o cartão e veja a resposta correta com a **Analogia** do serviço/conceito envolvido.
- **Conceitos & Analogias**: os cartões do PDF de dicas + serviços e conceitos cobrados nas questões.
- Marque **Sabia / Não sabia**; o progresso fica salvo no navegador (localStorage).
- Filtros por tema, situação, busca livre e embaralhamento.
- Atalhos: `Espaço` vira, `←`/`→` navegam, `1` não sabia, `2` sabia.

## Estrutura
```
index.html              página
assets/css/style.css    visual (inspirado no PDF de dicas)
assets/js/app.js        lógica dos flashcards
data/questions.js       questões (gerado)
data/concepts.js        conceitos e analogias (gerado)
tools/extract.py        extrai questões dos HTMLs de resultado do Google Forms
tools/build.py          deduplica, aplica traduções/correções e gera data/*.js
tools/concepts.json     conceitos, analogias e palavras-chave de vínculo
tools/translations/     traduções das questões que estavam em inglês
```

## Regenerar os dados
Coloque os HTMLs de resultado na raiz e rode:
```bash
pip install beautifulsoup4
python tools/build.py
```
Os HTMLs de resultado estão no `.gitignore` porque contêm dados pessoais.
