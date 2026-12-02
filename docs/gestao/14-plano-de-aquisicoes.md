# PLANO DE GERENCIAMENTO DAS AQUISIÇÕES

| Campo | Valor |
|---|---|
| **Projeto** | GWM-2026.2 |
| **Versão** | 1.0 |
| **Data** | 08/09/2026 |
| **Autor** | 🎩 `[PM]` |
| **Área PMBOK** | 9 — Aquisições (12.1 a 12.3) |

---

## 📚 AULA — "Não vou comprar nada. Por que existe um plano de aquisições?"

Porque **aquisição não é só compra**. É a decisão **fazer × comprar × obter de terceiro**
(*make or buy*), e ela existe mesmo quando tudo é gratuito.

E há um segundo motivo, mais importante:

> 🔥 **Todo asset gratuito tem uma LICENÇA. Licença é contrato.**
> Usar uma imagem "achada no Google" num trabalho acadêmico público é **violação de direito autoral**
> — e ninguém te avisa até o dia em que alguém percebe. Este plano existe para que isso não aconteça.

### Análise Fazer × Comprar (*make or buy*)

| Critério | Fazer | Obter pronto |
|---|---|---|
| Custo em horas | Alto | Baixo |
| Controle sobre o resultado | Total | Limitado |
| Risco de licença | Nenhum | **Existe** |
| Aderência ao objetivo pedagógico | Alta | Baixa |

---

## 1. DECISÕES DE AQUISIÇÃO

| # | Item | Decisão | Justificativa |
|---|---|---|---|
| A1 | Ambiente de desenvolvimento (VS Code) | **Obter (gratuito)** | Exigido pela ementa; sem alternativa |
| A2 | Controle de versão (Git/GitHub) | **Obter (gratuito)** | Padrão de mercado; gera portfólio (ON-4) |
| A3 | Engine de jogo | ❌ **Não adquirir** | Proibido por RE-03 e PR-07 (confirmada em E01) |
| A4 | Biblioteca JS | ❌ **Não adquirir** | Idem A3 |
| A5 | **Spritesheet do avatar** | ✅ **Fazer (autoral, gerado por script)** | Revisto por **SM-007** — ver §1.2 |
| A6 | **Ícones e cenário** | ✅ **Fazer (autoral, gerado por script)** | Revisto por **SM-007** — ver §1.2 |
| A7 | **Efeitos sonoros** | ✅ **Fazer (síntese por script)** | Revisto por **SM-007** — a premissa de "equipamento" caiu: síntese aditiva não usa microfone nem estúdio |
| A8 | Fontes tipográficas | **Obter (SIL OFL / Google Fonts)** | Licença livre e legibilidade validada |
| A9 | Hospedagem (GitHub Pages) | **Obter (gratuito)** | Permite demo por URL; mitiga R-09 |
| A10 | Conteúdo sobre golpes | **Fazer (autoral, baseado em fontes públicas)** | RE-12 proíbe reproduzir marcas reais |

### 1.1. Análise detalhada de A5/A6 (a única decisão realmente disputada)

| | Obter (CC0) | Fazer (pixel art autoral) |
|---|---|---|
| Esforço | 0,5 h (busca) | 4 h |
| Qualidade visual | Superior | Simples |
| **Aderência à ementa** | Neutra | ✅ A ementa cita **"Criação de imagens e Pixel Art"** |
| Risco de licença | Baixo se CC0 | Nenhum |
| Risco de prazo | Baixo | Médio |

**Decisão `[PM]` original (v1.0):** **abordagem híbrida com prioridade a obter.**
1. Buscar primeiro em fontes CC0 (Kenney.nl, OpenGameArt).
2. Produzir autoralmente **apenas** os ícones de "mensagem legítima" e "golpe" — que são o
   elemento educativo central, precisam ser distinguíveis sem cor (CA-16) e dificilmente existem
   prontos com essa exigência.

**Justificativa:** atende ao objetivo pedagógico de pixel art **onde ele importa** (o elemento
que carrega a mensagem educativa), sem gastar 4h reproduzindo um avatar genérico que já existe
em domínio público. **Priorizar esforço criativo no que é único do seu projeto** é decisão de
produto, não economia de tempo.

---

