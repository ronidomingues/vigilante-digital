# REGISTRO DE RISCOS
## *Risk Register*

| Campo | Valor |
|---|---|
| **Projeto** | GWM-2026.2 |
| **Versão** | 1.0 |
| **Data** | 08/09/2026 |
| **Autor** | 🎩 `[PM]` |
| **Riscos registrados** | 18 (16 ameaças + 2 oportunidades) |

---

## 📚 AULA — Como se lê um registro de riscos

Cada linha responde a **7 perguntas**. Se faltar uma, o risco **não está gerenciado**:

```
1. O QUE pode acontecer?        → Descrição
2. POR QUE pode acontecer?      → Causa
3. QUAL a chance?               → Probabilidade (1-5)
4. QUÃO ruim seria?             → Impacto (1-5)
5. QUÃO urgente é?              → Exposição = P × I
6. O QUE vamos fazer?           → Estratégia + Ação
7. QUEM cuida e QUANDO agimos?  → Dono + Gatilho
```

> 🔥 **A pergunta 7 é a que separa registro de risco de lista de preocupações.**
> "Risco: posso me atrasar" é preocupação. "Risco R-12, dono PM, gatilho: SPI < 0,90 em M4,
> ação: cortar escopo SHOULD" é **gestão**. A diferença é que a segunda **age sozinha**.

### Formato de descrição de risco (padrão profissional)

> **"SE** <causa/condição>, **ENTÃO** <evento incerto>, **RESULTANDO EM** <impacto no objetivo>."

Esse formato força você a separar **causa**, **evento** e **efeito** — que a linguagem cotidiana
mistura. E é essa separação que revela **onde atacar**: você não age sobre o evento, age sobre a causa.

---

## 1. REGISTRO COMPLETO — AMEAÇAS

### 🔴 EXPOSIÇÃO CRÍTICA

#### `R-01` — Scope creep (inchaço de escopo)
| Campo | Valor |
|---|---|
| **Descrição** | **SE** o escopo do jogo não for congelado formalmente, **ENTÃO** novas ideias serão incorporadas continuamente, **RESULTANDO EM** não conclusão do MVP até 05/12 |
| **Causa** | Entusiasmo criativo natural em projeto de jogo + executor é o próprio cliente (sem ninguém para dizer "não") + margem de cronograma de apenas 0,6% |
| **Categoria** | Escopo |
| **P** | 4 (Alta) |
| **I** | 5 (Muito Alto) |
| **Exposição** | **20 🔴** |
| **Estratégia** | **Mitigar** |
| **Ações** | 1) MoSCoW aplicado no backlog (DEC-09); 2) Marco M4 de congelamento em 24/10; 3) Toda ideia nova entra em `COULD` e é reavaliada só após MVP; 4) Solicitação de Mudança obrigatória para alterar `MUST` |
| **Gatilho** | Qualquer requisito novo proposto após 24/10 |
| **Plano de contingência** | Corte imediato e total de `SHOULD` + `COULD` |
| **Dono** | `[PM]` |
| **Exposição residual** | 8 🟡 |

#### `R-02` — Frequência abaixo de 75%
| Campo | Valor |
|---|---|
| **Descrição** | **SE** ocorrerem 3 ou mais ausências nos 11 encontros, **ENTÃO** o critério de frequência não será atendido, **RESULTANDO EM** reprovação e não integralização das horas |
| **Causa** | Imprevistos pessoais/profissionais aos sábados 8–11h; falha de internet; **erro de data na proposta (02/10)** |
| **Categoria** | Recursos/Conformidade |
| **P** | 3 (Média) |
| **I** | 5 (Muito Alto) |
| **Exposição** | **15 🟠→🔴** |
| **Estratégia** | **Mitigar** |
| **Ações** | 1) Bloquear todos os sábados na agenda até 05/12; 2) Confirmar PEN-06 (data da Aula 3); 3) Plano B de conexão (dados móveis); 4) Avisar o orientador com antecedência em caso de ausência |
| **Gatilho** | 2ª ausência registrada → alerta máximo |
| **Plano de contingência** | Solicitar formalmente ao orientador atividade compensatória |
| **Dono** | `[PM]` |
| **Exposição residual** | 5 🟡 |

