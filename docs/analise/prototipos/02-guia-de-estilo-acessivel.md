# GUIA DE ESTILO ACESSÍVEL

| Campo | Valor |
|---|---|
| **Produto** | Vigilante Digital |
| **Versão** | 1.2 |
| **Data** | 08/09/2026 |
| **Autor** | 🎩 `[AS]` |
| **Pacote EAP** | 1.3.4.2 |
| **Conformidade** | WCAG 2.1 nível AA (W3C) · Lei 13.146/2015 (LBI) |

---

## 📚 AULA — Acessibilidade não é "um recurso a mais"

### O erro de enquadramento

> ❌ *"Vamos fazer o jogo e, se sobrar tempo, deixamos acessível."*
> ✅ *"O jogo é PARA um público com limitações visuais e motoras. Acessibilidade É o produto."*

Neste projeto isso é literal: o público-alvo tem 50+ anos. **Um jogo com fonte 14px e contraste
2:1 não é "menos acessível" — ele é inutilizável pelo único público que ele pretende servir.**

### O número que decide tudo: razão de contraste

> **Razão de contraste** = quanto a cor do texto se diferencia do fundo, numa escala de **1:1**
> (invisível) a **21:1** (preto no branco).

| Nível WCAG | Texto normal | Texto grande (≥24px ou ≥19px negrito) | Componentes de UI |
|---|---|---|---|
| A | — | — | — |
| **AA (nosso compromisso)** | **4.5:1** | **3:1** | **3:1** |
| AAA | 7:1 | 4.5:1 | — |

**Como medir:** [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/) —
cola as duas cores e ele calcula. Leva 5 segundos.

> 🔥 **Por que 4.5:1 e não "o que parecer bom":**
> O número **não** foi escolhido por estética. Ele corresponde à perda de sensibilidade ao
> contraste de uma pessoa com acuidade visual **20/40** — típica de alguém por volta dos 80 anos,
> ou de qualquer pessoa lendo sob luz forte.
>
> **Você não consegue avaliar isso "no olho"**, porque você não tem essa condição. Por isso se mede.

---

## 1. PALETA DE CORES

> ⚠️ **Toda combinação abaixo foi verificada.** Nenhuma cor entra na paleta sem razão de
> contraste calculada.
>
> 🔧 **v1.1 — os números desta seção foram recalculados (SM-008).** A v1.0 trazia valores
> obtidos à mão e transcritos, todos superestimados; a linha `--legitima` chegava a exibir
> o selo AAA com 6,98:1, que é **AA**. Nenhuma combinação reprovou — o compromisso do
> projeto é **AA** (4,5:1 texto / 3:1 gráfico) e todas passam com folga.
>
> 🔒 **A fonte de verdade deixou de ser esta tabela.** A função `verificar_contraste()` em
> `ferramentas/gerar_sprites.py` recalcula a paleta pela fórmula oficial
> da WCAG a cada geração de sprite e **interrompe o build** se alguma cor violar o mínimo.
> Tabela transcrita envelhece; verificação executável, não. Ver Manual da Marca §6.1.

### 1.1. Cores base

| Token | Hex | Uso | Contraste sobre `--fundo` | ✅ |
|---|---|---|---|---|
| `--fundo` | `#F5F1E8` | Fundo geral (bege claro, menos ofuscante que branco puro) | — | — |
| `--texto` | `#1A1A1A` | Texto principal | **15,44:1** | ✅ AAA |
| `--texto-suave` | `#3D3D3D` | Texto secundário | **9,64:1** | ✅ AAA |
| `--borda` | `#4A4A4A` | Bordas e separadores | 7,86:1 | ✅ AA |

> 📚 **Por que fundo bege (`#F5F1E8`) e não branco puro (`#FFFFFF`)?**
> Branco puro em tela produz ofuscamento (*glare*), que é mais incômodo para olhos mais velhos e
> reduz a legibilidade em sessões longas. O bege claro mantém contraste altíssimo com o texto e
> é mais confortável. **Decisão baseada no público, não em tendência de design.**

### 1.2. Cores semânticas