### 1.2. REVISÃO DA DECISÃO A5/A6/A7 — SM-007 (14/09/2026)

A decisão original priorizava **obter** assets CC0 e produzir autoralmente apenas os
ícones de mensagem. Ao executar o pacote 1.3.5, **três fatos novos** inverteram o cálculo.

| # | Fato novo | Efeito sobre a decisão |
|---|---|---|
| 1 | A paleta tem **contraste verificado** e o público exige AA. Asset CC0 vem com a paleta do autor original — em geral saturada e clara. Reconformar arte de terceiro à paleta custa **mais** que gerá-la já conforme | Derruba a vantagem de esforço do "obter" |
| 2 | Os assets passaram a ser **gerados por script**, e não desenhados. O custo caiu de ~4 h de ilustração para ~2 h de código, e o resultado é **regenerável e revisável por diff** | Derruba a vantagem de custo do "obter" |
| 3 | A premissa de A7 era que produzir áudio *"exige competência e equipamento fora do escopo"*. Isso vale para **gravação**. **Síntese aditiva** não usa microfone, sala tratada nem instrumento — só aritmética | A premissa de A7 era falsa |

**Decisão revista `[PM]`:** **fazer (autoral, gerado por script)** para A5, A6 e A7.

| Dimensão | Impacto |
|---|---|
| Escopo | 🟢 Nenhum requisito muda |
| Prazo | 🟢 Pacote 1.3.5 executado **antecipadamente** (previsto S5, feito em S0) |
| Custo | 🟢 Dentro das 2 h do pacote |
| Qualidade | 🟡 **Troca deliberada:** perde-se sofisticação visual, ganha-se conformidade verificável. Arte gerada por script é simples — e não compete com ilustração profissional |
| Risco | 🟢 **Elimina** o risco de licença (R-11) e reduz **R-09**: zero arquivo de terceiro, zero dependência de download |

> 🎯 **O que mudou não foi o gosto, foi a informação.** A decisão v1.0 estava correta para
> o que se sabia em 08/09: comparava *comprar pronto* com *desenhar à mão*. A opção que
> venceu — *gerar por código* — não estava na mesa porque ninguém a tinha colocado.
>
> 📚 **Lição:** quando uma decisão registrada é revertida, a primeira pergunta é *"a decisão
> estava errada, ou o conjunto de alternativas estava incompleto?"*. Quase sempre é o
> segundo. Registrar a decisão original **e** a razão da virada é o que permite fazer essa
> pergunta meses depois — reescrever a v1.0 para fingir que sempre soubemos destruiria isso.

> ⚠️ **O que a revisão NÃO autoriza:** dispensar a política de licenciamento do §2. Se um
> asset de terceiro entrar depois, ele passa pelo mesmo crivo e pela mesma tabela do §3.

---

## 2. POLÍTICA DE LICENCIAMENTO (obrigatória)

### 2.1. Licenças ACEITAS

| Licença | O que permite | Exige atribuição? |
|---|---|---|
| **CC0 / Domínio Público** | Tudo | ❌ Não (mas registramos assim mesmo) |
| **CC BY 4.0** | Uso, modificação, redistribuição | ✅ **Sim, obrigatória** |
| **CC BY-SA 4.0** | Idem, mas o derivado herda a licença | ✅ Sim |
| **SIL Open Font License** | Uso e embutimento de fontes | ✅ Sim |
| **MIT / Apache 2.0** | Código | ✅ Sim |

### 2.2. Licenças REJEITADAS

| Licença | Motivo da rejeição |
|---|---|
| **CC BY-NC** (não comercial) | Ambiguidade sobre uso acadêmico/institucional; evitar por precaução |
| **CC BY-ND** (sem derivados) | Impede adaptar (redimensionar, recortar spritesheet) |
| **"Grátis para uso pessoal"** | Projeto institucional não é uso pessoal |
| **Sem licença declarada** | ⛔ **PROIBIDO** — ausência de licença significa "todos os direitos reservados" |

> 🔥 **A regra que mais gente ignora:** conteúdo **sem licença declarada NÃO é livre.**
> Por padrão, tudo é protegido por direito autoral. "Estava na internet" e "não tinha aviso"
> não são autorizações — são exatamente a situação em que você **não** tem permissão.

