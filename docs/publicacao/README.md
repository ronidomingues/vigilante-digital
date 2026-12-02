# Publicação do jogo — documentação

Como o Vigilante Digital chega ao GitHub Pages. O jogo é desenvolvido neste repositório
(`ronidomingues/vigilante-digital`), mas é publicado a partir de outro, público e enxuto:
[`andradasdev/vg-digital`](https://github.com/andradasdev/vg-digital), que contém só o que o
jogo precisa para rodar. Endereço do jogo: https://andradasdev.github.io/vg-digital/

| Documento | Para quê |
|---|---|
| Este README | Entender como a publicação funciona |
| [Manual de uso](manual.md) ([PDF](manual.pdf)) | Publicar, acompanhar e resolver problemas |
| [Explicação do código](codigo.md) | Manter os dois workflows |

## Por que dois repositórios

Este repositório guarda tudo: código, testes, ferramentas, a documentação do projeto e o
relatório. Quem só quer jogar não precisa de nada disso. O `vg-digital` é a vitrine: tem o
jogo e um README curto, e é dele que sai a página publicada.

## Como funciona

```
ronidomingues/vigilante-digital (main)
   │  push que muda o jogo (index.html, css/, js/, assets/, testes/…)
   ▼
workflow "Publicar o jogo no vg-digital" (.github/workflows/publicar-jogo.yml)
   │  testa as regras, confere o conteúdo, monta a pasta só com o jogo
   │  e envia para o vg-digital com uma deploy key
   ▼
andradasdev/vg-digital (main)
   │  push
   ▼
workflow "Publicar no GitHub Pages" (.github/workflows/pages.yml, no vg-digital)
   │  confere se o jogo está completo e publica
   ▼
https://andradasdev.github.io/vg-digital/
```

## O que vai para o `vg-digital`

| Vai | Não vai |
|---|---|
| `index.html`, `css/`, `js/` | `docs/`, `testes/`, `ferramentas/`, `design/` |
| `assets/sprites/`, `assets/audio/` | `assets/marca/` além do favicon e do símbolo (`.tex`, `.png` de referência) |
| `assets/fontes/*.woff2` e `OFL.txt` | As fontes `.ttf` (só os PDFs as usam) |
| `assets/marca/favicon.svg` e `simbolo.svg` | `README.md` deste repositório (o destino tem o seu) |
| `LICENSE` e `ATTRIBUTIONS.md` (as licenças pedem atribuição) | |

## Conceitos

| Conceito | O que é aqui |
|---|---|
| Deploy key | Uma chave SSH ligada a **um único** repositório. A pública fica no `vg-digital`, com permissão de escrita; a privada fica no secret `VG_DIGITAL_DEPLOY_KEY` deste repositório. Ela não abre nenhum outro repositório da conta. A organização `andradasdev` precisa permitir deploy keys |
| Por que não o `GITHUB_TOKEN` | O token automático de um workflow só escreve no próprio repositório. Para escrever no `vg-digital`, é preciso outra credencial |
| Espelho | O destino fica igual à pasta montada: arquivo apagado aqui é apagado lá (`rsync --delete`). Só o `README.md` e a pasta `.github/` do destino são preservados |
| Pages por workflow | O `vg-digital` publica com as Actions oficiais do Pages (`configure-pages`, `upload-pages-artifact`, `deploy-pages`), sem Jekyll |

## Regras e limites

- **Não edite o jogo no `vg-digital`**: a próxima sincronização desfaz a mudança.
- Só publica o que está na `main` deste repositório, e só depois de os testes de regras e o
  validador de conteúdo passarem.
- Push que não muda o jogo (só documentação, por exemplo) não dispara a publicação.
- Os commits no `vg-digital` feitos pelo workflow são do `github-actions[bot]` e não são
  assinados com GPG.
