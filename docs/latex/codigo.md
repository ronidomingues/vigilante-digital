# md2tex.py e gwmdoc.sty — explicação do código

Para quem vai manter o gerador dos PDFs da documentação. As funções e os blocos são citados
pelo nome.

## 1. Estrutura

| Arquivo | Papel |
|---|---|
| `md2tex.py` | Lê cada `.md`, converte em LaTeX, escreve um `.tex` por documento numa pasta temporária, compila com XeLaTeX e copia o PDF para o lado do `.md` |
| `gwmdoc.sty` | O pacote de estilo que todo `.tex` gerado carrega: idioma, página, fontes, cores, logo, títulos, cabeçalho, símbolos, caixas, tabelas e capa |

Entram de fora, sem cópia: `assets/fontes/AtkinsonHyperlegible-*.ttf`,
`assets/marca/cores.tex`, `assets/marca/simbolo.tex` e `assets/marca/logo-vertical.tex`.

O `md2tex.py` nasceu do conversor do kit original da documentação. O motor de conversão
(do bloco de sentinelas até a função `converter`) foi mantido. Mudaram as constantes do
topo, a função `escrever` e tudo o que vem depois dela, para a estrutura por tema e a
compilação automática.

## 2. `md2tex.py`, de cima para baixo

### Constantes do topo

| Nome | O que guarda |
|---|---|
| `AQUI`, `RAIZ`, `DOCS` | A pasta do gerador, a raiz do repositório (dois níveis acima) e `docs/` |
| `TEMAS` | As pastas temáticas, na ordem de leitura, cada uma com o rótulo que aparece na etiqueta da capa. **Pasta nova de documentação = linha nova aqui** |
| `S_COD`, `S_LNK`, `NEG_A`… | Sentinelas: caracteres da Área de Uso Privado do Unicode, que nunca aparecem nos documentos. Marcam trechos (código, link, negrito, itálico, tachado, aspas) enquanto o texto é escapado, para o escape não estragar a marcação |
| `SIMBOLOS` | Emoji ou símbolo Unicode → comando LaTeX. String vazia quer dizer descartar |
| `MOLDURA` | Caracteres de desenho de caixa, impressos com a fonte DejaVu Sans pelo `\gwmSimb` |
| `ESCAPE` | Os 10 caracteres especiais do LaTeX e o seu escape |
| `nao_mapeados` | Contador dos símbolos sem tradução, mostrado no fim da execução |

### Conversão de texto

| Função | Entrada → saída | O que faz |
|---|---|---|
| `escapar(t)` | texto → texto | Troca os caracteres especiais do LaTeX (`\ { } $ & # ^ _ % ~`) |
| `simbolizar(t)` | texto → texto | Troca os emojis pelo comando do `SIMBOLOS`, as molduras por `\gwmSimb{…}` e conta o que não conhece |
| `inline(t, so_texto)` | uma linha de Markdown → LaTeX | Separa código e links em sentinelas, marca aspas, tachado, negrito e itálico, escapa o resto e devolve cada trecho já convertido. Com `so_texto=True`, devolve só o texto, sem comandos (usado nos marcadores do PDF e no título dos metadados) |
| `limpar_titulo(t)` | título → título | Tira emojis e pontuação do começo de um título |

Em `inline`, um link `http(s)` vira `\href` (clicável). Um link para outro arquivo do
repositório vira texto em itálico, porque o caminho relativo não funciona dentro do PDF. O
código inline ganha `\allowbreak` depois de `/ - . : _ | ,`, para um caminho longo poder
quebrar no fim da linha.

### Tabelas

`cels(linha)` divide uma linha `| a | b |` em células, respeitando `\|`.

`tabela(bloco, dentro_caixa)` calcula a largura de cada coluna:

1. o **peso** de cada coluna é o tamanho da sua célula mais longa elevado a 0,72, para
   suavizar a diferença entre colunas curtas e longas;
2. o **piso** é a largura da maior palavra que não pode ser quebrada, para nada invadir a
   margem;
3. as colunas abaixo do piso tomam espaço das que estão acima dele, em até 6 rodadas.

