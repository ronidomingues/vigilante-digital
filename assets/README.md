# assets/ — todos os arquivos desta pasta são **gerados**

Não edite nenhum PNG, WAV ou SVG desta pasta à mão. Eles são produzidos pelos
scripts em `../ferramentas/` e qualquer edição manual é perdida na próxima geração.

| Para alterar | Edite | E rode |
|---|---|---|
| Avatar, mensagens, ícones dos sinais, HUD, D-pad | `ferramentas/gerar_sprites.py` | `python3 ferramentas/gerar_sprites.py` |
| Efeitos sonoros | `ferramentas/gerar_audio.py` | `python3 ferramentas/gerar_audio.py` |
| Logo, símbolo, favicon | `ferramentas/gerar_marca.py` | `python3 ferramentas/gerar_marca.py` |
| Cenários das 3 fases | `ferramentas/gerar_sprites.py` | `python3 ferramentas/gerar_sprites.py` |
| **Cores, fontes e dimensões** | `design/tokens.json` | `python3 ferramentas/gerar_tokens.py` |

⚠️ **Comece sempre por `design/tokens.json`.** Ele é a fonte única de verdade da paleta:
`gerar_tokens.py` produz o `css/tokens.css`, a folha de amostras `marca/paleta.png` e
o `marca/cores.tex`, e os geradores de sprite e de marca leem a paleta
de lá (via `ferramentas/paleta.py`). Nenhum valor de cor é digitado duas vezes no projeto.

A pasta `fontes/` é a **única exceção**: contém a Atkinson Hyperlegible, que é de
terceiro (Braille Institute, SIL OFL 1.1) e foi baixada, não gerada. O `OFL.txt`
fica ao lado dos arquivos porque a licença exige que o aviso acompanhe o software.

O conteúdo educativo não fica aqui: ele vive em `js/dominio/` (AR-04 — conteúdo
separado do código) e é conferido por `python3 ferramentas/validar_conteudo.py`,
que aplica as constraints do DDL uma a uma.

Os quatro geradores usam apenas Python 3 + Pillow. Nenhum serviço externo, nenhuma
conta, nenhum download em tempo de execução.

## Por que gerados, e não desenhados

Três razões, na ordem em que pesaram:

1. **Licença.** Asset gerado por script autoral não tem terceiro no meio. A política
   de licenciamento ([`docs/gestao/14-plano-de-aquisicoes.md`](../docs/gestao/14-plano-de-aquisicoes.md) §2)
   proíbe qualquer arquivo sem licença declarada — e a forma mais segura de cumprir
   isso é não depender de arquivo de terceiro.
2. **Conformidade verificável.** `gerar_sprites.py` calcula a razão de contraste WCAG
   de cada cor e **falha o build** se alguma ficar abaixo de 3:1. Um PNG baixado da
   internet não tem como se autoverificar.
3. **Revisão por diff.** Mudança em arte costuma ser invisível no controle de versão
   (um binário trocou por outro). Aqui a mudança aparece como alteração de código,
   revisável linha a linha.

## O que isso custa

Arte gerada por script é **simples**. Não compete com pixel art desenhada à mão por
ilustrador. A escolha foi deliberada: neste projeto, conformidade verificável e risco
zero de licença valem mais que sofisticação visual — o produto é avaliado por ensinar
o público 50+ a reconhecer golpes, não por beleza gráfica.

Se em algum momento a equipe quiser arte mais rica, o caminho é acrescentar assets
CC0 (Kenney.nl, OpenGameArt) **registrando cada um** na tabela do §3 do Plano de
Aquisições e no `ATTRIBUTIONS.md`. Os dois caminhos convivem.
