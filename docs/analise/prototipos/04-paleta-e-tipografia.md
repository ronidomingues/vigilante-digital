# PALETA E TIPOGRAFIA — REFERÊNCIA DE TOKENS

| Campo | Valor |
|---|---|
| **Produto** | Vigilante Digital |
| **Projeto** | GWM-2026.2 |
| **Versão** | 1.0 |
| **Autor** | 🎩 `[AS]` |
| **Pacote EAP** | 1.3.4.2 |
| **Natureza** | ⚙️ **DOCUMENTO GERADO** — não edite à mão |
| **Fonte** | `vigilante-digital/design/tokens.json` |
| **Gerador** | `vigilante-digital/ferramentas/gerar_tokens.py` |

---

## ⚙️ Este documento é gerado. Por quê.

A paleta já aparecia no **Guia de Estilo Acessível** e no **Manual da Marca**. Um terceiro
documento repetindo os mesmos números recriaria, letra por letra, o defeito registrado em
**SM-008**: dez razões de contraste calculadas à mão, transcritas, e todas erradas — uma
delas exibindo o selo AAA quando era AA.

> 🔥 **A correção de um erro de transcrição não é transcrever com mais cuidado.**
> É parar de transcrever. Nenhum número desta página foi digitado: todos são calculados
> pela fórmula oficial da WCAG 2.1 a cada execução do gerador, a partir de um único
> arquivo de origem. Se a paleta mudar, esta página muda junto — ou não existe.

**Como usar em outro documento:** cite o token (`--destaque`), nunca o valor (`#0D47A1`).
Token é estável; valor muda. Documento que copia o valor nasce desatualizado.

---

## 1. CORES

Fundo de referência: **`#F5F1E8`** (`--fundo`). Todas as razões abaixo são contra ele.

### 1.1. Base

| Token | Hex | Uso | Contraste | Nível | Exigência |
|---|---|---|---|---|---|
| `--fundo` | `#F5F1E8` | Fundo geral — bege claro, menos ofuscante que branco puro | — | — | — |
| `--texto` | `#1A1A1A` | Texto principal | **15,44:1** | AAA | mín. 4.5:1 · RNF-01 |
| `--texto-suave` | `#3D3D3D` | Texto secundário | **9,64:1** | AAA | mín. 4.5:1 · RNF-01 |
| `--borda` | `#4A4A4A` | Bordas e separadores | **7,86:1** | AAA | mín. 3.0:1 · RNF-02 |

### 1.2. Semânticas

| Token | Hex | Uso | Contraste | Nível | Exigência |
|---|---|---|---|---|---|
| `--legitima` | `#1B5E20` | Mensagem legítima (verde escuro) | **6,98:1** | AA | mín. 4.5:1 · RNF-01 |
| `--golpe` | `#8B1A1A` | Mensagem fraudulenta (vermelho escuro) | **8,24:1** | AAA | mín. 4.5:1 · RNF-01 |
| `--destaque` | `#0D47A1` | Botões primários e foco (azul escuro) | **7,66:1** | AAA | mín. 4.5:1 · RNF-01 |
| `--atencao` | `#7A4E00` | Avisos e ícones de sinal (âmbar escuro) | **6,39:1** | AA | mín. 4.5:1 · RNF-01 |
| `--sobre-cor` | `#FFFFFF` | Texto sobre as cores semânticas | — | — | — |

### 1.3. Cenário

| Token | Hex | Uso | Contraste | Nível | Exigência |
|---|---|---|---|---|---|
| `--cenario` | `#E8E2D4` | Padrão decorativo de fundo das fases | **1,15:1** | decorativo | **máx. 1.5:1** · decorativo — não pode competir com o conteúdo |

> ⚠️ **`--cenario` é o único token com contraste MÁXIMO, e não mínimo.** Ele é decoração:
> precisa ambientar a fase sem competir com as mensagens, que são o conteúdo. O erro
> clássico é fazer um fundo bonito e descobrir, no teste com usuário, que a pessoa de 63
> anos não acha mais o avatar. Fundo de jogo educativo tem uma função só: não atrapalhar.

### 1.4. Cores de arte

Preenchimentos internos dos sprites. **A silhueta é garantida pelo contorno `#1A1A1A`**
(15,44:1 sobre o fundo), aplicado automaticamente pelo gerador de sprites — por isso estes
tons não precisam atingir o mínimo sozinhos.

| Token | Hex | Uso | Contraste sobre o fundo |
|---|---|---|---|
| `--pele` | `#C68642` | Avatar — pele | 2,70:1 |
| `--pele-sombra` | `#8D5A2B` | Avatar — sombra da pele | 5,13:1 |
| `--cabelo` | `#6D6D6D` | Avatar — cabelo grisalho | 4,59:1 |
| `--cabelo-luz` | `#9E9E9E` | Avatar — luz no cabelo | 2,38:1 |
| `--camisa-luz` | `#1565C0` | Avatar — luz na camisa | 5,10:1 |
| `--calca` | `#3D3D3D` | Avatar — calça | 9,64:1 |

### 1.5. Combinações verificadas

