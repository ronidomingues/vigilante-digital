# gerar-pdf.py — documentação

O gerador dos manuais em PDF do `roniandrade`. Ele transforma um `manual.md` num PDF
diagramado, com capa, sumário, cabeçalho e número de página, para quem prefere ler fora
do editor ou imprimir.

| Documento | Para quê |
|---|---|
| Este README | Entender como o PDF é gerado |
| [Manual de uso](manual.md) ([PDF](manual.pdf)) | Gerar os PDFs, passo a passo |
| [Explicação do código](codigo.md) | Manter o gerador e o estilo |

| Arquivo | O que é |
|---|---|
| [`gerar-pdf.py`](gerar-pdf.py) | O gerador |
| [`estilo.css`](estilo.css) | O visual de todos os PDFs |

## Por que existe

Cada ferramenta do repositório tem um manual em Markdown, bom para editar e para ler no
GitHub. O PDF é a versão para o leitor: com capa, sumário com páginas, tabelas e blocos de
código legíveis no papel. Ele é **sempre gerado** a partir do `.md`, nunca editado à mão,
para as duas versões não divergirem.

## Como funciona

```
manual.md ──► título, subtítulo e corpo ──► HTML (markdown) ──► + capa, sumário, estilo.css
                                                                       │
                                                                       ▼
                                                         weasyprint ──► manual.pdf
```

1. A primeira linha `# …` vira o título da capa; o primeiro parágrafo depois dela, o
   subtítulo. Na capa, a marcação (`crases`, **negrito**, links) é tirada.
2. O resto vira HTML com o módulo `markdown` (tabelas, blocos de código, listas e âncoras
   nos títulos).
3. O sumário é montado com os títulos `##` e `###`; o número de página de cada um é
   calculado pelo WeasyPrint.
4. O WeasyPrint transforma o HTML em PDF, com o `estilo.css`.

## O visual

| Elemento | Estilo |
|---|---|
| Página | A4, margens de 18 a 22 mm |
| Capa | Fundo escuro em degradê (azul-noite → verde-petróleo), faixa âmbar, título grande |
| Cabeçalho | O nome da ferramenta à esquerda, `roniandrade` à direita |
| Rodapé | `página / total` |
| Títulos `##` | Com linha verde embaixo |
| Código | Bloco escuro com borda verde; quebra as linhas longas |
| Tabelas | Cabeçalho verde, linhas alternadas, cabeçalho repetido ao quebrar a página |
| Citações (`>`) | Caixa de aviso amarela |

## Requisitos

| O quê | Como instalar |
|---|---|
| Python 3.8+ com o módulo `markdown` | `sudo apt install python3-markdown` ou `pip install --user markdown` |
| WeasyPrint no `PATH` | `pip install --user weasyprint` (precisa do Pango do sistema). No Windows, use o `weasyprint.exe` das *releases* do projeto (`weasyprint-windows-onefile.zip`), que já traz o Pango, e ponha a pasta dele no `PATH`; o `pip` falha num Python novo demais, sem pacotes prontos de dependências |
| Fonte DejaVu | Vem no Debian/Ubuntu (`fonts-dejavu`) |

## Limites

- Links relativos entre arquivos `.md` aparecem no PDF, mas não levam a lugar nenhum.
- Imagens precisam de caminho absoluto ou de URL (o HTML é montado numa pasta temporária).
- A data da capa é a do dia da geração.
