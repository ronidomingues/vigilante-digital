# md2tex.py — manual de uso

Como gerar os PDFs da documentação do projeto a partir dos arquivos Markdown, conferir o resultado e resolver os problemas mais comuns.

## 1. Antes de começar

Você precisa de três coisas instaladas:

| O quê | Para quê | Como conferir |
|---|---|---|
| Python 3 | Rodar o gerador | `python3 --version` |
| XeLaTeX (TeX Live) | Compilar o PDF | `xelatex --version` |
| Fontes DejaVu | Código e diagramas | `fc-list | grep -i "DejaVu Sans Mono"` |

No Debian ou no Ubuntu:

```bash
sudo apt install texlive-xetex texlive-latex-extra texlive-lang-portuguese fonts-dejavu fonts-noto-cjk
```

A fonte do texto, Atkinson Hyperlegible, já vem no projeto (`assets/fontes/`): não precisa
instalar.

Rode todos os comandos na **raiz do repositório**.

## 2. Gerar o PDF de um documento

Depois de editar um `.md`, gere o PDF dele:

```bash
python3 docs/latex/md2tex.py docs/analise/requisitos/03-requisitos-funcionais.md
```

O PDF sai ao lado do `.md`, com o mesmo nome:

```
  ok   docs/analise/requisitos/03-requisitos-funcionais.pdf

  1 documento(s), 0 falha(s)
```

Dá para passar vários arquivos de uma vez, inclusive com `*`:

```bash
python3 docs/latex/md2tex.py docs/uml/*.md
```

## 3. Gerar todos

```bash
python3 docs/latex/md2tex.py
```

Gera os 52 PDFs (o índice e todos os documentos das pastas temáticas). Use depois de mudar
o estilo (`gwmdoc.sty`), as cores (`design/tokens.json`) ou o logo. Leva uns 4 minutos.

## 4. Quando gerar

Sempre que um `.md` da documentação mudar, **na mesma alteração**, e commite o `.md` e o
`.pdf` juntos. Um PDF desatualizado engana quem lê.

## 5. Acrescentar um documento novo

1. Crie o `.md` na pasta do tema, por exemplo `docs/uml/07-diagrama-de-pacotes.md`. O
   número no começo do nome define a ordem dentro da pasta.
2. Comece o arquivo com `# TÍTULO DO DOCUMENTO`: ele vira o título da capa.
3. Gere o PDF (seção 2) e acrescente uma linha para ele no índice, `docs/README.md`.

Um `.md` fora das pastas temáticas não é aceito:

```
ERRO: arquivo fora da documentação: /…/docs/jogo/manual.md
```

## 6. Escrever um documento que fique bom no PDF

| No Markdown | No PDF |
|---|---|
| `# Título` (só um, na primeira linha) | Título da capa e da primeira página |
| `##` e `###` | Seções e subseções (a numeração que você escrever é mantida) |
| `> 📚 …` | Caixa **NOTA DIDÁTICA**, com barra azul |
| `> 🔥 …` ou `> 🎯 …` | Caixa **PONTO-CHAVE**, com barra verde |
| `> ⚠️ …` | Caixa **ATENÇÃO**, com barra vermelha |
| `> …` (outras) | Nota simples, com barra cinza |
| Tabela | Tabela em fundo branco; longa, quebra entre páginas |
| Bloco de código sem linguagem | Diagrama, num cartão com borda azul |
| Bloco de código com linguagem (`sql`, `javascript`…) | Listagem, num cartão com borda cinza |
| ✅ ❌ 🔴 🟠 🟡 🟢 ⭐ | Símbolos coloridos |

## 7. Conferir o resultado

```bash
pdfinfo docs/uml/05-maquina-de-estados.pdf     # número de páginas e título
xdg-open docs/uml/05-maquina-de-estados.pdf    # abre no leitor de PDF (Linux)
```

No fim, o gerador lista os **símbolos descartados**, se houver: são emojis sem tradução
para o PDF. Se algum fizer falta, troque-o no `.md` por texto, ou acrescente-o à tabela
`SIMBOLOS` do `md2tex.py` (veja a explicação do código).

## 8. Problemas comuns

| Mensagem | O que fazer |
|---|---|
| `ERRO: xelatex não encontrado` | Instale o TeX Live com XeLaTeX (seção 1) |
| `ERRO <arquivo> (log em /tmp/vd-docs-…/….log)` | Abra o `.log` indicado e procure a primeira linha que começa com `!`. A pasta temporária é mantida quando há falha, justamente para isso |
| `! Package fontspec Error: The font "DejaVu Sans Mono" cannot be found` | Instale as fontes DejaVu (seção 1) |
| `! LaTeX Error: File 'tcolorbox.sty' not found` (ou outro `.sty`) | Instale o `texlive-latex-extra` |
| `ERRO: arquivo fora da documentação` | O `.md` não está numa pasta temática de `docs/` (seção 5) |
| Uma tabela saiu espremida | Ela tem colunas demais para a página. Divida a tabela no `.md` ou encurte o texto das células |
| A cor ou o logo estão antigos | Rode `python3 ferramentas/gerar_tokens.py` e `python3 ferramentas/gerar_marca.py`, e depois o `md2tex.py` |
