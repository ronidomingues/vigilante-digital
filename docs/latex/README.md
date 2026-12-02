# md2tex.py — documentação

O gerador dos PDFs da documentação do projeto Vigilante Digital. Ele transforma cada
documento em Markdown de `docs/` (business case, requisitos, UML, modelo de dados, regras,
testes, encerramento) num PDF com capa e o visual do jogo, e grava o PDF ao lado do `.md`.

| Documento | Para quê |
|---|---|
| Este README | Entender como os PDFs são gerados |
| [Manual de uso](manual.md) ([PDF](manual.pdf)) | Gerar os PDFs, passo a passo |
| [Explicação do código](codigo.md) | Manter o gerador e o estilo |

| Arquivo | O que é |
|---|---|
| [`md2tex.py`](md2tex.py) | O gerador: converte Markdown em LaTeX e compila com XeLaTeX |
| [`gwmdoc.sty`](gwmdoc.sty) | O estilo de todos os documentos: fontes, cores, capa, caixas e tabelas |

## Por que existe

Os documentos do projeto são escritos e mantidos em Markdown, que é bom de editar, de
comparar no Git e de ler no GitHub. O PDF é a versão para entregar, imprimir ou ler fora
do editor. Ele é **sempre gerado** a partir do `.md`, nunca editado à mão, para as duas
versões não divergirem.

O visual segue o do jogo, para a documentação e o produto parecerem uma coisa só: a fonte
Atkinson Hyperlegible, o fundo creme, os cartões brancos com borda cinza e cantos
arredondados, o azul de destaque e os avisos com barra lateral colorida.

## Como funciona

```
docs/<tema>/**/<nome>.md
        │  md2tex.py: converte o Markdown (títulos, listas, tabelas, citações, código)
        ▼
<pasta temporária>/<nome>.tex   ← usa gwmdoc.sty, assets/fontes/ e assets/marca/
        │  xelatex, duas passadas
        ▼
docs/<tema>/**/<nome>.pdf       ← copiado ao lado do .md; a pasta temporária é apagada
```

- **Quais documentos:** o índice `docs/README.md`, que vira `docs/indice.pdf`, e todo `.md`
  das pastas temáticas `gestao/`, `analise/`, `uml/`, `dados/`, `regras/`, `aulas/`,
  `testes/` e `encerramento/`, nesta ordem. As pastas `jogo/`, `pdf/`, `latex/` e
  `relatorio/` ficam de fora: têm geradores e formatos próprios.
- **Capa:** o logo do jogo, o título do documento (o primeiro `#` do `.md`), uma etiqueta
  com o tema (por exemplo, "Análise de Sistemas"), os dados do projeto e o caminho do `.md`
  de origem.
- **Cores e logo** não são digitados no estilo. Eles vêm de `assets/marca/cores.tex`,
  `simbolo.tex` e `logo-vertical.tex`, gerados por `ferramentas/gerar_tokens.py` e
  `ferramentas/gerar_marca.py` a partir de `design/tokens.json`. Mudou a cor no
  `tokens.json`? Rode os geradores e depois o `md2tex.py`.

## Conceitos

| Conceito | O que é aqui |
|---|---|
| XeLaTeX | O compilador LaTeX que aceita fontes TrueType e Unicode direto. É obrigatório: os diagramas em arte ASCII usam caracteres de moldura (`─ │ ┌ ┘`) |
| Caixas | As citações (`>`) do Markdown viram caixas: as que começam com 📚 são **nota didática** (barra azul), 🔥 ou 🎯 são **ponto-chave** (barra verde), ⚠️ é **atenção** (barra vermelha), e as demais são uma nota simples (barra cinza) |
| Emojis | Não são tipografia: os de estado (✅ ❌ 🔴 🟢 ⭐) viram símbolos coloridos e os decorativos são removidos. O texto ao lado já carrega a informação |
| Tabelas | Cada coluna ganha uma largura proporcional ao conteúdo, mas nunca menor que a maior palavra que não pode ser quebrada. Tabelas longas quebram entre páginas; as longas e largas ficam em paisagem |
| Diagramas Mermaid | Ficam como código-fonte. A maioria dos documentos já traz a versão em arte ASCII ao lado |

## Regras e limites

- **Nunca edite um PDF de `docs/`**: edite o `.md` e gere de novo.
- **Commite o `.md` e o `.pdf` juntos.** Um PDF que descreve uma versão antiga engana o
  leitor.
- Links para outros arquivos do repositório aparecem no PDF como texto em itálico. Só os
  links `http(s)` ficam clicáveis.
- O gerador não faz mais o compêndio (todos os documentos num volume só): cada documento
  tem o seu PDF.
- Tempo: cerca de 4 a 5 segundos por documento, ou uns 4 minutos para os 52.