| Frente | Atrás | Uso | Contraste | Nível | Mínimo |
|---|---|---|---|---|---|
| `--sobre-cor` | `--destaque` | Texto de botão primário | **8,63:1** | AAA | 4.5:1 |
| `--sobre-cor` | `--legitima` | Texto sobre o verde | **7,87:1** | AAA | 4.5:1 |
| `--sobre-cor` | `--golpe` | Texto sobre o vermelho | **9,29:1** | AAA | 4.5:1 |
| `--texto` | `--cenario` | Texto sobre o cenário da fase | **13,48:1** | AAA | 4.5:1 |
| `--legitima` | `--cenario` | Mensagem legítima sobre o cenário | **6,09:1** | AA | 4.5:1 |
| `--golpe` | `--cenario` | Mensagem golpe sobre o cenário | **7,19:1** | AAA | 4.5:1 |
| `--destaque` | `--cenario` | Avatar e HUD sobre o cenário | **6,68:1** | AA | 4.5:1 |

---

## 2. TIPOGRAFIA

| Campo | Valor |
|---|---|
| Família | `"Atkinson Hyperlegible", Verdana, Tahoma, sans-serif` |
| Licença | SIL Open Font License 1.1 — Braille Institute of America |
| Arquivos | `assets/fontes/AtkinsonHyperlegible-Regular.woff2` · `assets/fontes/AtkinsonHyperlegible-Bold.woff2` |
| Altura de linha | 1.6 |
| Espaço entre letras | 0.02em |
| Largura máxima de texto | 60ch |

> 📚 **A Atkinson Hyperlegible foi criada pelo Braille Institute para baixa visão.** Ela
> diferencia os caracteres que mais se confundem — `I l 1`, `O 0`, `rn m`. A fonte está
> **embutida em `assets/fontes/`**, nunca carregada do Google Fonts: o jogo precisa abrir
> por `file://` numa máquina sem internet (RNF-22, RNF-23, Plano B do risco R-09).

### 2.1. Escala

| Token | Desktop | Mobile (≤480px) | Uso | Requisito |
|---|---|---|---|---|
| `--fonte-titulo` | **40px** | 32px | Título do jogo | — |
| `--fonte-subtitulo` | **32px** | 26px | Títulos de tela | — |
| `--fonte-destaque` | **28px** | 24px | Nome do sinal no cartão | RNF-04 |
| `--fonte-cartao` | **24px** | 22px | Explicação educativa | RNF-04 — mín. 24px no desktop |
| `--fonte-hud` | **24px** | 20px | Pontos, vidas, tempo | RNF-03 |
| `--fonte-corpo` | **20px** | 18px | Texto geral | RNF-03 |
| `--fonte-minima` | **18px** | 18px | Aviso de privacidade | RNF-03 — piso absoluto |

> 🔒 **18px é o piso absoluto — nenhum texto do produto pode ser menor.** Se algo não cabe
> em 18px, a solução é **reduzir o texto**, jamais reduzir a fonte. O gerador falha se
> qualquer valor da escala furar esse piso, em qualquer largura de tela.

---

## 3. DIMENSÕES

| Token | Valor | Mobile | Uso | Requisito |
|---|---|---|---|---|
| `--alvo-min` | **48px** | — | Piso de alvo interativo | RNF-05 — excede os 44px do WCAG de propósito |
| `--alvo-primario` | **64px** | 56px | Botão primário e D-pad | RNF-05 |
| `--alvo-secundario` | **56px** | 48px | Botão secundário | — |
| `--espaco-alvos` | **12px** | — | Distância mínima entre alvos | — |
| `--raio-borda` | **8px** | — | Cantos arredondados | — |
| `--borda-largura` | **2px** | — | Espessura de borda | — |
| `--foco-largura` | **3px** | — | Contorno de foco | RNF-11 — WCAG 2.4.7 |
| `--foco-offset` | **2px** | — | Afastamento do contorno de foco | — |
| `--transicao-max` | **200ms** | — | Duração máxima de transição | — |
| `--sprite-base` | **32px** | — | Tamanho base do sprite | DEC-14 |
| `--sprite-escala` | **2** | — | Escala de renderização — inteira, nunca fracionada | DEC-14 |

---

## 4. ONDE ESTES TOKENS VIVEM

| Arquivo | Papel |
|---|---|
| `design/tokens.json` | **Fonte única de verdade.** Editar aqui |
| `css/tokens.css` | Gerado — consumido pelo jogo |
| Este documento | Gerado — referência para os demais documentos |
| `assets/marca/paleta.png` | Gerado — folha de amostras para relatório e slides |
| `ferramentas/gerar_sprites.py` | Lê a paleta daqui; falha se alguma cor violar o mínimo |
| `ferramentas/gerar_marca.py` | Lê a paleta daqui |

```
   design/tokens.json
        │
        ├──▶ css/tokens.css            (o jogo consome)
        ├──▶ 04-paleta-e-tipografia.md (os documentos citam)
        ├──▶ assets/marca/paleta.png   (relatório e apresentação)
        ├──▶ gerar_sprites.py          (a arte obedece)
        └──▶ gerar_marca.py            (a marca obedece)
```

> 🎯 **Repare que a seta nunca aponta para trás.** Nada consome um valor e o republica:
> tudo deriva do mesmo ponto. É o que torna impossível a divergência que a SM-008 registrou
> — e é a mesma ideia das cinco regras de arquitetura verificáveis por `grep` do Diagrama
> de Componentes §1.2. Regra que não tem como ser verificada é intenção, não regra.

---
*Documento gerado por `gerar_tokens.py` · Vigilante Digital · GWM-2026.2*