Daí escolhe o tamanho da letra pelo número de colunas e o formato: `longtable` (quebra
entre páginas) para mais de 16 linhas, `tabular` ajustado à largura nos outros casos, e
paisagem para tabela com 7 ou mais colunas e mais de 16 linhas.

### Código e diagramas

| Função | O que faz |
|---|---|
| `sanear_mono(linhas)` | Troca emojis dentro de blocos de código por glifos que a fonte mono tem (`MONO_SEGURO`), para não desalinhar a arte ASCII |
| `quebrar_suave(linhas)` | Quebra linhas acima de 94 caracteres num espaço e marca a continuação com `↳` |
| `bloco_codigo(linhas, lang, dentro_caixa)` | Escolhe o tamanho da letra pela linha mais longa, reduz em escala o que passa de 98 colunas e põe o bloco num cartão: `gwmDiagrama` sem linguagem, `gwmCodigo` com linguagem e uma legenda |

### Blocos e documento

| Função | O que faz |
|---|---|
| `tipo_caixa(texto)` | Decide a caixa de uma citação pelos primeiros 120 caracteres: ⚠ → `gwmAlerta`, 📚 → `gwmAula`, 🔥 ou 🎯 → `gwmChave`, os outros → `gwmNota` |
| `blocos(linhas, dentro_caixa)` | O laço principal. Reconhece, nesta ordem: bloco de código, citação, tabela, título, régua `---`, lista com marcador (inclusive `[ ]` e `[x]`), lista numerada, linha em branco e parágrafo. Uma citação dentro de outra vira `quote`, porque caixa dentro de caixa não quebra entre páginas |
| `converter(caminho, _)` | Lê o `.md`, usa a primeira linha como título e converte o resto com `blocos`. Devolve o título em LaTeX, o título só em texto e o corpo |
| `escrever(dest, tit_tex, corpo, bloco, origem)` | Grava o `.tex` completo: define `\VDraiz` com a raiz do repositório, carrega o `gwmdoc`, preenche os metadados do PDF, a capa (`\gwmcapa`) e o título da primeira página (`\gwmdocsolo`) |
| `listar()` | Monta a lista `(md, rótulo do tema, pdf)`: o `docs/README.md`, com destino `docs/indice.pdf`, e depois cada `.md` dos `TEMAS`, em ordem alfabética dentro de cada pasta |
| `compilar(tex, pasta)` | Roda o `xelatex` duas vezes, com `TEXINPUTS` apontando para `docs/latex/` (onde está o `gwmdoc.sty`), e devolve o caminho do PDF, ou `None` se falhou |
| `main(args)` | Lê as opções, filtra os documentos pedidos (recusa os que estão fora da lista), cria a pasta temporária, converte e compila cada um, copia os PDFs, mostra os símbolos descartados e o resumo. Apaga a pasta temporária só se tudo deu certo, para o `.log` de uma falha poder ser lido. Sai com código 1 se algum documento falhou |

### Opções da linha de comando

| Chamada | Efeito |
|---|---|
| sem argumentos | Todos os documentos |
| `<arquivo.md> …` | Só os indicados |
| `--so-tex DIR [arquivos]` | Só escreve os `.tex` em `DIR`, sem compilar. Serve para depurar a conversão |

## 3. `gwmdoc.sty`, bloco por bloco

