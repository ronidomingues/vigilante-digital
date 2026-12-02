# MANUAL DA MARCA — VIGILANTE DIGITAL

| Campo | Valor |
|---|---|
| **Produto** | Vigilante Digital |
| **Projeto** | GWM-2026.2 |
| **Versão** | 1.0 |
| **Data** | 14/09/2026 |
| **Autor** | 🎩 `[PO/AS]` |
| **Pacote EAP** | 1.3.5.1 (assets) · complementa 1.3.4.2 (Guia de Estilo) |
| **Entradas** | DEC-11 (nome) · DEC-14 (pixel art) · Guia de Estilo Acessível v1.0 · Personas |
| **Artefatos** | `assets/marca/` — gerados por `ferramentas/gerar_marca.py` |

---

## 📚 AULA — Manual de marca não é o desenho da logo

A logo é **um** dos entregáveis do manual, e nem é o mais importante. O manual existe
para responder a uma pergunta que aparece meses depois: *"posso usar assim?"*

Sem manual, cada aplicação da marca é uma decisão nova, tomada por quem está com pressa.
Em três meses a marca tem cinco tons de azul, dois espaçamentos e uma versão esticada
que alguém fez para caber num slide. **A marca não morre de feiura; morre de erosão.**

> 🎯 **O teste do manual:** entregue-o a alguém que não participou do projeto e peça que
> aplique a marca num cartaz. Se essa pessoa conseguir sem te perguntar nada, o manual
> funciona. Se ela precisar perguntar, falta uma regra — e é aí que a erosão começa.

---

## 1. A MARCA EM UMA FRASE

> **Vigilante Digital** é um jogo que devolve autonomia a quem tem 50 anos ou mais,
> ensinando a reconhecer golpes pela prática — **sem medo e sem condescendência**.

Tudo neste manual deriva dessa frase. Quando houver dúvida sobre uma aplicação,
a pergunta é: *isso transmite competência ou transmite susto?*

---

## 2. O SÍMBOLO

```
        ┌────────────────────────┐
        │████████████████████████│   escudo  = proteção
        │████████████████████████│
        │██████░░░░░░░░░░░░██████│   olho    = vigilância
        │████░░░░░██████░░░░░████│
        │███░░░░░█▓▓████░░░░░░███│   pixel   = digital
        │████░░░░░██████░░░░░████│
        │██████░░░░░░░░░░░░██████│
        │████████████████████████│
        │ ██████████████████████ │
        │   ██████████████████   │
        │      ████████████      │
        │         ██████         │
        │            ██          │
        └────────────────────────┘
```

| Elemento | Significado | Por que este e não outro |
|---|---|---|
| **Escudo** | Proteção, defesa | Cadeado sugere *trancar* — o oposto da mensagem. O jogo não quer que o público se feche; quer que ele circule com segurança |
| **Olho** | Vigilância, atenção | "Vigilante" é quem **vê antes**. O olho é a competência que o jogo treina |
| **Grade de pixels** | Digital, e o próprio jogo | A marca é feita da mesma matéria que o produto (DEC-14) |

### 2.1. 🔑 O símbolo não foi inventado para a marca

O escudo do logotipo é **o mesmo emblema que o avatar usa no peito**, com mais resolução.

> 🎯 Isso não é economia de esforço — é a diferença entre uma marca **aplicada** ao produto
> e uma marca **extraída** dele. Quando o jogador vê a logo na tela inicial e depois vê o
> mesmo escudo no peito do personagem que ele controla, a marca deixa de ser um selo e vira
> parte da ficção: **o jogador veste a marca.**

---

## 3. VERSÕES E QUANDO USAR CADA UMA

| Arquivo | Versão | Use quando |
|---|---|---|
| `logo-horizontal.svg` | Símbolo + texto lado a lado | **Padrão.** Cabeçalhos, tela inicial, slides |
| `logo-vertical.svg` | Símbolo sobre o texto | Espaço estreito e alto; cartaz; perfil de rede social |
| `simbolo.svg` | Só o escudo | Quando o nome já aparece perto; ícone de aplicação |
| `logo-mono.svg` | Uma cor só | Impressão P&B, fotocópia, carimbo, fundo colorido |
| `logo-invertida.svg` | Clara sobre fundo escuro | Fundo escuro apenas |
| `favicon.svg` | 16×16, redesenhada | Aba do navegador, atalho |