#### `R-12` — Indisponibilidade de ~12h/semana
| Campo | Valor |
|---|---|
| **Descrição** | **SE** a disponibilidade real do executor ficar abaixo de 12h/semana, **ENTÃO** o cronograma (margem de 0,6%) será rompido, **RESULTANDO EM** entrega incompleta |
| **Causa** | Trabalho, outras disciplinas, vida pessoal; estimativa de capacidade otimista |
| **Categoria** | Recursos |
| **P** | 4 (Alta) |
| **I** | 4 (Alto) |
| **Exposição** | **16 🔴** |
| **Estratégia** | **Mitigar** + **Aceitar parcialmente** |
| **Ações** | 1) Reserva de contingência de 19h; 2) `SHOULD` tratado como corte provável; 3) Medição semanal de SPI; 4) Blocos de trabalho alocados por tipo de tarefa (Plano de Recursos §3) |
| **Gatilho** | SPI < 0,90 em qualquer marco |
| **Plano de contingência** | Corte de `SHOULD` (−8h) → se insuficiente, renegociar `MUST` não essenciais com o orientador |
| **Dono** | `[PM]` |
| **Exposição residual** | 8 🟡 |

### 🟠 EXPOSIÇÃO ALTA

#### `R-05` — Orientador rejeita o tema ou o escopo
| Campo | Valor |
|---|---|
| **Descrição** | **SE** o tema/escopo não for validado antes do desenvolvimento, **ENTÃO** o orientador pode rejeitá-lo tardiamente, **RESULTANDO EM** retrabalho total |
| **Causa** | Escopo definido pelo aluno sem validação prévia formal |
| **Categoria** | Partes Interessadas |
| **P** | 3 |
| **I** | 4 |
| **Exposição** | **12 🟠** |
| **Estratégia** | **Mitigar** |
| **Ações** | 1) Validar na Aula 1 (M2, 19/09), **antes** de qualquer código (PEN-02); 2) Apresentar a Matriz de Conformidade do TAP §4.3, que prova o atendimento aos 10 objetivos específicos |
| **Gatilho** | Qualquer sinal de discordância na Aula 1 |
| **Plano de contingência** | Trocar o tema mantendo o gênero (coletor top-down): a arquitetura é reaproveitável; só o banco de conteúdo muda (≈3h) |
| **Dono** | `[PM]` |
| **Exposição residual** | 4 🟢 |
| 💡 **Observação de projeto** | O plano de contingência é barato **porque** a arquitetura separa conteúdo de mecânica (pacote 1.4.3.1). **Boa arquitetura é gestão de risco.** |

#### `R-08` — Falta de evidências no encerramento
| Campo | Valor |
|---|---|
| **Descrição** | **SE** as evidências (fotos/vídeos) forem coletadas só no fim, **ENTÃO** não haverá registro do processo, **RESULTANDO EM** relatório final incompleto e não aceite |
| **Causa** | Exigência do §1.1 da proposta; tendência natural de deixar para depois |
| **Categoria** | Conformidade |
| **P** | 4 |
| **I** | 3 |
| **Exposição** | **12 🟠** |
| **Estratégia** | **Prevenir** |
| **Ações** | 1) Item "evidência coletada" no **DoD** de todo pacote de código; 2) Seção 8 obrigatória no relatório de status semanal; 3) Pacote 1.6.2 com dependência do tipo Início-Início (contínuo) |
| **Gatilho** | Qualquer semana sem evidência registrada |
| **Dono** | `[PM]` |
| **Exposição residual** | 3 🟢 |

#### `R-09` — Falha técnica na apresentação ao vivo (05/12)
| Campo | Valor |
|---|---|
| **Descrição** | **SE** houver falha de rede, navegador ou máquina durante a demo, **ENTÃO** a demonstração não ocorrerá, **RESULTANDO EM** risco de não aceite no único momento de avaliação |
| **Causa** | Dependência de ambiente ao vivo; ambiente diferente do de desenvolvimento |
| **Categoria** | Técnico |
| **P** | 3 |
| **I** | 4 |
| **Exposição** | **12 🟠** |
| **Estratégia** | **Mitigar** |
| **Ações** | 1) Vídeo de backup gravado (pacote 1.6.3); 2) Testar em máquina diferente; 3) Build que roda offline por duplo clique; 4) Ensaio completo em 28/11 |
| **Gatilho** | Falha em qualquer ensaio |
| **Plano de contingência** | Exibir o vídeo de backup e disponibilizar o link do jogo |
| **Dono** | `[PM]` |
| **Exposição residual** | 4 🟢 |