| Token | Hex | Significado | Contraste sobre `--fundo` | ✅ |
|---|---|---|---|---|
| `--legitima` | `#1B5E20` | Mensagem legítima (verde escuro) | **6,98:1** | 🟠 **AA** |
| `--golpe` | `#8B1A1A` | Mensagem fraudulenta (vermelho escuro) | **8,24:1** | ✅ AAA |
| `--destaque` | `#0D47A1` | Botões primários (azul escuro) | **7,66:1** | ✅ AAA |
| `--atencao` | `#7A4E00` | Avisos (âmbar escuro) | **6,39:1** | ✅ AA |

> ⚠️ **Repare: todas as cores semânticas são ESCURAS.**
> Verde `#4CAF50` (o "verde de sucesso" padrão do Material Design) tem contraste de apenas
> **2.6:1** sobre fundo claro — **reprovado até no nível A**. Cores vivas e saturadas são
> bonitas em telas de designer e ilegíveis para o nosso público.
>
> 🎯 **Escolher cor escura não é escolha estética. É consequência aritmética do requisito RNF-01.**

### 1.3. Texto sobre cor

| Combinação | Contraste | ✅ |
|---|---|---|
| Branco `#FFFFFF` sobre `--destaque` `#0D47A1` | **8,63:1** | ✅ AAA |
| Branco sobre `--legitima` `#1B5E20` | **7,87:1** | ✅ AAA |
| Branco sobre `--golpe` `#8B1A1A` | **9,29:1** | ✅ AAA |

---

## 2. 🔴 REGRA DE OURO — NUNCA DEPENDER SÓ DE COR (RNF-06)

Aproximadamente **8% dos homens** e **0,5% das mulheres** têm alguma forma de daltonismo.
No nosso público (adultos 50+), isso significa que, num grupo de 25 pessoas, **1 a 2 não
distinguem verde de vermelho**.

### Sistema de 3 canais redundantes

| Elemento | Canal 1: **ÍCONE** | Canal 2: **FORMA** | Canal 3: cor |
|---|---|---|---|
| Mensagem **legítima** | ✓ (check) | Borda **contínua**, canto arredondado | verde escuro |
| Mensagem **golpe** | ⚠ (alerta) | Borda **tracejada**, canto reto | vermelho escuro |
| Ponto forte (diagnóstico) | ✓ | Barra cheia + **primeiro na lista** | verde |
| Ponto fraco (diagnóstico) | ⚠ | Barra vazada + **último na lista** | vermelho |

### ✅ Teste de verificação obrigatório

```
   1. DevTools → Rendering → "Emulate vision deficiencies"
   2. Testar: Protanopia · Deuteranopia · Tritanopia · Achromatopsia
   3. Em CADA modo, jogar 1 partida completa
   4. Critério: consegui distinguir golpe de legítima em 100% dos casos?

   Teste rápido alternativo: print da tela → converter para escala de cinza.
   Se ainda dá para jogar, está correto.
```

---

## 3. TIPOGRAFIA

### 3.1. Família

```css
--fonte-principal: "Atkinson Hyperlegible", "Verdana", "Tahoma", sans-serif;
```

| Fonte | Por quê |
|---|---|
| **Atkinson Hyperlegible** | Criada pelo **Braille Institute** especificamente para baixa visão. Diferencia caracteres que costumam se confundir: `I l 1`, `O 0`, `rn m`. Licença SIL OFL (gratuita, Google Fonts) |
| Verdana / Tahoma | Fallback — larguras generosas, alta legibilidade em tela, presentes em qualquer sistema |

> ⚠️ **Nada de fonte "bonitinha", condensada, manuscrita ou com serifa fina.**
> Legibilidade > personalidade — sempre, e especialmente aqui.
>
> ⚠️ **RNF-23 (zero dependência externa em execução):** a fonte deve ser **baixada e embutida
> localmente**, não carregada do Google Fonts. Se o jogo rodar offline na apresentação de 05/12
> (Plano B do R-09), a fonte remota não carregaria e o layout quebraria.

### 3.2. Escala tipográfica

