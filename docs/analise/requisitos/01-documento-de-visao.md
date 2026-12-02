# DOCUMENTO DE VISÃO DO PRODUTO
## "VIGILANTE DIGITAL"

| Campo | Valor |
|---|---|
| **Produto** | Vigilante Digital |
| **Projeto** | GWM-2026.2 |
| **Versão** | 1.0 |
| **Data** | 08/09/2026 |
| **Autor** | 🎩 `[PO]` Product Owner |
| **Entradas** | TAP · Declaração de Escopo · Atas E01, E02, E03 |

---

## 📚 AULA — TAP × Documento de Visão: por que os dois existem?

| | **TAP** | **Documento de Visão** |
|---|---|---|
| Objeto | O **projeto** (o esforço) | O **produto** (a coisa) |
| Autor | `[PM]` | `[PO]` |
| Vive até | O projeto acabar | O produto ser descontinuado |
| Linguagem | Gestão (prazo, risco, entrega) | Produto (usuário, valor, problema) |
| Pergunta | "Como entregamos isso?" | "Por que alguém usaria isso?" |

> 🎯 **O teste do Documento de Visão:** dê-o a alguém que nunca ouviu falar do projeto.
> Se, em 5 minutos, essa pessoa conseguir explicar **para quem** é o produto e **que problema**
> ele resolve, o documento funciona. Se ela sair falando de tecnologia, ele falhou.

---

## 1. DECLARAÇÃO DE VISÃO (*elevator pitch*)

> **Para** adultos e idosos brasileiros com 50 anos ou mais, que usam WhatsApp, redes sociais e
> aplicativos de banco mas se sentem inseguros diante de mensagens suspeitas,
> **o Vigilante Digital** é um **jogo web gratuito**
> **que** ensina a reconhecer os 5 sinais mais comuns de golpe digital através da prática, e não
> de cartilha.
> **Diferente de** cartilhas, vídeos e avisos de banco — que são passivos, longos e frequentemente
> condescendentes —
> **o nosso produto** transforma o reconhecimento de golpes em uma ação repetida e divertida, e
> mostra ao jogador **onde exatamente ele é vulnerável**.

> 📚 **Este formato tem nome: *Elevator Pitch* de Geoffrey Moore** (do livro *Crossing the Chasm*).
> A estrutura `Para / que / o produto / que / diferente de / o nosso produto` força você a
> declarar **público, problema, categoria, diferencial e benefício** em um parágrafo.
> Se você não consegue preencher, você ainda não entendeu o produto que está construindo.

---

## 2. O PROBLEMA

### 2.1. Declaração do problema

| Elemento | Descrição |
|---|---|
| **O problema de** | não reconhecer golpes digitais no momento em que eles chegam |
| **afeta** | adultos e idosos com 50+ anos que usam smartphone e internet |
| **cujo impacto é** | perda financeira, exposição de dados, vergonha, e **retração digital** (a pessoa passa a evitar tecnologia) |
| **uma solução bem-sucedida** | treinaria o reconhecimento por repetição prática, sem humilhar, no mesmo ambiente em que o golpe acontece |

### 2.2. Por que as soluções atuais não funcionam

| Solução existente | Por que falha |
|---|---|
| Cartilhas de banco e do governo | Texto longo, passivo, lido uma vez e esquecido |
| Avisos "cuidado com golpes" | Genéricos demais para gerar reconhecimento concreto |
| Vídeos no YouTube | Passivos; não há prática nem feedback |
| Aviso de familiares | Frequentemente condescendente → gera resistência, não aprendizado |
| Aprender caindo no golpe | Caro, traumático e tardio |

> 🔥 **A lacuna:** todas as soluções existentes **informam**. Nenhuma **treina**.
> Informação não muda comportamento sob pressão — prática muda. Reconhecer um golpe é uma
> **habilidade motora de atenção**, não um conhecimento; e habilidade só se adquire repetindo.

### 2.3. O 4º impacto é o mais grave e o menos discutido

