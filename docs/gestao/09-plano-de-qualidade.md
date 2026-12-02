# PLANO DE GERENCIAMENTO DA QUALIDADE

| Campo | Valor |
|---|---|
| **Projeto** | GWM-2026.2 |
| **Versão** | 1.0 |
| **Data** | 08/09/2026 |
| **Autor** | 🎩 `[PM/PO]` |
| **Área PMBOK** | 5 — Qualidade (8.1 a 8.3) |

---

## 📚 AULA — Qualidade não é "ficar bom". É "atender ao que foi especificado".

### A definição que muda tudo

> **Qualidade = conformidade com requisitos + adequação ao uso.**

Não é "caprichado". Não é "bonito". Não é "o melhor que dava para fazer".
É: **fizemos o que estava escrito, e serve para o que o usuário precisa?**

### Grau × Qualidade (confusão clássica)

| | Definição | Exemplo |
|---|---|---|
| **Grau** | Nível de características/funcionalidades | Um carro popular tem grau baixo; uma Ferrari, alto |
| **Qualidade** | Ausência de defeitos | Um carro popular **sem defeito** tem qualidade alta |

> 🎯 **Grau baixo é aceitável. Qualidade baixa nunca é.**
> Este projeto é deliberadamente de **grau baixo** (é um protótipo, não um jogo comercial) e
> precisa ser de **qualidade alta** (o que existe, funciona e atende ao especificado).
> Confundir os dois é o que faz gente entregar um protótipo com escopo de produto final — e não
> entregar nada.

### As 3 atividades da área de Qualidade

| Processo | Pergunta | Quando |
|---|---|---|
| **Planejar a Qualidade** | Que padrão vamos seguir? | Agora (este documento) |
| **Gerenciar a Qualidade** (garantia) | O **processo** está sendo seguido? | Durante — auditoria de processo |
| **Controlar a Qualidade** | O **produto** está conforme? | Durante — inspeção e teste |

> 📚 **Garantia × Controle:** garantia olha o **processo** ("você está seguindo o método?");
> controle olha o **produto** ("a peça está dentro da medida?"). Processo bom com produto ruim
> indica método errado; processo ruim com produto bom indica sorte — e sorte não escala.

---

## 1. POLÍTICA DE QUALIDADE DO PROJETO

1. **Nada é "pronto" sem critério de aceitação escrito ANTES da construção.**
2. **Nenhum adjetivo é critério.** Todo critério tem número, ferramenta e método de verificação.
3. **Acessibilidade é requisito MUST, não melhoria.** Um jogo inacessível ao público 50+
   não é "menos bom" — ele **falha no propósito** (RE-05, DEC-08).
4. **Toda entrega passa por revisão externa antes do aceite** (mitigação do viés de auto-aceite).
5. **Defeito encontrado é registrado**, mesmo que corrigido na hora — sem registro não há
   aprendizado nem métrica.

---

## 2. DEFINITION OF READY (DoR) — quando um item pode entrar na Sprint

> 📚 **Por que o DoR existe:** começar a construir um item mal definido é a forma mais cara de
> descobrir que ele estava mal definido. O DoR é um **portão de entrada**.

Um item do backlog só entra em execução se **todos** os itens abaixo forem verdadeiros:

- [ ] Tem história de usuário no formato "Como… quero… para…"
- [ ] Tem ≥ 2 critérios de aceitação em Gherkin (Dado/Quando/Então)
- [ ] Está rastreado a ≥ 1 requisito (RF ou RNF)
- [ ] Tem prioridade MoSCoW definida
- [ ] Tem estimativa em Story Points
- [ ] Suas dependências estão concluídas ou identificadas
- [ ] Não contém ambiguidade que exija nova entrevista

## 3. DEFINITION OF DONE (DoD) — quando um item está realmente pronto

> 📚 **O DoD é o antídoto contra o "quase pronto".** Sem DoD, todo item fica 90% pronto por
> semanas — e a soma de muitos "90%" é **zero entregue**. O DoD transforma progresso percebido
> em progresso real.

Um item só é "Pronto" quando **todos** os itens abaixo forem verdadeiros:

**Para itens de CÓDIGO:**
- [ ] Implementado e funcionando no navegador
- [ ] Todos os critérios de aceitação verificados manualmente
- [ ] Sem erro no console do DevTools
- [ ] Testado em ≥ 2 navegadores (Chrome + Firefox)
- [ ] Testado em desktop **e** em largura ≤ 480px
- [ ] Conformidade WCAG verificada (quando aplicável)
- [ ] Código comentado nas partes não óbvias
- [ ] Commitado no Git com mensagem descritiva
- [ ] Evidência (print ou vídeo) coletada

**Para itens de DOCUMENTAÇÃO:**
- [ ] Contém seção de aula/justificativa (objetivo ON-4)
- [ ] Toda afirmação rastreável a uma origem
- [ ] Revisado após 24h ("revisão a frio")
- [ ] Versionado com histórico de revisões
- [ ] Commitado no Git

---

## 4. MÉTRICAS DE QUALIDADE