> 📚 **Por que o favicon é um desenho diferente, e não a logo reduzida:**
> em 16×16 o olho inteiro vira um borrão cinza. Reduzir um símbolo complexo não o
> simplifica — só o suja. A versão pequena é **redesenhada** para manter legível o que
> importa naquele tamanho. Isso se chama *hinting* de marca, e quase todo projeto júnior
> pula essa etapa: o resultado é aquele favicon irreconhecível que todo mundo já viu.

---

## 4. ÁREA DE RESPIRO E TAMANHO MÍNIMO

### 4.1. Respiro

A margem livre em volta da marca é de **4 unidades do grid** (4 "pixels" do símbolo, em
qualquer escala). Nada entra nessa faixa: nem texto, nem borda, nem outra logo.

```
   ┌ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ┐
     ↕ 4u
   │  ┌──────────────────────┐   │
   ←4u│   VIGILANTE DIGITAL  │4u →
   │  └──────────────────────┘   │
     ↕ 4u
   └ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ─ ┘
```

### 4.2. Tamanho mínimo

| Versão | Mínimo em tela | Mínimo impresso |
|---|---|---|
| Horizontal | **160 px** de largura | 40 mm |
| Vertical | **96 px** de largura | 25 mm |
| Símbolo | **24 px** | 8 mm |
| Favicon | 16 px | — |

> ⚠️ Abaixo do mínimo, **troque de versão** — não reduza mais. Logo horizontal apertada
> vira mancha; o símbolo sozinho continua legível.
>
> 🔒 **Esta regra é verificada automaticamente (SM-011).** Os mínimos vivem em
> `design/tokens.json`, bloco `marca`, e
> `entregaveis/latex/verificar_marca.py` lê a altura pedida em cada uso da logo, converte para
> largura impressa e **interrompe a compilação** se violar. O verificador roda antes de cada
> build dos entregáveis.
>
> 🔥 **Ele nasceu de uma violação real.** A primeira versão do `gwment.sty` pedia 11 mm de altura
> para a versão horizontal — o que dá **32,6 mm** de largura, 7,4 mm abaixo do mínimo que esta
> mesma página publica. O documento que escreve a regra era desobedecido pelo documento que a
> aplica, e ninguém percebeu, porque a regra vivia só em prosa. Corrigido para 13,5 mm de altura,
> que dá exatamente 40,0 mm.

---

## 5. 🚫 USOS PROIBIDOS

| # | Não faça | Por quê |
|---|---|---|
| 1 | Esticar ou achatar (mudar proporção) | Destrói o grid de pixels, que é a própria identidade |
| 2 | Rotacionar | O escudo tem direção: ponta para baixo |
| 3 | Aplicar sombra, gradiente, brilho ou 3D | A marca é chapada por definição. Gradiente em pixel art é contradição |
| 4 | Trocar as cores por outras fora da paleta | A paleta tem contraste verificado (§6) |
| 5 | Recompor símbolo e texto com outro espaçamento | Use os arquivos prontos |
| 6 | Redigitar "VIGILANTE DIGITAL" em outra fonte | O logotipo é desenho, não texto |
| 7 | Usar sobre foto ou fundo movimentado | Sem contraste garantido, a marca some |
| 8 | Suavizar as bordas (*antialiasing*) ao redimensionar | Use sempre vizinho-mais-próximo. Pixel art borrada é pixel art estragada |
| 9 | Aplicar a versão colorida sobre fundo escuro | Existe a versão invertida para isso |
| 10 | Acrescentar contorno, moldura ou "selo" | Se precisa de moldura para aparecer, o fundo é que está errado |

---

## 6. CORES

A marca usa **um subconjunto** da paleta do Guia de Estilo Acessível — nenhuma cor nova
foi criada para ela.

| Papel na marca | Token | Hex | Contraste sobre `#F5F1E8` |
|---|---|---|---|
| Corpo do escudo | `--destaque` | `#0D47A1` | 7,66:1 |
| Lente do olho | `--fundo` | `#F5F1E8` | — |
| Pupila e logotipo | `--texto` | `#1A1A1A` | 15,44:1 |

