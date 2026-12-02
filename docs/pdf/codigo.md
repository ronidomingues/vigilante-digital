# gerar-pdf.py — explicação do código

Para quem vai manter o [`gerar-pdf.py`](gerar-pdf.py) e o [`estilo.css`](estilo.css).
As partes são citadas pelo nome da função ou do bloco de estilo.

## 1. Visão geral

Um script em Python, com o módulo `markdown` e o programa `weasyprint`. O fluxo é linear:

```
main → gerar(md, pdf) → partes_do_manual → para_html → montar → weasyprint (subprocess)
```

| Constante | Valor |
|---|---|
| `AQUI` | A pasta do script (`docs/pdf/`), onde está o `estilo.css` |
| `DOCS` | A pasta-mãe (`docs/`), usada pelo `--todos` e para o caminho mostrado na capa |

## 2. Funções

### `partes_do_manual(texto)`

Separa o manual em três partes:

1. **título**: a primeira linha que começa com `# ` (sem ela, "Manual");
2. **subtítulo**: as linhas do primeiro parágrafo depois do título, juntas, desde que não
   comecem com `#`, `|`, ` ``` `, `-` ou `>` (um título, uma tabela, um código, uma lista ou
   uma citação não viram subtítulo);
3. **corpo**: o resto.

### `soltar_blocos(md_texto)`

Tira o recuo das tabelas e dos blocos de código que estão dentro de itens de lista (2 a 4
espaços). O GitHub os mostra dentro do item, mas o módulo `markdown` não: ele parte a
lista e mostra o bloco como texto corrido. Soltos, eles viram blocos normais entre duas
listas, e a segunda lista começa do número escrito no `.md` (`4.`), graças ao
`start="4"` que o `markdown` gera e à opção `--presentational-hints` do WeasyPrint, que
o respeita.

Funciona como uma máquina de dois estados: fora de bloco, uma linha recuada que começa
com `|` perde o recuo, e uma que começa com três crases abre um bloco recuado; dentro
do bloco, cada linha perde o mesmo recuo da abertura, até a cerca de fechamento.

### `para_html(md_texto)`

Chama `soltar_blocos` e converte o corpo com o `markdown`, usando as extensões:

| Extensão | Para quê |
|---|---|
| `tables` | Tabelas com `\|` |
| `fenced_code` | Blocos de código com três crases |
| `sane_lists` | Listas numeradas e com marcadores sem misturar |
| `toc` | Âncoras (`id`) nos títulos e o sumário pronto em `conv.toc`, só com `##` e `###` (`toc_depth: "2-3"`) |

Devolve `(corpo_html, sumario_html)`.

### `sem_codigo(texto)`

Tira a marcação que sobraria visível na capa: links (`[texto](destino)` → texto), negrito
(`**x**` → x) e crases (`` `x` `` → x).

### `montar(titulo, subtitulo, corpo, sumario, origem)`

Monta o HTML completo:

- lê o `estilo.css` e o põe num `<style>`;
- acrescenta uma regra `@page` com o **nome curto** (o título até o ` — `) no cabeçalho
  à esquerda;
- `section.capa`: rótulo "Manual de uso", título, subtítulo e o rodapé com a data e o
  arquivo de origem;
- `section.sumario` com o sumário da extensão `toc`;
- `main` com o corpo.

Todo texto vindo do `.md` que vai para fora do corpo passa por `html.escape`, para um `<`
no título não quebrar o HTML.

### `gerar(md, pdf=None)`

1. Resolve os caminhos (o PDF padrão é `manual.pdf` ao lado do `.md`).
2. Lê e monta o HTML.
3. Confere se o `weasyprint` existe (`shutil.which`); senão, encerra com a instrução de
   instalação.
4. Grava o HTML numa pasta temporária (`tempfile.TemporaryDirectory`, apagada no fim) e
   chama `weasyprint --quiet --presentational-hints <html> <pdf>` (sem essa opção, o
   WeasyPrint ignora atributos como o `start` das listas).
5. Em erro, encerra mostrando o `stderr` do WeasyPrint; senão, imprime o caminho e o
   tamanho.

> Por que o programa `weasyprint` e não o módulo Python: o módulo fica no *site-packages*
> do usuário, que o `python3 -I` (modo isolado) não enxerga. O programa funciona de
> qualquer jeito.

### `main(argv)`

| Argumentos | Faz |
|---|---|
| nenhum | Mostra a ajuda, código 2 |
| `-h`, `--help` | Mostra a ajuda, código 0 |
| `--todos` | `gerar` para cada `docs/*/manual.md`, em ordem alfabética |
| outra opção começando com `-` | "Opção desconhecida" e a ajuda, código 2 |
| `<md> [pdf]` | `gerar` de um arquivo; se o `.md` não existir, "Arquivo não encontrado", código 2 |

## 3. O `estilo.css`

| Bloco | O que define |
|---|---|
| `@page` | A4, margens, cabeçalho (`@top-left`, `@top-right`) e rodapé com `counter(page) " / " counter(pages)` |
| `@page :first` | A capa sem margem, cabeçalho nem rodapé |
| `:root` | As cores (`--cor` verde-petróleo, `--tinta`, `--cinza`, `--borda`, `--fundo`) |
| `.capa` | Altura de uma página A4, degradê, faixa âmbar, posições do rótulo, título, subtítulo e rodapé |
| `.sumario` | Lista sem marcadores, recuo dos `###` e o **número de página** com `leader(".") target-counter(attr(href), page)` (os pontinhos e a página de cada título) |
| Títulos | `h2` com borda verde, `h3` em verde; `page-break-after: avoid` para não ficar sozinho no fim da página |
| `code`, `pre` | Fonte monoespaçada, bloco escuro, `white-space: pre-wrap` para quebrar linhas longas |
| `table` | Cabeçalho verde repetido em cada página (`thead { display: table-header-group }`), linhas alternadas |
| `blockquote` | Caixa amarela de aviso |

`leader()`, `target-counter()` e as margens com nome (`@top-left`) são recursos de CSS
para paginação que o WeasyPrint implementa e os navegadores não.

## 4. Como testar

```bash
python3 -I docs/pdf/gerar-pdf.py docs/bootstrap/manual.md /tmp/teste.pdf
pdfinfo /tmp/teste.pdf
pdftoppm -r 50 -png -f 1 -l 3 /tmp/teste.pdf /tmp/pagina   # imagens das 3 primeiras páginas
```

Confira na imagem: a capa sem marcação crua, o sumário com números de página, o
cabeçalho e o rodapé nas páginas seguintes.

## 5. Como estender

| Para… | Mexa em |
|---|---|
| Mudar cores ou fontes | `:root` e os blocos do `estilo.css` |
| Outra extensão do Markdown | A lista `extensions` em `para_html` |
| Outro texto na capa | `montar` |
| Gerar outros arquivos além de `manual.md` | O `glob` do `--todos` em `main` |

Depois de mudar o estilo, gere todos os PDFs de novo (`--todos`).