> **Retração digital.** Após ser vítima (ou quase), muitos adultos 50+ passam a evitar
> tecnologia por completo — deixam de usar banco digital, de conversar com netos, de acessar
> serviços públicos online. **O golpe cobra duas vezes: o dinheiro e a autonomia.**
>
> 🎯 Por isso o produto se chama **"Vigilante Digital"** e não "Não Caia em Golpes": o objetivo
> não é gerar medo, é **devolver confiança**. Medo produz retração; competência produz autonomia.
> O nome do produto **é** parte da intervenção.

---

## 3. PÚBLICO-ALVO E PERSONAS

*Personas detalhadas em `02-personas.md`.*

| Segmento | Descrição | Prioridade |
|---|---|---|
| **Primário** | Adultos 50–70 anos, usuários de smartphone, letramento digital baixo a médio | 🔴 Foco total |
| **Secundário** | Filhos e netos que querem ensinar os pais/avós sem parecer condescendentes | 🟡 Beneficiário indireto |
| **Terciário** | Educadores e agentes de centros de convivência | 🟢 Multiplicadores |

---

## 4. O QUE O PRODUTO FAZ (visão funcional)

```
   ┌─────────────────────────────────────────────────────────────┐
   │  1. O jogador escolhe ou cria seu APELIDO                    │
   │     (vários perfis por computador — casa ou centro de        │
   │      convivência)                                            │
   ├─────────────────────────────────────────────────────────────┤
   │  2. TUTORIAL na primeira vez: ensina o controle e os         │
   │     5 SINAIS DE ALERTA                                       │
   ├─────────────────────────────────────────────────────────────┤
   │  3. Escolhe uma das 3 FASES:                                 │
   │     📱 Mensagens · 🌐 Redes Sociais · 📧 E-mail e Banco       │
   ├─────────────────────────────────────────────────────────────┤
   │  4. JOGA: move o avatar (setas no PC, toque no celular),      │
   │     COLETA mensagens legítimas, DESVIA de golpes             │
   ├─────────────────────────────────────────────────────────────┤
   │  5. AO ERRAR: o jogo pausa com calma e mostra                │
   │     "Esta era falsa. O sinal era: urgência artificial."      │
   ├─────────────────────────────────────────────────────────────┤
   │  6. AO FIM: pontuação, ranking local, e o DIAGNÓSTICO:       │
   │     "Você reconhece bem links falsos.                        │
   │      Preste mais atenção em pedidos urgentes."               │
   └─────────────────────────────────────────────────────────────┘
```

### 4.1. Os 5 sinais de alerta — o núcleo educativo

| Sinal | Nome | Como aparece no jogo | Fase predominante |
|---|---|---|---|
| **S1** | Urgência artificial | "SUA CONTA SERÁ BLOQUEADA EM 2 HORAS!" | 1 — Mensagens |
| **S2** | Pedido de senha ou código | "Confirme seu código de 6 dígitos" | 3 — E-mail/Banco |
| **S3** | Vantagem boa demais | "Você ganhou R$ 5.000! Clique aqui" | 2 — Redes Sociais |
| **S4** | Link estranho ou encurtado | `bit.ly/banc0-oficial` | 2 e 3 |
| **S5** | Remetente que não confere | "Seu Banco" vindo de `@gmail.com` | 1 e 3 |