### 6.1. 🚨 ACHADO — as razões de contraste do Guia de Estilo estão superestimadas

Ao implementar `gerar_sprites.py`, embuti um verificador que calcula a razão de contraste
pela fórmula oficial da WCAG 2.1 (luminância relativa, *§ Relative luminance*) e **falha a
geração** se alguma cor ficar abaixo do mínimo. Ao rodá-lo contra a paleta publicada,
os números não conferiram:

| Combinação | Guia de Estilo §1 | Valor recalculado | Classificação real |
|---|---|---|---|
| `--texto` sobre `--fundo` | 15.8:1 | **15,44:1** | AAA |
| `--texto-suave` sobre `--fundo` | 10.9:1 | **9,64:1** | AAA |
| `--borda` sobre `--fundo` | 8.6:1 | **7,86:1** | AAA |
| `--legitima` sobre `--fundo` | 8.9:1 ✅ AAA | **6,98:1** | 🟠 **AA** — não AAA |
| `--golpe` sobre `--fundo` | 8.4:1 | **8,24:1** | AAA |
| `--destaque` sobre `--fundo` | 9.2:1 | **7,66:1** | AAA |
| `--atencao` sobre `--fundo` | 6.8:1 | **6,39:1** | AA |
| Branco sobre `--destaque` | 10.4:1 | **8,63:1** | AAA |
| Branco sobre `--legitima` | 10.1:1 | **7,87:1** | AAA |
| Branco sobre `--golpe` | 9.5:1 | **9,29:1** | AAA |

**Gravidade: baixa. Nenhum requisito é violado.**

O compromisso do projeto é **WCAG 2.1 nível AA** (DEC-08, RNF-01): 4,5:1 para texto e
3:1 para elemento gráfico. **Todas as dez combinações continuam aprovadas com folga.**
O que está errado é a **aritmética publicada**, e uma **classificação**: a linha
`--legitima` traz o selo ✅ AAA, mas 6,98:1 fica 0,02 abaixo do limiar de 7:1 do AAA.

| Ação | Detalhe |
|---|---|
| Classificação | **Correção de erro de documentação** — não altera escopo, requisito nem produto |
| Documento afetado | `02-guia-de-estilo-acessivel.md` §1.1, §1.2, §1.3 |
| Encaminhamento | Registrar como SM e corrigir as três tabelas |
| Prevenção | O verificador de `gerar_sprites.py` passa a ser a fonte de verdade: a geração **falha** se alguma cor violar o mínimo |

> 🔥 **Por que este achado importa mais do que o erro que ele corrige.**
> O Guia de Estilo diz, com todas as letras: *"Toda combinação abaixo foi verificada.
> Nenhuma cor entra na paleta sem razão de contraste calculada."* Havia um método
> declarado — e mesmo assim os números saíram errados, porque a verificação foi feita
> **à mão, uma vez, e transcrita**.
>
> 🎯 **A lição:** verificação manual não escala e não sobrevive à transcrição. O mesmo
> documento que exigia o cálculo não tinha como se autoconferir. Agora tem: a regra virou
> código que roda a cada geração e **quebra o build** se for violada. É a diferença entre
> *ter uma norma* e *ter a norma aplicada* — a mesma distinção que o Diagrama de
> Componentes §1.2 já faz para as regras de arquitetura, com os cinco `grep`.
>
> 📚 **Registre isto na carreira:** quando um documento afirma que algo "foi verificado",
> a pergunta certa é *"verificado por quê, e o que acontece se deixar de estar?"*.
> Se a resposta não for um comando que alguém consegue rodar, você tem uma intenção.

---

## 7. TIPOGRAFIA

| Onde | Fonte | Observação |
|---|---|---|
| **Logotipo** | Bitmap autoral 5×7, embutida em `gerar_marca.py` | É **desenho**, não texto. Nunca redigitar |
| **Interface do jogo** | Atkinson Hyperlegible → Verdana → Tahoma | Guia de Estilo §3. Embutir local, nunca do Google Fonts (RNF-23) |
| **Documentos** | A do modelo institucional | Fora do controle deste manual |