#### `R-13` — Cobertura de testes insuficiente
| Campo | Valor |
|---|---|
| **Descrição** | **SE** apenas 5% do esforço for alocado a testes, **ENTÃO** defeitos podem chegar à apresentação, **RESULTANDO EM** falha visível no aceite |
| **Causa** | Fraqueza estrutural da EAP, identificada e assumida em `05-EAP...md §4.3` |
| **Categoria** | Qualidade |
| **P** | 3 |
| **I** | 4 |
| **Exposição** | **12 🟠** |
| **Estratégia** | **Mitigar** |
| **Ações** | 1) Critério de aceitação em cada pacote de 1.4 funciona como teste unitário; 2) DoD exige teste em 2 navegadores e 2 larguras; 3) Teste com usuário real (M6) |
| **Gatilho** | Qualquer defeito bloqueante encontrado após M5 |
| **Dono** | `[QA]` |
| **Exposição residual** | 6 🟡 |

#### `R-14` — Falta involuntária por data incorreta na proposta
| Campo | Valor |
|---|---|
| **Descrição** | **SE** a Aula 3 ocorrer em 02/10 (sexta) e o aluno comparecer em 03/10 (sábado), **ENTÃO** será registrada falta, **RESULTANDO EM** consumo de 1 das 2 faltas permitidas |
| **Causa** | Inconsistência no documento do cliente (proposta diz "todos os sábados" mas lista 02/10, que é sexta) |
| **Categoria** | Conformidade |
| **P** | 3 |
| **I** | 4 |
| **Exposição** | **12 🟠** |
| **Estratégia** | **Prevenir** |
| **Ações** | 1) PEN-06 — confirmar a data na Aula 1 (19/09); 2) Reservar **ambas** as datas na agenda até a confirmação |
| **Gatilho** | Ausência de confirmação até 26/09 |
| **Dono** | `[PM]` |
| **Exposição residual** | 2 🟢 |

#### `R-15` — Ponto único de falha (recurso único)
| Campo | Valor |
|---|---|
| **Descrição** | **SE** o executor ficar indisponível (doença, emergência), **ENTÃO** não há substituto, **RESULTANDO EM** paralisação total do projeto |
| **Causa** | Projeto individual (DEC-01); todos os papéis acumulados (RE-10) |
| **Categoria** | Recursos |
| **P** | 2 |
| **I** | 5 |
| **Exposição** | **10 🟠** |
| **Estratégia** | **Mitigar** (não é possível prevenir) |
| **Ações** | 1) Documentação completa permite retomada por terceiro; 2) Commits pequenos e frequentes; 3) MVP `MUST` deliberadamente enxuto; 4) Reserva gerencial de 6h |
| **Gatilho** | Ausência > 5 dias consecutivos |
| **Plano de contingência** | Escalar ao orientador e negociar entrega reduzida |
| **Dono** | `[PM]` |
| **Exposição residual** | 6 🟡 |

### 🟡 EXPOSIÇÃO MÉDIA

#### `R-10` — Não conseguir usuário 50+ para teste
| Campo | Valor |
|---|---|
| **Descrição** | **SE** não houver pessoa 50+ disponível até 25/11, **ENTÃO** o teste de usabilidade não ocorre, **RESULTANDO EM** critério CA-18 e OBJ-5 não atendidos |
| **P** | 3 |
| **I** | 3 |
| **Exposição** | **9 🟡** |
| **Estratégia** | **Prevenir** |
| **Ações** | Recrutar familiar/vizinho/conhecido **já em outubro**, com data agendada; identificar 2 candidatos (redundância) |
| **Gatilho** | Sem candidato confirmado até 07/11 |
| **Dono** | `[PO]` |
| **Residual** | 3 🟢 |