| ID | Métrica | Fórmula | Meta | Frequência |
|---|---|---|---|---|
| MQ-01 | Cobertura de critérios de aceitação | casos de teste ÷ critérios | 100% | M5 |
| MQ-02 | Taxa de aprovação em teste | casos aprovados ÷ executados | ≥ 95% | M5, M7 |
| MQ-03 | Defeitos bloqueantes em aberto | contagem | **0** | M7, M8 |
| MQ-04 | Conformidade WCAG 2.1 AA | itens conformes ÷ aplicáveis | 100% | M6 |
| MQ-05 | Contraste mínimo medido | menor razão encontrada | ≥ 4.5:1 | M6 |
| MQ-06 | Tempo de carga | DevTools, throttling 5 Mbps | ≤ 3 s | M5 |
| MQ-07 | FPS mínimo em 5 min de jogo | DevTools Performance | ≥ 30 FPS | M5 |
| MQ-08 | Tempo do usuário 50+ até concluir 1ª rodada | cronômetro | ≤ 3 min | M6 |
| MQ-09 | Requisitos órfãos (sem origem) | contagem na matriz | **0** | contínuo |
| MQ-10 | Rastreabilidade requisito → teste | % rastreado | 100% | M5 |

---

## 5. CHECKLIST WCAG 2.1 NÍVEL AA (aplicável ao projeto)

> 📚 **WCAG** = *Web Content Accessibility Guidelines*, do W3C. Níveis A (mínimo), AA (padrão
> legal na maioria dos países, incl. Brasil — Lei 13.146/2015) e AAA (excelência).
> Adotamos **AA**, o mesmo nível exigido de sites do governo brasileiro.

| Critério WCAG | Descrição | Como verificar | Status |
|---|---|---|---|
| 1.1.1 Conteúdo não textual | Todo ícone/imagem tem alternativa textual | Inspeção do HTML | ☐ |
| 1.4.1 Uso de cor | Cor **não é o único** meio de transmitir informação | Simular daltonismo no DevTools | ☐ |
| 1.4.3 Contraste (mínimo) | Texto ≥ 4.5:1; texto grande ≥ 3:1 | WebAIM Contrast Checker | ☐ |
| 1.4.4 Redimensionar texto | Texto legível com zoom de 200% | Ctrl+ no navegador | ☐ |
| 1.4.11 Contraste não textual | Componentes de UI ≥ 3:1 | Medição | ☐ |
| 2.1.1 Teclado | Toda funcionalidade acessível por teclado | Navegar sem mouse | ☐ |
| 2.2.1 Tempo ajustável | Limites de tempo ajustáveis ou extensíveis | Verificar opção de ritmo lento | ☐ |
| 2.3.1 Três flashes | Nada pisca > 3× por segundo | Inspeção visual | ☐ |
| 2.4.7 Foco visível | Elemento focado é claramente visível | Navegar com Tab | ☐ |
| 2.5.5 Tamanho do alvo | Alvos táteis ≥ 44×44 px (adotamos 48×48) | DevTools | ☐ |
| 3.1.1 Idioma da página | `<html lang="pt-BR">` | Inspeção | ☐ |
| 3.2.1 Em foco | Foco não dispara mudança inesperada de contexto | Teste manual | ☐ |
| 3.3.2 Rótulos e instruções | Formulário tem rótulo claro | Inspeção do formulário de apelido | ☐ |

---

## 6. ESTRATÉGIA DE REVISÃO — MITIGAÇÃO DO VIÉS DE AUTO-ACEITE

> 🔥 **O problema estrutural deste projeto** (identificado no Registro de Partes Interessadas §3):
> a mesma pessoa especifica, constrói, testa e aceita. Isso é o oposto de controle de qualidade.

| Camada | Mecanismo | Por que funciona |
|---|---|---|
| 1 | **Critério escrito antes de construir** | Você julga contra o papel, não contra a memória do esforço |
| 2 | **Revisão a frio (≥24h)** | Distância temporal simula um segundo par de olhos |
| 3 | **Teste com usuário real 50+ (M6)** | Único mecanismo verdadeiramente externo. **Inegociável.** |
| 4 | **Aceite formal por orientador (M8)** | Autoridade externa. TAP §10 proíbe o auto-aceite. |
| 5 | **Teste em máquina diferente** | Elimina o "na minha máquina funciona" |

> 📚 **Lição de carreira:** quando você for PO numa empresa e o time disser "já testamos", a
> pergunta certa é *"testou contra o critério escrito, ou contra a sua expectativa?"*.
> São coisas muito diferentes, e só a primeira é verificável por outra pessoa.

---

## 7. CUSTO DA QUALIDADE

| Categoria | Exemplo neste projeto | h |
|---|---|---|
| **Prevenção** (evitar o defeito) | Critérios de aceitação, DoD/DoR, guia de estilo, planejamento | ~20 h |
| **Avaliação** (encontrar o defeito) | Plano e execução de testes, checklist WCAG | 8 h |
| **Falha interna** (corrigir antes de entregar) | Correções pós-teste com usuário | 2 h (previsto) |
| **Falha externa** (o cliente encontra) | Reprovação na apresentação | **catastrófico** |

> 🔥 **Regra 1-10-100:** custa **R$1** prevenir, **R$10** corrigir durante o desenvolvimento,
> **R$100** corrigir depois de entregue. Por isso 20h de prevenção parecem "excesso de
> documentação" e são, na verdade, o investimento mais barato do projeto.

---

## 8. APROVAÇÃO

| Papel | Assinatura | Data |
|---|---|---|
| Gerente do Projeto / PO | ☐ Elaborado e aprovado | ___/___/2026 |