> 📚 **Por que exatamente 5, e não 15?**
> A memória de trabalho humana comporta **entre 4 e 7 itens** (Miller, 1956 — "o número mágico
> 7±2"). Ensinar 15 sinais garante que o jogador não lembre de nenhum **no momento em que precisa**.
> Ensinar 5 garante que ele lembre **sob pressão**, que é exatamente a condição em que o golpe chega.
>
> 🎯 **Decisão de produto:** menos conteúdo, mais retenção. Escopo enxuto aqui não é limitação
> de prazo — é **design pedagógico correto**. E, convenientemente, também protege o cronograma.

---

## 5. O QUE O PRODUTO **NÃO** FAZ

| Não faz | Por quê |
|---|---|
| Não bloqueia nem detecta golpes reais | Não é antivírus nem filtro; é **treinamento** |
| Não coleta dados pessoais | EX-11 — coerência ética e LGPD |
| Não envia nada pela internet | 100% local (`localStorage`) |
| Não imita marcas reais | RE-12 — risco jurídico e de confusão |
| Não substitui denúncia | Não é canal de atendimento |
| Não tem ranking global | EX-04 — exigiria backend |

---

## 6. PROPOSTA DE VALOR — por segmento

| Segmento | Valor entregue |
|---|---|
| **Jogador 50+** | Aprende a se defender **sem depender de ninguém**, no seu ritmo, sem constrangimento |
| **Família** | Uma forma de ajudar que **não é** "pai, você não entende nada disso" |
| **Educador** | Recurso gratuito, offline, sem cadastro, pronto para usar em oficina |
| **UNISUAM** | Ação extensionista real, com aderência documentada às ODS 4, 8, 9 e 11 |
| **Executor** | Portfólio completo de PM/PO/AS + horas de extensão (ON-4) |

---

## 7. MÉTRICAS DE SUCESSO DO PRODUTO

| # | Métrica | Meta | Como medir |
|---|---|---|---|
| MP-1 | Usuário 50+ conclui a 1ª rodada sem ajuda verbal | ≤ 3 min | Sessão de teste (M6) |
| MP-2 | Usuário consegue **nomear** ≥ 2 sinais após jogar | ≥ 2 de 5 | Pergunta oral pós-teste |
| MP-3 | Usuário quer jogar de novo espontaneamente | Sim | Observação no teste |
| MP-4 | Nenhuma barreira de acessibilidade impede o uso | 0 barreiras | Checklist WCAG |
| MP-5 | O jogador entende o cartão de feedback | ≥ 90% de compreensão | Pergunta durante o teste |

> 📚 **Repare que nenhuma métrica é "pontuação alta" ou "tempo de jogo".** Essas são métricas de
> **entretenimento**. As nossas são métricas de **aprendizado e acessibilidade**, porque o produto
> é educativo. **Métrica errada leva a produto errado** — se eu otimizasse "tempo de jogo", faria
> o jogo mais viciante, não mais didático.
>
> 🎯 A MP-2 é a mais importante do documento: **se o jogador não consegue nomear os sinais depois
> de jogar, o produto falhou** — por mais divertido, bonito e tecnicamente correto que seja.

---

## 8. RESTRIÇÕES DO PRODUTO

| ID | Restrição |
|---|---|
| RE-03 | HTML5 + CSS3 + JavaScript puro + Canvas 2D, sem engines |
| RE-05 | Aderência às ODS 4, 8, 9, 11 |
| RE-11 | Acessibilidade WCAG 2.1 nível AA |
| RE-12 | Nenhuma marca ou identidade visual real reproduzida |
| RE-06 | Custo zero — apenas assets de licença livre |

---

## 9. RASTREABILIDADE

| Elemento desta visão | Origem |
|---|---|
| Público 50+ | DEC-02 (Ata E01/B2) |
| Tema golpes digitais | DEC-02 (Ata E01/B1) |
| Gênero coletor top-down | DEC-03 (Ata E01/C1) |
| 3 fases temáticas | DEC-12 (Ata E02/F2) |
| Erro sem punição + cartão educativo | DEC-13 (Ata E02/F3) |
| Nome "Vigilante Digital" | DEC-11 (Ata E02/F1) · SM-002 |
| Múltiplos perfis | DEC-16 (Ata E03/T1) |
| Tela de diagnóstico | DEC-18 (Ata E03/T3) |
| Aviso de privacidade | DEC-20 (Ata E03/T4) |
| 5 sinais de alerta | Declaração de Escopo §1.3 |

---
*Documento de Visão · v1.0 · Vigilante Digital*