| Token | Tamanho | Uso | Requisito |
|---|---|---|---|
| `--fonte-titulo` | 40px / 32px mobile | Título do jogo | — |
| `--fonte-subtitulo` | 32px / 26px | Títulos de tela | — |
| `--fonte-destaque` | 28px / 24px | Nome do sinal no cartão | RNF-04 |
| `--fonte-cartao` | **24px** / 22px | Explicação educativa | **RNF-04 (mín. 24px)** |
| `--fonte-corpo` | **20px** / 18px | Texto geral | **RNF-03 (mín. 18px)** |
| `--fonte-hud` | 24px / 20px | Pontos, vidas, tempo | RNF-03 |
| `--fonte-minima` | **18px** | Aviso de privacidade | **RNF-03 — piso absoluto** |

> 🔒 **`18px` é o piso absoluto. Nenhum texto do produto pode ser menor.**
> Se algo "não cabe" em 18px, a solução é **reduzir o texto**, jamais reduzir a fonte.

### 3.3. Espaçamento

| Propriedade | Valor | Justificativa |
|---|---|---|
| `line-height` | **1.6** | Espaçamento generoso facilita a leitura com presbiopia |
| `letter-spacing` | 0.02em | Leve separação melhora o reconhecimento de caracteres |
| `max-width` de texto | **60 caracteres** | Linha longa faz perder a posição ao voltar |
| Margem entre blocos | mín. 24px | Separação clara entre grupos de informação |

---

## 4. DIMENSÕES DE ALVOS INTERATIVOS

| Elemento | Desktop | Mobile | Mínimo WCAG | Requisito |
|---|---|---|---|---|
| Botão primário | 64px altura | 56px | 44px | RNF-05 |
| Botão secundário | 56px | 48px | 44px | RNF-05 |
| **D-pad tátil** | — | **64×64px** por direção | 44px | RF-13 · RNF-05 |
| Campo de entrada | 56px | 52px | — | — |
| Espaço entre alvos | **mín. 12px** | mín. 12px | — | Evita toque acidental |

> 🎯 **Adotamos 48px de mínimo, embora o WCAG 2.1 exija 44px.**
> Motivo: o critério WCAG foi calibrado para a população geral. Para adultos 50+, com menor
> precisão motora, a folga de 4px reduz significativamente o erro de toque.
>
> 📚 **Isto se chama "exceder a norma por conhecimento do público".** A norma é o piso, não o alvo.

---

## 5. ESTADOS VISUAIS

| Estado | Tratamento | Requisito |
|---|---|---|
| **Normal** | Cor base, borda 2px | — |
| **Hover** | Fundo escurece 10%, cursor `pointer` | — |
| **Foco (teclado)** | **Contorno de 3px sólido, cor `--destaque`, offset 2px** | **RNF-11 · WCAG 2.4.7** |
| **Pressionado** | Fundo escurece 20% | — |
| **Desabilitado** | Opacidade 50% **+ ícone de cadeado** | Não depender só de opacidade |

```css
/* ⚠️ NUNCA fazer isto: */
*:focus { outline: none; }
/* Remove o indicador de foco e torna o teclado inutilizável.
   É a violação de acessibilidade mais comum da web, e vem de designers
   que acham o contorno "feio". Se está feio, ESTILIZE — não remova. */

/* ✅ Fazer isto: */
*:focus-visible {
  outline: 3px solid var(--destaque);
  outline-offset: 2px;
}
```

---

## 6. MOVIMENTO E ANIMAÇÃO

| Regra | Valor | Requisito |
|---|---|---|
| Nada pisca acima de **3 Hz** | Obrigatório | RNF-12 · WCAG 2.3.1 (risco de convulsão) |
| Transições | máx. 200ms | Rápidas o bastante para não atrasar |
| Respeitar `prefers-reduced-motion` | Obrigatório | Usuários com sensibilidade a movimento |

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## 7. IDENTIDADE PIXEL ART (DEC-14)

| Regra | Valor | Justificativa |
|---|---|---|
| Tamanho base do sprite | **32×32 px** mínimo | Sprites menores ficam ilegíveis para o público |
| Escala de renderização | **2× ou 3×** (nunca fracionada) | Escala fracionada produz borrão |
| Renderização | `image-rendering: pixelated` | Mantém as bordas nítidas |
| Paleta por sprite | máx. **8 cores** | Estética pixel art coerente + arquivo leve (RNF-17) |
| Contraste do sprite | ≥ 3:1 contra o cenário | RNF-02 |

