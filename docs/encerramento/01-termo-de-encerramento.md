# TERMO DE ENCERRAMENTO DO PROJETO
## *Project Closure Document*

| Campo | Valor |
|---|---|
| **Projeto** | GWM-2026.2 — Vigilante Digital |
| **Versão** | 1.0 (modelo a preencher em 05/12/2026) |
| **Autor** | 🎩 `[PM]` |
| **Área PMBOK** | 1 — Integração · Processo 4.7 *Encerrar o Projeto ou Fase* |
| **Pacote EAP** | 1.1.4.1 |
| **Marco** | M8 / M9 |

---

## 📚 AULA — Por que projeto precisa ser ENCERRADO formalmente

### O problema do "projeto zumbi"

Sem encerramento formal, o projeto **nunca acaba**:
- Sempre aparece "mais um ajustezinho"
- Ninguém sabe se foi entregue ou não
- Os recursos continuam alocados
- As lições nunca são capturadas
- Não há o marco que diz **"aqui terminou, e terminou assim"**

> 🔥 **Projeto sem encerramento formal não é projeto — é rotina.**
> A definição de projeto (PMBOK) inclui a palavra **"temporário"**: ele tem início **e fim**
> definidos. Se não tem fim declarado, você não estava gerenciando um projeto.

### O que o Encerramento faz (5 coisas)

| # | Atividade | Por quê |
|---|---|---|
| 1 | **Verificar** que todas as entregas foram aceitas | Confirma que o escopo foi cumprido |
| 2 | **Obter aceite formal** | Assinatura de quem tem autoridade |
| 3 | **Liberar recursos** | Encerra a alocação de pessoas e ativos |
| 4 | **Capturar lições aprendidas** | Transforma experiência em conhecimento reutilizável |
| 5 | **Arquivar a documentação** | Registro histórico |

> ⚠️ **Encerrar também vale para projeto CANCELADO.** Um projeto interrompido precisa de
> encerramento formal tanto quanto um bem-sucedido — talvez mais, porque as lições de um
> fracasso são as mais valiosas e as mais facilmente perdidas.

---

## 1. IDENTIFICAÇÃO

| Campo | Valor |
|---|---|
| Projeto | Desenvolvimento do jogo web educativo **Vigilante Digital** |
| Código | GWM-2026.2 |
| Gerente do Projeto | Ronivaldo Domingues de Andrade |
| Patrocinador | Ronivaldo Domingues de Andrade |
| Data de início (M0) | 08/09/2026 |
| Data de encerramento (M8) | 05/12/2026 |
| Duração | 13 semanas |

---

## 2. VERIFICAÇÃO DOS OBJETIVOS DO PROJETO (TAP §2.2)

> 📚 **Regra de encerramento:** cada objetivo é verificado contra a **evidência**, não contra
> a memória ou a impressão. *"Acho que atingimos"* não é verificação.

| ID | Objetivo | Meta | Resultado | Evidência | ✅ |
|---|---|---|---|---|---|
| OBJ-1 | Frequência nas aulas | ≥ 75% | ___ % | Registro institucional | ☐ |
| OBJ-2 | Protótipo funcional entregue | 100% dos `MUST` | ___ % | Checklist de aceitação + demo | ☐ |
| OBJ-3 | Relatório Final entregue | 1, aprovado | ___ | Plataforma UNISUAM | ☐ |
| OBJ-4 | Acessibilidade WCAG 2.1 AA | 100% dos itens `MUST` | ___ % | Checklist WCAG (CT-33 a CT-38) | ☐ |
| OBJ-5 | Teste com usuário real 50+ | ≥ 1 sessão | ___ | Registro do CT-47 | ☐ |
| OBJ-6 | Portfólio de gestão e análise | ≥ 30 documentos | ___ | `find docs -name "*.md" \| wc -l` | ☐ |
| OBJ-7 | Entrega no prazo | ≤ 05/12/2026 | ___ | Ata de aceite | ☐ |
| **OBJ-8** | **Comprovação do efeito educativo** (ON-1) | ≥ 2 dos 5 sinais nomeados | ___ | Registro da sessão M6 (CT-47) | ☐ |

### 2.1. Critério de sucesso

| Resultado | Classificação |
|---|---|
| 7 de 7 objetivos atingidos | ✅ **CONCLUÍDO COM SUCESSO** |
| 6 de 7 | ⚠️ **CONCLUÍDO COM RESSALVA** — exige registro em Lições Aprendidas |
| ≤ 5 de 7 | 🔴 **CONCLUÍDO COM DESVIO** — exige análise de causa-raiz |

