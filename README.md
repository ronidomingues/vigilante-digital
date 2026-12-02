# Vigilante Digital

Jogo web que ensina o público **50+** a reconhecer golpes digitais. Projeto de
extensão **GWM-2026.2** — UNISUAM, 2026.2.

O público-alvo decide todo o resto: contraste alto verificado por script, fonte
legível (Atkinson Hyperlegible), D-pad na tela para quem não usa teclado, e
**nenhuma dependência externa em tempo de execução** — o jogo deve abrir de um
arquivo local, sem rede, sem conta, sem CDN.

## Jogar

Dê dois cliques no [`index.html`](index.html): o jogo abre no navegador, sem
internet e sem instalar nada. Ou publique a pasta inteira em qualquer servidor
estático.

Encoste nas mensagens com **✓ e borda inteira**, fuja das que têm **! e borda
tracejada**. Ao encostar num golpe, um cartão explica qual dos cinco sinais de
alerta o denunciava. Setas ou W, A, S, D para andar; P ou Esc para pausar; no
celular, as setas aparecem na tela.

Veja o [vídeo de demonstração](docs/jogo/demonstracao.mp4) (2 min 14 s, uma
partida completa da fase 1). O passo a passo está no [manual de uso](docs/jogo/manual.md)
([PDF](docs/jogo/manual.pdf)); o funcionamento, na [documentação do
jogo](docs/jogo/README.md); o código, parte por parte, na [explicação do
código](docs/jogo/codigo.md).

## Mapa do projeto

| Pasta | O que é | Editável à mão? |
|---|---|---|
| [`index.html`](index.html) | O jogo: todas as telas e a ordem de carga dos scripts | ✅ |
| [`js/`](js/) | O motor (`nucleo/`, `modelo/`, `grafico/`, `entrada/`, `servicos/`, `interface/`, `Jogo.js`) | ✅ |
| [`css/jogo.css`](css/jogo.css) | O estilo das telas — usa só as variáveis de `tokens.css` | ✅ |
| [`testes/`](testes/) | Testes das regras (Node) e de ponta a ponta (Chromium) | ✅ |
| [`design/`](design/) | `tokens.json` — **a fonte única da verdade** de cor, fonte e dimensão | ✅ comece aqui |
| [`js/dominio/`](js/dominio/) | O conteúdo educativo: mensagens, sinais de alerta, fases | ✅ |
| [`ferramentas/`](ferramentas/) | Os geradores e os validadores, em Python | ✅ |
| [`css/tokens.css`](css/tokens.css) | Gerado por `gerar_tokens.py` | ❌ gerado |
| [`assets/`](assets/) | Sprites, áudio e marca — gerados por script | ❌ gerado |
| [`docs/`](docs/) | Os documentos do projeto, numerados na ordem de leitura | ❌ compilado |
| [`docs/jogo/`](docs/jogo/) | Documentação, manual e explicação do código do jogo | ✅ (o `manual.pdf` é gerado) |
| [`docs/pdf/`](docs/pdf/) | O gerador dos manuais em PDF | ✅ |
| [`ATTRIBUTIONS.md`](ATTRIBUTIONS.md) | Autoria e licença de **todo** ativo | ✅ obrigatório |

## A regra que organiza tudo

**Nenhum valor de cor é digitado duas vezes.** `design/tokens.json` é a raiz:

```
design/tokens.json
   └── ferramentas/gerar_tokens.py
         ├── css/tokens.css              o que o navegador lê
         ├── ../docs/02-analise-sistemas/prototipos/  referência de cor (pulada se a pasta não existir)
         └── assets/marca/paleta.png     a folha de amostras
   └── ferramentas/paleta.py  ← lida por gerar_sprites.py e gerar_marca.py
```

Mudou cor? Muda o `tokens.json` e roda `gerar_tokens.py`. Editar um PNG à mão
é trabalho perdido na próxima geração — o detalhe está em
[`assets/README.md`](assets/README.md).

## Refazer tudo

```bash
python3 ferramentas/gerar_tokens.py      # tokens.css, paleta.png, cores.tex
python3 ferramentas/gerar_sprites.py     # sprites, HUD, D-pad, cenários
python3 ferramentas/gerar_audio.py       # efeitos sonoros
python3 ferramentas/gerar_marca.py       # logo, símbolo, favicon
python3 ferramentas/validar_conteudo.py  # confere js/dominio/ contra o DDL
```

Só Python 3 + Pillow. Nada baixado em tempo de execução.

## Testar

```bash
node --test testes/                     # regras de negócio, sem navegador
node testes/navegador.js /tmp/capturas  # o jogo inteiro num Chromium, com capturas de tela
python3 ferramentas/validar_conteudo.py # conteúdo educativo contra o DDL
```

Os testes não têm dependência npm: usam só o Node (18 ou mais novo) e, para o
de ponta a ponta, um Chromium (o do Playwright é encontrado sozinho; outro pode
ser indicado na variável `CHROME`).

## Os dois portões

O projeto tem duas verificações que **falham de propósito**, em vez de avisar:

1. **Contraste.** `gerar_sprites.py` calcula a razão WCAG de cada cor e falha
   se alguma ficar abaixo de 3:1. Num jogo para 50+, contraste não é
   preferência estética — é requisito funcional, e requisito que depende de
   alguém lembrar de conferir não é requisito.
2. **Conteúdo.** `validar_conteudo.py` aplica as constraints do DDL (o modelo
   físico está em `docs/39-03-modelo-fisico-e-ddl.pdf`) sobre `js/dominio/`.
   O conteúdo educativo fica separado do código — decisão **AR-04** — e é o
   validador que garante que essa separação não vira liberdade para escrever
   qualquer coisa.

## Licença e atribuição

O **código** do jogo é distribuído sob a [licença MIT](LICENSE). Os **assets**
seguem as licenças declaradas abaixo e no [`ATTRIBUTIONS.md`](ATTRIBUTIONS.md).

Todo ativo em `assets/` é **gerado por script autoral** — CC0 ou CC BY 4.0,
nenhum terceiro no meio. A exceção é a fonte Atkinson Hyperlegible (Braille
Institute, SIL OFL 1.1), baixada, com o `OFL.txt` ao lado.

A regra operacional do Plano de Aquisições §3: **nenhum arquivo entra em
`assets/` sem uma linha em [`ATTRIBUTIONS.md`](ATTRIBUTIONS.md)**.

## Documentação

Os documentos em [`docs/`](docs/) vão do business case ao termo de
encerramento, numerados na ordem de leitura.
A gerência do projeto — TAP, EAP, cronograma, riscos — é conduzida na
disciplina *Projeto em Gerência de Software*, em
[`academy/graduations/ads-unisuam/2026/projeto-em-gerencia-softwares/`](../../../../graduations/ads-unisuam/2026/projeto-em-gerencia-softwares/).