```css
canvas, img.sprite {
  image-rendering: pixelated;
  image-rendering: crisp-edges; /* fallback Firefox */
}
```

> 🎯 **A pixel art aqui resolve três coisas de uma vez:**
> 1. Atende ao objetivo pedagógico da ementa (*"Criação de imagens e Pixel Art"*)
> 2. Produz arquivos pequenos → ajuda o RNF-14 (carga ≤3s)
> 3. Paleta limitada **facilita** atingir contraste WCAG — menos cores, mais controle
>
> 📚 **Restrição estética virou vantagem técnica.** Nem sempre acontece, mas quando acontece,
> vale registrar: é o sinal de que a decisão estava alinhada com o resto do projeto.

---

## 8. TOKENS CSS (implementação)

> ⚙️ **Os tokens deixaram de morar aqui (SM-010).**
>
> Até a v1.1, esta seção trazia o bloco `:root { ... }` inteiro, com as razões de contraste
> escritas nos comentários. Eram **os mesmos números do §1, digitados uma segunda vez** — e,
> quando a SM-008 corrigiu as tabelas do §1, este bloco ficou para trás e passou a publicar
> sete valores errados. O defeito não foi de desatenção: foi de **arquitetura de documento**.
> Enquanto o mesmo número existir em dois lugares, um dos dois estará errado em algum momento.

| Onde estão agora | Arquivo |
|---|---|
| **Fonte única de verdade** | `design/tokens.json` |
| CSS pronto para uso | `css/tokens.css` — **gerado** |
| Referência para documentos | [`04-paleta-e-tipografia.md`](04-paleta-e-tipografia.md) — **gerado** |
| Folha de amostras | `assets/marca/paleta.png` — **gerada** |

```bash
# regenera CSS, documento de referência e folha de amostras,
# e confere se ESTE guia continua batendo com o calculado:
python3 vigilante-digital/ferramentas/gerar_tokens.py
```

> 🔒 **O gerador audita este documento.** Ele lê as tabelas do §1, recalcula cada razão pela
> fórmula da WCAG 2.1 e **falha** se algum número publicado aqui divergir. Foi assim que os sete
> valores obsoletos desta seção foram encontrados — não por releitura, mas porque a verificação
> passou a ser executável.
>
> 🎯 **A lição vale além deste guia:** quando um erro de transcrição aparece, a reação instintiva
> é *"vou conferir com mais cuidado"*. Cuidado não escala e não sobrevive à próxima edição.
> O que resolve é **eliminar a segunda cópia** — e, onde ela precisar existir, fazer com que
> alguém a confira sozinho, sempre.

---

## 9. ✅ CHECKLIST DE VERIFICAÇÃO

| # | Item | Ferramenta | Requisito |
|---|---|---|---|
| 1 | Toda combinação de cor com contraste ≥4.5:1 | WebAIM Contrast Checker | RNF-01 |
| 2 | Componentes de UI com contraste ≥3:1 | WebAIM | RNF-02 |
| 3 | Nenhum texto abaixo de 18px | DevTools → Computed | RNF-03 |
| 4 | Textos-chave ≥24px | DevTools | RNF-04 |
| 5 | Alvos ≥48×48px | DevTools → box model | RNF-05 |
| 6 | Golpe × legítima distinguível em escala de cinza | Print + conversão | RNF-06 |
| 7 | Legível com zoom de 200% | Ctrl + | RNF-07 |
| 8 | Foco visível em todos os interativos | Navegar com Tab | RNF-11 |
| 9 | Nada pisca acima de 3 Hz | Inspeção visual | RNF-12 |
| 10 | Fonte embutida localmente (sem CDN) | DevTools → Network offline | RNF-23 |
| 11 | Zero termos técnicos proibidos | Busca por: phishing, malware, URL, download, spam | RN-18 |
| 12 | Zero termos condescendentes | Busca por: "é fácil", "simples", "basta", "é só" | RN-19 |

> 🎯 **Os itens 11 e 12 são buscas automatizáveis.** Regras de tom que pareciam subjetivas viraram
> `grep`. É o que torna verificável o que normalmente ficaria na esfera da opinião.

---
*Guia de Estilo Acessível · v1.2 · Pacote EAP 1.3.4.2 · tokens em `design/tokens.json`*