---

## 3. VERIFICAÇÃO DAS ENTREGAS (Declaração de Escopo §2)

| ID | Entrega | Aceita? | Aceito por | Data |
|---|---|---|---|---|
| E1 | Protótipo funcional do jogo | ☐ | | |
| E2 | Relatório Final com evidências | ☐ | | |
| E3 | Artefatos de Gerenciamento de Projeto (PMI) | ☐ | | |
| E4 | Artefatos de Análise de Sistemas (UML + dados + regras) | ☐ | | |
| E5 | Repositório Git versionado | ☐ | | |
| E6 | Apresentação/demonstração ao vivo | ☐ | | |

---

## 4. VERIFICAÇÃO DOS CRITÉRIOS DE ACEITAÇÃO

| CA | Descrição resumida | Prior. | Atendido? |
|---|---|---|---|
| CA-01 | Executa em Chrome, Firefox e Edge sem erro no console | MUST | ☐ |
| CA-02 | Avatar se move com setas e WASD | MUST | ☐ |
| CA-03 | Avatar se move por D-pad tátil em ≤480px | MUST | ☐ |
| CA-04 | Colisão detectada em 20/20 tentativas | MUST | ☐ |
| CA-05 | Legítima soma pontos; golpe subtrai vida | MUST | ☐ |
| CA-06 | Colisão com golpe exibe o sinal de alerta | MUST | ☐ |
| CA-07 | ≥ 21 mensagens no banco de conteúdo | MUST | ☐ |
| CA-08 | Rodada tem tempo limite, com vitória ou derrota | MUST | ☐ |
| CA-09 | Tutorial exibido na primeira execução | MUST | ☐ |
| CA-10 | Ranking persiste após fechar o navegador | MUST | ☐ |
| CA-11 | Efeitos sonoros distintos para acerto e erro | MUST | ☐ |
| CA-12 | Avatar animado por spritesheet | MUST | ☐ |
| CA-13 | Contraste ≥ 4.5:1 em todo texto | MUST | ☐ |
| CA-14 | Fonte ≥18px; textos-chave ≥24px | MUST | ☐ |
| CA-15 | Alvos táteis ≥48×48px | MUST | ☐ |
| CA-16 | Golpe × legítima distinguível sem cor | MUST | ☐ |
| CA-17 | Carga ≤3s a 5 Mbps | MUST | ☐ |
| CA-18 | Usuário 50+ conclui a 1ª rodada em ≤3 min | MUST | ☐ |
| CA-21 | Múltiplos perfis no mesmo navegador | MUST | ☐ |
| CA-22 | Histórico persistido, limitado a 50 partidas | MUST | ☐ |
| CA-23 | Tela de diagnóstico por sinal | SHOULD | ☐ |
| CA-24 | Botão "Apagar meus dados" + aviso de privacidade | MUST | ☐ |

**Resultado:** ___ de 21 `MUST` atendidos · ___ de 1 `SHOULD` atendido

---

## 5. DESEMPENHO FINAL DO PROJETO

### 5.1. Prazo

| Marco | Data planejada | Data real | Desvio |
|---|---|---|---|
| M1 Planejamento | 18/09/2026 | | |
| M2 Início | 19/09/2026 | | |
| M4 Congelamento | 24/10/2026 | | |
| M3 Vertical slice | 07/11/2026 | | |
| M5 MVP | 21/11/2026 | | |
| M6 Teste com usuário | 25/11/2026 | | |
| M7 Code freeze | 28/11/2026 | | |
| **M8 Aceite** | **05/12/2026** | | |

### 5.2. Esforço

| Item | Planejado | Real | Desvio |
|---|---|---|---|
| Linha de base | 161 h | ___ h | ___ h |
| Reserva de contingência consumida | 0 de 19 h | ___ h | |
| Reserva gerencial consumida | 0 de 6 h | ___ h | |
| **Total** | 161 h | ___ h | ___ % |

### 5.3. Escopo

| Item | Planejado | Entregue |
|---|---|---|
| Requisitos `MUST` | 79 | ___ |
| Requisitos `SHOULD` | 13 | ___ |
| Histórias `MUST` | 23 | ___ |
| Fases do jogo | 1 `MUST` + 2 `SHOULD` | ___ |
| Documentos | ≥ 30 | ___ |

### 5.4. Qualidade