#### `R-11` — Assets de licença livre insuficientes
| **Descrição** | **SE** não houver sprites/áudio de licença livre adequados, **ENTÃO** será necessário produzi-los, **RESULTANDO EM** +4h de esforço |
| **P** | 3 | **I** | 2 | **Exposição** | **6 🟡** · **Estratégia** | **Mitigar** |
| **Ações** | Usar fontes CC0 (Kenney.nl, OpenGameArt, Freesound); pixel art simples autoral como plano B (a ementa cita "Criação de imagens e Pixel Art" — produzir é aderente ao objetivo pedagógico) |
| **Dono** | `[Dev]` | **Residual** | 2 🟢 |

#### `R-16` — Áudio bloqueado por política do navegador
| **Descrição** | **SE** o navegador bloquear autoplay de áudio, **ENTÃO** os SFX não tocarão, **RESULTANDO EM** critério CA-11 não atendido |
| **P** | 4 | **I** | 2 | **Exposição** | **8 🟡** · **Estratégia** | **Mitigar** |
| **Ações** | Inicializar o contexto de áudio **após** a primeira interação do usuário (clique em "Jogar") — prática padrão da Web Audio API |
| **Dono** | `[Dev]` | **Residual** | 2 🟢 |

#### `R-17` — `localStorage` indisponível ou cheio
| **Descrição** | **SE** o navegador estiver em modo anônimo ou com armazenamento cheio, **ENTÃO** a persistência falha, **RESULTANDO EM** erro que pode quebrar o jogo |
| **P** | 2 | **I** | 3 | **Exposição** | **6 🟡** · **Estratégia** | **Mitigar** |
| **Ações** | Envolver todo acesso em `try/catch`; degradar graciosamente (jogo funciona sem ranking); critério explícito no pacote 1.4.4.1 |
| **Dono** | `[Dev]` | **Residual** | 2 🟢 |

### 🟢 EXPOSIÇÃO BAIXA

| ID | Risco | P | I | Exp. | Estratégia / Ação | Dono |
|---|---|---|---|---|---|---|
| `R-03` | Mudança do modelo (individual → grupo) | 1 | 4 | 4 🟢 | **Aceitar** e monitorar. PR-03 confirmada em E01 | `[PM]` |
| `R-04` | Necessidade de ferramenta paga | 1 | 3 | 3 🟢 | **Aceitar**. Todo o toolchain é gratuito | `[PM]` |
| `R-06` | Exigência tardia de backend | 2 | 4 | 8 🟡 | **Mitigar**: PR-06 confirmada em E01; a modelagem de dados completa (1.3.2) já deixa o caminho pronto se ocorrer | `[AS]` |
| `R-07` | Restrição de engine confirmada como obrigatória | 1 | 2 | 2 🟢 | **Aceitar**. PR-07 confirmada; já era a arquitetura escolhida | `[Dev]` |
| `R-18` | Problema de desempenho (FPS) no celular | 2 | 3 | 6 🟡 | **Mitigar**: limitar nº de mensagens simultâneas; medir FPS no DevTools (MQ-07) | `[Dev]` |

---

## 2. OPORTUNIDADES (riscos positivos)

#### `O-01` — Reaproveitamento do conteúdo das aulas
| Campo | Valor |
|---|---|
| **Descrição** | **SE** o conteúdo das aulas cobrir exatamente os tópicos necessários (Canvas, sprites, colisão, áudio), **ENTÃO** parte do desenvolvimento é feita durante a própria aula, **RESULTANDO EM** economia de horas |
| **P** | 4 (Alta) |
| **I** | 3 |
| **Exposição** | **12 🟠 positivo** |
| **Estratégia** | **Explorar** |
| **Ações** | 1) Alinhar o cronograma de desenvolvimento ao cronograma das aulas (já feito: 1.4.1.2 na S5, quando a ementa aborda Canvas); 2) Levar o código do projeto para a aula e aplicar o conteúdo diretamente nele, em vez de fazer o exercício genérico |
| **Ganho potencial** | −6 a −10 h |
| **Dono** | `[Dev]` |