| Bloco | O que define | Decisão |
|---|---|---|
| Idioma | `polyglossia` em português, `csquotes` | Hifenização e aspas corretas |
| Página | A4, margens de 2,2 cm nas laterais | — |
| Fontes | Atkinson Hyperlegible (texto e títulos), DejaVu Sans Mono (código), DejaVu Sans (símbolos), Noto Sans CJK (uma citação em japonês) | A fonte do jogo, carregada de `assets/fontes/` pela macro `\VDraiz`. Ela não tem itálico, então o itálico é a regular inclinada (`FakeSlant`) |
| Cores | `\input` do `assets/marca/cores.tex`, e os nomes antigos (`gwmAzul`, `gwmVerde`…) viram apelidos das cores do jogo | Nenhuma cor é digitada no estilo. Os apelidos mantêm compatíveis os comandos que o `md2tex.py` gera |
| Fundo | `\pagecolor{VDfundo}` (creme) e texto `VDtexto` | Como as telas do jogo |
| Marca | `\SimboloVD` (cabeçalho) e `\LogoVDVertical` (capa), em TikZ | Desenhados pixel a pixel por `ferramentas/gerar_marca.py`, iguais ao jogo em qualquer escala |
| Pacotes gerais | Tabelas, listas, caixas, links | Links em azul de destaque, como no jogo |
| Espaçamento | Entrelinha 1,12 e parágrafo sem recuo | O jogo usa entrelinha folgada; aqui um pouco menos, pela densidade dos documentos |
| Títulos | Pretos e em negrito; a seção ganha um quadradinho azul antes | Os títulos do jogo são pretos; o quadradinho lembra os pixels da marca |
| Cabeçalho e rodapé | Símbolo e "Vigilante Digital" à esquerda, título do documento à direita, número da página embaixo | — |
| Símbolos | `\gwmOk`, `\gwmNao`, `\gwmCritico`… | Os comandos gerados pelo `SIMBOLOS` |
| Caixas de aviso | `gwmAula`, `gwmChave`, `gwmAlerta`, `gwmNota`: fundo branco, barra lateral colorida e etiqueta | O aviso de privacidade do jogo (fundo branco, barra verde); a etiqueta lembra os botões |
| Código e arte ASCII | `gwmCodigo` (borda cinza) e `gwmDiagrama` (borda azul), brancos e arredondados | Os cartões do jogo |
| Tabelas | Coluna `L` com fundo branco, filetes na cor da borda | Tabela como cartão sobre o fundo creme |
| Capa (`\gwmcapa`) | Logo, lema do jogo, cartão com o título e a etiqueta do tema, cartão com os dados do projeto, origem | Os três argumentos são título, tema e linha de origem |
| `\gwmdocsolo` | Título na primeira página, com um traço azul embaixo | `\gwmdocinicio` é o mesmo comando, mantido para compatibilidade |

## 4. Armadilhas

- **`\VDraiz` precisa terminar com `/`**: o estilo concatena `\VDraiz assets/…`.
- **Só XeLaTeX.** Com `pdflatex`, o `fontspec` falha logo no começo.
- **Cor nova no estilo:** crie-a no `design/tokens.json` e rode `gerar_tokens.py`. Não
  escreva `\definecolor` com código hexadecimal no `.sty`.
- **Caixa dentro de caixa:** o `tcolorbox` divisível entre páginas não aceita outro
  divisível dentro dele. Por isso `blocos(..., dentro_caixa=True)` gera `quote` e tabelas
  sem `longtable`.
- **Emoji novo num documento:** sem entrada no `SIMBOLOS`, ele é descartado e aparece na
  lista do fim. Decida entre descartar (`''`) e traduzir.

## 5. Como testar

```bash
python3 docs/latex/md2tex.py docs/uml/05-maquina-de-estados.md   # um documento rápido
python3 docs/latex/md2tex.py                                      # todos; espere "0 falha(s)"
python3 docs/latex/md2tex.py --so-tex /tmp/vd-tex docs/README.md  # só a conversão
```

Depois de mudar o estilo, abra alguns PDFs com muitas tabelas e diagramas
(`docs/gestao/07-cronograma.pdf`, `docs/gestao/13-registro-de-riscos.pdf`,
`docs/uml/05-maquina-de-estados.pdf`) e confira se nada sai da margem.

## 6. Como estender

| Para | Mexa em |
|---|---|
| Nova pasta temática | `TEMAS` (e o índice `docs/README.md`) |
| Novo tipo de caixa | `tipo_caixa` (o emoji gatilho) e um `\newtcolorbox` no `.sty` |
| Mudar a capa | `\gwmcapa` no `.sty` |
| Voltar a ter um compêndio | Uma função que escreva um `.tex` mestre com `\input` de cada documento. O `\gwmdocinicio` já existe para isso |