| Métrica | Meta | Real |
|---|---|---|
| MQ-02 Taxa de aprovação em teste | ≥ 95% | ___ % |
| MQ-03 Defeitos bloqueantes em aberto | 0 | ___ |
| MQ-04 Conformidade WCAG AA | 100% | ___ % |
| MQ-08 Tempo do usuário 50+ | ≤ 3 min | ___ min |
| **MP-2 Sinais que o usuário conseguiu nomear** | **≥ 2 de 5** | ___ |

> 🎯 **MP-2 é a métrica que mede se o projeto CUMPRIU SEU PROPÓSITO.**
> Todas as outras medem se o software funciona. Esta mede se **uma pessoa aprendeu**.
> Se todas as outras forem verdes e esta for vermelha, o projeto entregou um produto correto
> e **inútil**.

---

## 6. RISCOS MATERIALIZADOS

| ID | Risco | Ocorreu? | Impacto real | Resposta funcionou? |
|---|---|---|---|---|
| R-01 | Scope creep | ☐ | | |
| R-02 | Frequência < 75% | ☐ | | |
| R-05 | Rejeição do tema | ☐ | | |
| R-08 | Falta de evidências | ☐ | | |
| R-09 | Falha na demo | ☐ | | |
| R-12 | Indisponibilidade de horas | ☐ | | |
| R-14 | Falta por data incorreta | ☐ | | |
| O-01 | Reaproveitamento das aulas (oportunidade) | ☐ | | |

---

## 7. SOLICITAÇÕES DE MUDANÇA

| SM | Descrição | Decisão | Impacto real |
|---|---|---|---|
| SM-000 | Criação do pacote 1.1.5 (33h) | ✅ Aprovada | +33h na linha de base |
| SM-001 | Revisão dos marcos M3, M5, M6 | ✅ Aprovada | Nenhum em M8 |
| SM-002 | Nome do produto → "Vigilante Digital" | ✅ Aprovada | 0h |
| SM-003 | Capacidades de dados com compensação | ✅ Aprovada | 0h líquido |
| *(demais)* | | | |

---

## 8. PENDÊNCIAS REMANESCENTES

| ID | Pendência | Status | Destino |
|---|---|---|---|
| PEN-xx | | ☐ Resolvida ☐ Transferida ☐ Cancelada | |

> 📚 **Toda pendência precisa de destino no encerramento.**
> Ela é resolvida, transferida para outro projeto, ou formalmente cancelada.
> **Pendência sem destino no encerramento é pendência que vira surpresa em janeiro.**

---

## 9. LIBERAÇÃO DE RECURSOS

| Recurso | Situação |
|---|---|
| Executor (Ronivaldo) | ☐ Liberado |
| Repositório Git | ☐ Arquivado e público |
| Jogo publicado | ☐ URL: ______________ |
| Documentação | ☐ Arquivada em `docs/` |

---

## 10. DECLARAÇÃO DE ENCERRAMENTO

> Declaro que o projeto **GWM-2026.2 — Vigilante Digital** teve suas entregas verificadas e
> aceitas conforme os critérios estabelecidos na Declaração de Escopo e no Termo de Abertura,
> e está formalmente **ENCERRADO** em ___/___/2026.

**Classificação final:**
☐ Concluído com sucesso (7/7 objetivos)
☐ Concluído com ressalva (6/7)
☐ Concluído com desvio (≤5/7)
☐ Cancelado

| Papel | Nome | Assinatura | Data |
|---|---|---|---|
| Gerente do Projeto | Ronivaldo D. de Andrade | | ___/___/2026 |
| Patrocinador | Ronivaldo D. de Andrade | | ___/___/2026 |
| **Orientador (aceite formal — obrigatório)** | *(PEN-01)* | | ___/___/2026 |

> 🔒 **A terceira assinatura é obrigatória e não pode ser dispensada.**
> O TAP §10 estabelece que o PM/PO deste projeto **não pode aceitar a própria entrega**.
> Sem a assinatura do orientador, o projeto **não está encerrado** — está apenas parado.
>
> 📚 Esta linha é a última manifestação da mitigação do viés de auto-aceite, identificado no
> **Registro de Partes Interessadas §3**, no segundo dia do projeto. **Um risco identificado na
> iniciação sendo controlado até a última assinatura** — é assim que gestão de risco funciona
> quando é levada a sério.

---
*Termo de Encerramento · v1.0 (modelo) · Pacote EAP 1.1.4.1*