> 📚 **Por que o logotipo não usa a Atkinson.** Duas razões. Primeiro, coerência: a marca é
> pixel, e uma fonte vetorial suave ao lado de um símbolo em pixel cria dois materiais na
> mesma assinatura. Segundo, e mais prático: **logo que depende de fonte instalada quebra na
> máquina dos outros.** Na apresentação de 05/12, numa máquina desconhecida e possivelmente
> offline (risco R-09), a fonte não estaria lá — e o logotipo apareceria em Times New Roman.

---

## 8. ICONOGRAFIA

Todos os ícones vêm do mesmo grid de 32×32 e da mesma paleta.

| Grupo | Arquivo | Itens |
|---|---|---|
| Avatar | `sprites/avatar.png` | 4 direções × 4 quadros |
| Mensagens | `sprites/mensagem-legitima.png` · `mensagem-golpe.png` | Legítima e golpe |
| Sinais de alerta | `sprites/sinais.png` | S1 relógio · S2 chave · S3 presente · S4 elo partido · S5 envelope com "?" |
| HUD | `sprites/hud.png` | Vida · tempo · pontos |
| Controle tátil | `sprites/dpad.png` | 4 direções, 64×64 (RNF-05) |

### 8.1. A regra que governa os ícones de mensagem

Legítima e golpe se distinguem por **três canais redundantes**, nunca só por cor (RNF-06):

| | Legítima | Golpe |
|---|---|---|
| Ícone | ✓ check | ⚠ triângulo |
| Forma | borda **contínua**, canto arredondado | borda **tracejada**, canto reto |
| Cor | verde `--legitima` | vermelho `--golpe` |

**Teste aplicado:** os cinco ícones de sinal e os dois de mensagem foram renderizados em
escala de cinza e permanecem distinguíveis. Se um ícone novo entrar, ele passa pelo mesmo
teste antes de ser aceito.

---

## 9. VOZ E TOM

Esta seção vale mais que a logo. A marca de um produto educativo é, sobretudo, **como ele
fala** — e o público deste produto abandona ao primeiro sinal de condescendência.

| ❌ Nunca | ✅ Sempre | Origem |
|---|---|---|
| "É fácil!", "É simples!", "Basta clicar" | "Veja como funciona" | Marlene: *"não quero parecer burra"* |
| "Você errou", "Errado!", "Que pena" | "Esta era falsa. O sinal era: urgência artificial" | RF-28 · DEC-13 |
| "Phishing", "malware", "link malicioso" | "mensagem falsa", "golpe", "link estranho" | RNF-08 — zero jargão |
| "Cuidado, vovó!" | "Você reconhece bem links falsos" | Antônio: *"não me trate como criança"* |
| Ponto de exclamação em cadeia | Ponto final | Urgência é a arma do golpista — não a use |
| Vermelho piscante, som de alarme | Pausa calma e explicação | RF-28 — erro não pune |

> 🔥 **O golpe funciona por pressão. Se o jogo também pressiona, ele ensina pelo método do
> inimigo.** É por isso que "sem susto" não é gentileza: é coerência pedagógica. Um produto
> que assusta treina retração, e retração digital é exatamente o dano que o projeto existe
> para evitar (Business Case §1.2, problema P2).

---

## 10. APLICAÇÕES PREVISTAS

| Aplicação | Versão | Observação |
|---|---|---|
| Tela inicial do jogo | Vertical | Sobre `--fundo` |
| Aba do navegador | `favicon.svg` | — |
| Slides da apresentação (05/12) | Horizontal | Um por slide, canto superior |
| Relatório Final UNISUAM | Horizontal ou mono | Mono se a impressão for P&B |
| README do repositório | Horizontal (PNG) | — |

---

## 11. HISTÓRICO DE REVISÕES

| Versão | Data | Autor | Alteração |
|---|---|---|---|
| 1.0 | 14/09/2026 | `[PO/AS]` | Emissão inicial. Inclui o achado do §6.1 sobre as razões de contraste do Guia de Estilo |

---
*Manual da Marca · v1.0 · Vigilante Digital · Documento controlado*