---

## 3. REGISTRO DE ATIVOS ADQUIRIDOS (a preencher durante a execução)

| # | Ativo | Arquivo | Fonte | Autor | Licença | Data | Atribuição feita? |
|---|---|---|---|---|---|---|---|
| 1 | Sprites do jogo (avatar, mensagens, sinais, HUD, D-pad) | `assets/sprites/*.png` | Autoral — `ferramentas/gerar_sprites.py` | Equipe GWM-2026.2 | **CC0 1.0** | 14/09/2026 | ☑ |
| 2 | Efeitos sonoros (6 arquivos) | `assets/audio/*.wav` | Autoral — `ferramentas/gerar_audio.py` | Equipe GWM-2026.2 | **CC0 1.0** | 14/09/2026 | ☑ |
| 3 | Identidade visual (logo, símbolo, favicon) | `assets/marca/*` | Autoral — `ferramentas/gerar_marca.py` | Equipe GWM-2026.2 | **CC BY 4.0** | 14/09/2026 | ☑ |
| 4 | Fonte de bitmap 5×7 do logotipo | embutida em `gerar_marca.py` | Autoral | Equipe GWM-2026.2 | **CC0 1.0** | 14/09/2026 | ☑ |
| 5 | Atkinson Hyperlegible — Regular e Bold (`woff2` + `ttf`) | `assets/fontes/` | github.com/googlefonts/atkinson-hyperlegible | Braille Institute of America | **SIL OFL 1.1** *(`OFL.txt` copiado junto)* | 14/09/2026 | ☑ |
| 6 | Banco de conteúdo educativo — 24 mensagens, 5 sinais, 3 fases | `js/dominio/*.js` | Autoral | Equipe GWM-2026.2 | **CC0 1.0** | 14/09/2026 | ☑ |
| 7 | | | | | | | ☐ |

> ✅ **Não há mais dependência externa em tempo de execução.** A fonte foi baixada e está
> **embutida em `assets/fontes/`**, com o `OFL.txt` ao lado. Carregá-la do Google Fonts
> violaria RNF-23 e quebraria o Plano B do risco R-09 (jogo abrindo por `file://`, sem
> internet, na máquina da apresentação).
>
> 📌 **A licença SIL OFL exige que o aviso de copyright acompanhe o software.** Por isso
> `OFL.txt` foi copiado para dentro de `assets/fontes/` — e não apenas citado no
> `ATTRIBUTIONS.md`. Citar não cumpre a licença; **acompanhar** cumpre.

> **Regra operacional:** nenhum arquivo entra na pasta `assets/` sem uma linha preenchida nesta tabela.
> Um arquivo `ATTRIBUTIONS.md` será mantido na raiz do repositório com os créditos completos.

---

## 4. FONTES RECOMENDADAS

| Tipo | Fonte | Licença típica |
|---|---|---|
| Sprites e tilesets | Kenney.nl | CC0 |
| Arte de jogo em geral | OpenGameArt.org | Variada — **verificar item a item** |
| Efeitos sonoros | Freesound.org | Variada — **verificar item a item** |
| Efeitos sonoros | Kenney Audio | CC0 |
| Fontes | Google Fonts | SIL OFL |
| Ícones | Material Symbols | Apache 2.0 |
| Conteúdo sobre golpes | gov.br, CERT.br, Febraban, Procon | Uso informativo — **reescrever com palavras próprias** |

---

## 5. CRITÉRIOS DE ACEITAÇÃO DE UM ATIVO

- [ ] Licença identificada, verificada e registrada na tabela §3
- [ ] Licença consta da lista de aceitas (§2.1)
- [ ] Atribuição adicionada ao `ATTRIBUTIONS.md`
- [ ] Formato adequado (PNG com transparência / OGG+MP3 para áudio)
- [ ] Tamanho de arquivo compatível com carga ≤ 3s (MQ-06)
- [ ] Contraste do ativo verificado (se carregar informação — CA-16)
- [ ] **Não** reproduz marca, logotipo ou identidade de instituição real (RE-12)

---

## 6. APROVAÇÃO

| Papel | Assinatura | Data |
|---|---|---|
| Gerente do Projeto | ☐ Elaborado e aprovado | ___/___/2026 |