#### `O-02` — Projeto vira portfólio e material de estudo
| Campo | Valor |
|---|---|
| **Descrição** | **SE** a documentação for mantida completa e pública, **ENTÃO** o repositório vira portfólio verificável de PM/PO/AS, **RESULTANDO EM** vantagem competitiva em processos seletivos (ON-4) |
| **P** | 5 |
| **I** | 4 |
| **Exposição** | **20 🔴 positivo** |
| **Estratégia** | **Explorar** e **Melhorar** |
| **Ações** | 1) README de navegação (feito); 2) Seção de aula em cada documento (feito); 3) Publicar o jogo em URL acessível (GitHub Pages, custo zero); 4) Manter histórico de commits legível |
| **Ganho** | Objetivo ON-4 e OBJ-6 atendidos |
| **Dono** | `[PM]` |

---

## 3. MAPA DE CALOR DOS RISCOS

```
              IMPACTO →
           1(MB)   2(B)    3(M)    4(A)    5(MA)
      ┌───────┬───────┬───────┬───────┬───────┐
 5(MA)│       │       │       │       │ O-02🔴│
      ├───────┼───────┼───────┼───────┼───────┤
 4(A) │       │ R-16  │       │ R-12🔴│ R-01🔴│
 P    │       │       │       │ R-08  │       │
 R    ├───────┼───────┼───────┼───────┼───────┤
 O 3(M)│      │ R-11  │ R-10  │ R-05  │ R-02🔴│
 B    │       │       │ R-18  │ R-09  │       │
      │       │       │       │ R-13  │       │
      │       │       │       │ R-14  │       │
      ├───────┼───────┼───────┼───────┼───────┤
 2(B) │       │       │ R-17  │ R-06  │ R-15  │
      ├───────┼───────┼───────┼───────┼───────┤
 1(MB)│       │ R-07  │ R-04  │ R-03  │       │
      └───────┴───────┴───────┴───────┴───────┘
```

---

## 4. RESUMO EXECUTIVO

| Categoria | Qtd | Exposição total |
|---|---|---|
| 🔴 Crítica (16–25) | 3 | R-01, R-02*, R-12 |
| 🟠 Alta (10–15) | 6 | R-05, R-08, R-09, R-13, R-14, R-15 |
| 🟡 Média (5–9) | 6 | R-06, R-10, R-11, R-16, R-17, R-18 |
| 🟢 Baixa (1–4) | 3 | R-03, R-04, R-07 |
| ⭐ Oportunidades | 2 | O-01, O-02 |
| **Total** | **20** | |

\* R-02 tem exposição 15 (Alta) mas é **tratado como Crítico** por decisão do PM: o impacto é
reprovação automática, e a tolerância declarada para frequência é **zero** (Plano de Riscos §3).

> 📚 **Lição:** a matriz é ferramenta, não oráculo. Quando a tolerância declarada para um objetivo
> é zero, o risco correspondente **sobe de categoria por decisão gerencial**, independentemente
> do que o cálculo diz. Julgamento informado > planilha.

### 4.1. Reserva de contingência × exposição

| Item | Horas |
|---|---|
| Reserva de contingência disponível | 19 h |
| Impacto estimado se os 3 riscos 🔴 ocorrerem simultaneamente | > 50 h |
| **Conclusão** | A reserva **não cobre** o cenário pessimista. A proteção real é o **corte de escopo**, não a reserva. |

> 🔥 **Esta é a constatação mais honesta do registro.** Um PM iníciante escreveria "temos 19h de
> reserva, estamos protegidos". A verdade é que a reserva cobre um risco médio, não a materialização
> conjunta dos críticos. **A verdadeira proteção deste projeto é a flexibilidade do escopo** — e é
> por isso que MoSCoW e o congelamento em M4 são as decisões mais importantes de todo o plano.

---

## 5. HISTÓRICO DE REVISÕES

| Versão | Data | Alteração |
|---|---|---|
| 1.0 | 08/09/2026 | Emissão inicial — 18 ameaças + 2 oportunidades |

*Próxima reavaliação obrigatória: 19/09/2026 (M2)*
