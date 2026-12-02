# LIÇÕES APRENDIDAS

| Campo | Valor |
|---|---|
| **Projeto** | GWM-2026.2 — Vigilante Digital |
| **Versão** | 1.0 |
| **Autor** | 🎩 `[PM/PO/AS]` |
| **Pacote EAP** | 1.1.4.2 |
| **Marco** | M9 |

---

## 📚 AULA — Lições Aprendidas: o documento que ninguém lê (e por que o seu vai ser diferente)

### O problema

A maioria das Lições Aprendidas corporativas é inútil. Elas dizem coisas como:

> ❌ *"Aprendemos que comunicação é importante."*
> ❌ *"O prazo estava apertado."*
> ❌ *"A equipe se dedicou muito."*

Isso não é lição — é **desabafo formatado**. Ninguém consegue **fazer** nada com essas frases.

### O formato que funciona

Uma lição aprendida útil tem **4 partes obrigatórias**:

| Parte | Pergunta | Exemplo |
|---|---|---|
| **1. Situação** | O que aconteceu, concretamente? | "A EAP somava 128h e o Business Case também, mas 33h de aula não tinham pacote" |
| **2. Causa-raiz** | Por que aconteceu? | "Conferi se os totais batiam, em vez de conferir se toda hora tinha um pacote" |
| **3. Impacto** | O que custou (ou teria custado)? | "Sobrecarga invisível de 26% no cronograma" |
| **4. Recomendação** | O que fazer **da próxima vez**? | "Ao fechar a EAP, listar todas as horas do Business Case e apontar o pacote de cada uma" |

> 🔥 **O teste da lição aprendida:** *"outra pessoa, em outro projeto, consegue AGIR com base
> nisto?"* Se a resposta for não, você escreveu um desabafo.

### Quando registrar

⚠️ **Não espere o fim do projeto.** Lição registrada em dezembro sobre algo que aconteceu em
setembro perde 80% do detalhe. Por isso o modelo de relatório de status semanal tem a
**seção 10 — Aprendizado da semana**: é o mecanismo de captura contínua.

---

## 1. LIÇÕES DA FASE DE PLANEJAMENTO *(registradas em 08/09/2026)*

> Estas lições já podem ser registradas porque a fase de planejamento **já ocorreu**.
> As demais serão preenchidas ao longo da execução.

---

### `LA-01` — Números que batem geram confiança, e confiança impede verificação 🔴

| | |
|---|---|
| **Categoria** | Processo — Gerenciamento do Escopo |
| **Situação** | A EAP v1.0 somava exatamente 128h, valor idêntico ao do TAP. A coincidência criou a impressão de consistência. Só ao sequenciar o cronograma percebi que as **33h de aula ao vivo**, previstas no Business Case, **não tinham pacote na EAP** — violando a Regra dos 100%. |
| **Causa-raiz** | Fiz a conferência errada. Perguntei *"as somas batem?"* (sim, 128 = 128) em vez de *"toda hora que vou gastar tem um pacote?"* (não). |
| **Impacto** | Se não detectado, o cronograma teria alocado 128h de trabalho autônomo **por cima** de 33h de aula não previstas — sobrecarga invisível de 26%, que apareceria como "atraso inexplicável" em novembro. |
| **✅ Recomendação** | **Ao fechar qualquer EAP, faça a conferência inversa:** liste todas as horas/custos do Business Case e aponte, item por item, o pacote da EAP que os contém. Item sem pacote = violação da Regra dos 100%. **Conferir totais não é a mesma coisa que conferir cobertura.** |
| **Rastreio** | SM-000 · `07-cronograma.md §1` |

---

### `LA-02` — Verificação sistemática encontra o que leitura atenta não encontra 🟠

| | |
|---|---|
| **Categoria** | Processo — Análise de requisitos |
| **Situação** | A proposta institucional afirma *"todos os sábados, das 8h às 11h"* e lista "Aula 3 — 02/10". Ao rodar cada data contra o calendário de 2026, descobri que **02/10/2026 é uma sexta-feira**. |
| **Causa-raiz** | O erro é invisível à leitura, porque a mente aceita a afirmação genérica ("todos os sábados") e não verifica cada instância. **Ler é confiar; verificar é conferir.** |
| **Impacto** | Comparecer no sábado errado consumiria 1 das apenas 2 faltas permitidas (limite de 75% de frequência) — colocando em risco o objetivo OBJ-1, cujo descumprimento **reprova o projeto inteiro**. |
| **✅ Recomendação** | **Toda data, valor e cálculo que vier do cliente deve ser verificado mecanicamente**, não lido. Custou 30 segundos rodar 12 datas por um comando. **Verificação mecânica é barata; confiança é cara.** |
| **Rastreio** | R-14 · PEN-06 · `07-cronograma.md §2` |

---

### `LA-03` — O cliente frequentemente sabe do público o que o analista não sabe 🟢

| | |
|---|---|
| **Categoria** | Pessoas — Relação analista × cliente |
| **Situação** | Recomendei o nome *"NÃO CAI NESSA!"* por memorabilidade. O cliente escolheu **"Vigilante Digital"**. Ao analisar, percebi que a escolha dele era **superior**: *"não cai nessa"* posiciona o jogador como alguém que **pode ser enganado** — reforçando um estigma que o público 50+ já sofre. *"Vigilante Digital"* posiciona a mesma pessoa como **quem protege**. |
| **Causa-raiz** | Minha análise foi **técnica** (memorabilidade, tamanho, ajuste em botão). A dele foi **empática** (como a pessoa se sente ao ver o nome). Eu otimizei a métrica errada. |
| **Impacto** | Positivo. Em produto educativo para público estigmatizado, **o enquadramento é parte da intervenção**. |
| **✅ Recomendação** | **Registre por escrito quando o cliente decidir diferente e estiver certo.** Isso constrói confiança e é o oposto de "eu avisei". E, mais importante: ao apresentar opções, inclua o critério *"como o público se SENTE com isto?"*, não apenas critérios mensuráveis. |
| **Rastreio** | DEC-11 · `E02-ata §2.1` |

---

### `LA-04` — Escolha do cliente pode resolver o risco que o analista levantou 🟢

| | |
|---|---|
| **Categoria** | Processo — Elicitação |
| **Situação** | Registrei, **antes da resposta**, que o tema "letramento digital" tenderia a virar quiz e não exercitaria colisão (Objetivo Específico 9). O cliente escolheu esse tema **e** o gênero coletor top-down. A combinação transformou "classificar informação" em **colisão física** — anulando o risco. |
| **Causa-raiz** | Analisei tema e gênero como variáveis **independentes**. Elas são **interdependentes**. |
| **Impacto** | Positivo. A combinação produziu **mecânica alinhada à mensagem**: no jogo, jogar **é** aprender. |
| **✅ Recomendação** | Ao apresentar opções em dimensões diferentes, **analise também as COMBINAÇÕES**, não só cada dimensão isolada. Uma matriz tema × gênero teria revelado esta sinergia antes da entrevista. |
| **Rastreio** | `E01-ata §2.1` |

---

### `LA-05` — Toda escolha do cliente tem preço, e o PM deve mostrá-lo na hora 🔴

| | |
|---|---|
| **Categoria** | Processo — Gerenciamento de escopo e expectativa |
| **Situação** | As escolhas da entrevista E01 (mobile + acessibilidade + modelagem completa + apresentação ao vivo) elevaram o esforço de **98h para 128h**, e depois para **161h** com a correção da LA-01. A margem do cronograma caiu para **0,6%**. |
| **Causa-raiz** | Nenhum. **O processo funcionou como deveria** — o custo foi calculado e comunicado imediatamente. |
| **Impacto** | O Business Case foi reclassificado de "viável, sem folga" para **"viável com risco alto"**, e o corte de escopo `SHOULD` passou de hipótese a **plano provável com gatilho automático**. |
| **✅ Recomendação** | **Nunca aceite uma escolha do cliente sem quantificar o custo na mesma conversa.** A frase profissional não é "sim" nem "não" — é **"pode ser feito, e custa X"**. Quem só diz "não" vira obstáculo; quem só diz "sim" vira o culpado pelo atraso; quem diz "sim, e custa X" vira parceiro. |
| **Rastreio** | `E01-ata §2.3` · Business Case v1.2 |

---

### `LA-06` — Em prazo fixo, escopo é jogo de soma zero — e a pergunta certa é "o que sai?" 🟢

| | |
|---|---|
| **Categoria** | Processo — Controle de mudanças |
| **Situação** | As decisões da entrevista E03 custariam +6h num cronograma com 1h de margem. Em vez de recusar ou aceitar em silêncio, apliquei a pergunta obrigatória do formulário de mudança: **"o que sai para isso entrar?"** — e encontrei 6h de escopo `SHOULD` que havia se tornado **redundante** (CA-20, superado pela tela de diagnóstico) e **superado** (CA-19, substituído pelas 3 fases). |
| **Causa-raiz** | — |
| **Impacto** | Linha de base preservada em 161h, **com valor de produto maior**: saiu uma enciclopédia genérica que o jogador provavelmente não abriria; entrou um diagnóstico personalizado que responde *"onde EU sou vulnerável?"*. |
| **✅ Recomendação** | A troca só foi possível porque o escopo estava **classificado por MoSCoW** e **quantificado em horas por pacote**. Sem MoSCoW eu não saberia o que podia sair; sem estimativa por pacote eu não saberia se a conta fechava. **As ferramentas "chatas" do planejamento são o que tornam possível a decisão inteligente da execução.** |
| **Rastreio** | SM-003 · `E03-ata §4` |

---

### `LA-07` — A disciplina do modelo físico revela regras de negócio 🟢

| | |
|---|---|
| **Categoria** | Técnica — Modelagem de dados |
| **Situação** | Ao escrever o DDL, **três regras de negócio que ninguém havia mencionado** apareceram: (a) a explicação educativa tem limite de 300 caracteres para caber em fonte 24px numa tela de 320px; (b) a proporção de golpes nunca pode ser 0 nem 1, senão o propósito educativo se anula; (c) é impossível errar mais de 3 vezes com 3 vidas. |
| **Causa-raiz** | SQL **obriga** a responder *"qual é o mínimo? e o máximo? é obrigatório?"*. JSON permite adiar todas essas perguntas indefinidamente. |
| **Impacto** | Três regras documentadas + a constraint `ck_partida_erros` funcionando como **teste permanente** da regra de vidas. |
| **✅ Recomendação** | **Modele em SQL mesmo quando for implementar em NoSQL ou JSON.** O rigor do modelo relacional é uma ferramenta de **descoberta de requisitos**, não apenas de persistência. O custo foi ~2h; o retorno foram 3 regras e 1 teste automático permanente. |
| **Rastreio** | `dados/03-modelo-fisico-e-DDL.md §6` |

---

### `LA-08` — Tabela de decisão encontra o caso que ninguém pensou 🟢

| | |
|---|---|
| **Categoria** | Técnica — Especificação |
| **Situação** | Ao preencher a coluna `R4` da tabela TD-01 (colidiu com golpe **e** perdeu a última vida), descobri que **o cartão educativo precisa ser exibido mesmo nesse caso**. Um desenvolvedor implementando "de cabeça" pularia direto para a tela de derrota. |
| **Causa-raiz** | A linguagem natural (*"ao errar, mostra o cartão; se as vidas acabarem, termina"*) **esconde a combinação** "errar E acabar as vidas". A tabela obriga a preencher a célula. |
| **Impacto** | Evitou perder o momento pedagógico mais importante da partida — o último erro, aquele de que o jogador vai lembrar. As tabelas TD-02 e TD-03 revelaram mais dois defeitos. **Três descobertas em uma hora de trabalho no papel.** |
| **✅ Recomendação** | Use tabela de decisão **sempre que uma regra depender de 2 ou mais condições**. E **calcule 2ⁿ**: se você listou menos regras que combinações, faltam casos. **A aritmética denuncia a omissão que a leitura não denuncia.** |
| **Rastreio** | `regras/02-tabelas-de-decisao.md` |

---

### `LA-09` — Requisito também nasce de risco, não só de usuário 🟢

| | |
|---|---|
| **Categoria** | Técnica — Engenharia de requisitos |
| **Situação** | Os requisitos **RNF-22** (rodar por duplo clique, sem servidor) e **RNF-23** (zero dependência externa em execução) não vieram de nenhuma necessidade do usuário. Vieram do risco **R-09** (falha técnica na apresentação de 05/12). |
| **Causa-raiz** | — |
| **Impacto** | Criou-se uma cadeia de mitigação em 3 camadas para a apresentação: URL online → arquivo local offline → vídeo de backup. |
| **✅ Recomendação** | Ao levantar requisitos, **percorra também o registro de riscos** e pergunte: *"que requisito reduziria este risco?"*. Um analista que só olha para o usuário **perde metade da especificação**. |
| **Rastreio** | `04-requisitos-nao-funcionais.md §1` · `06-componentes-e-implantacao.md §2.2` |

---

### `LA-10` — Quando quatro análises independentes convergem, você achou o núcleo 🟢

| | |
|---|---|
| **Categoria** | Processo — Validação de modelo |
| **Situação** | Quatro ferramentas distintas — Backlog (`US-14`), Casos de Uso (`UC-06`), Diagrama de Atividades (caixa `E5`) e BPMN (tarefa `C7`) — apontaram, **sem que eu forçasse**, para o **cartão educativo** como o núcleo do produto. |
| **Causa-raiz** | — |
| **Impacto** | O que era intuição virou **conclusão documentada por quatro caminhos independentes**. O cartão educativo passou a ser tratado como intocável: é a 6ª história a ser construída (não a última) e não pode ser interrompido nem por pausa (Máquina de Estados §4.4). |
| **✅ Recomendação** | **Não use várias notações só para "ter mais diagramas".** Use-as e depois **compare as conclusões**. Convergência valida; divergência revela bug de projeto — de graça, no papel. Isso se chama **triangulação**. |
| **Rastreio** | `regras/03-fluxo-BPMN.md §2.2` |

---

### `LA-11` — Persona só serve se gerar conflito 🟢

| | |
|---|---|
| **Categoria** | Técnica — UX / Requisitos |
| **Situação** | A persona **Marlene** (63 anos, medo de errar) exige tutorial completo. A persona **Antônio** (57, autoconfiante) **rejeita** tutorial. Elas se contradizem diretamente. |
| **Causa-raiz** | — |
| **Impacto** | A solução — *tutorial completo com botão "Pular" visível desde o primeiro segundo* — **caiu da matriz persona × necessidade**, sem reunião e sem debate. Se houvesse só a Marlene, eu teria construído um jogo condescendente que o Antônio abandonaria em 30 segundos. |
| **✅ Recomendação** | **Personas que concordam entre si não estão trabalhando.** Crie deliberadamente ao menos uma persona que **contradiga** a principal. E monte a matriz persona × necessidade: as linhas com 🔴 e ❌ na mesma linha são exatamente onde estão as decisões de design difíceis. |
| **Rastreio** | `02-personas.md §Síntese` |

---

### `LA-12` — Especificar o subjetivo: proíba o indesejado, não descreva o desejado 🟢

| | |
|---|---|
| **Categoria** | Técnica — Requisitos |
| **Situação** | Requisitos de **tom** ("respeitoso, não condescendente") são subjetivos e não testáveis. A solução foi transformá-los em **listas explícitas de termos proibidos**: RN-18 proíbe *phishing, malware, URL, download, spam*; RN-19 proíbe *"é fácil", "simples", "basta", "é só"*. |
| **Causa-raiz** | — |
| **Impacto** | Dois requisitos de tom viraram **buscas automatizáveis** (`grep`), verificáveis por qualquer revisor sem interpretação. |
| **✅ Recomendação** | **Sempre que precisar especificar algo subjetivo (tom, estilo, experiência), não descreva o desejado — proíba o indesejado, item por item.** A proibição é verificável; a descrição é discutível. |
| **Rastreio** | RN-18, RN-19 · `01-catalogo-de-regras-de-negocio.md §3` |

---

### `LA-13` — Documento histórico não se reescreve 🟢

| | |
|---|---|
| **Categoria** | Processo — Gestão de configuração |
| **Situação** | Ao mudar o nome do produto (SM-002), 7 documentos continham o nome antigo. A tentação era um "localizar e substituir" global. Mas a **Ata E01** registra a decisão DEC-10 com o nome antigo — e ata é **registro histórico**. |
| **Causa-raiz** | — |
| **Impacto** | Documentos **vivos** (TAP, Escopo, EAP, Cronograma) foram atualizados; documentos **históricos** (atas, log de mudanças) preservaram o nome antigo, com nota apontando para a decisão que os superou. |
| **✅ Recomendação** | **Separe documento VIVO de documento HISTÓRICO.** Vivo se atualiza com nova versão; histórico **nunca** se reescreve — ele registra o que era verdade naquele momento. Reescrever uma ata "para ficar consistente" destrói a capacidade de responder *"por que mudou?"*, que é exatamente a pergunta da auditoria. |
| **Rastreio** | SM-002 · `16-controle-integrado-de-mudancas.md §4.1` |

---

### `LA-14` — Decisão pré-comprometida: decida hoje o que fará sob pressão amanhã 🟢

| | |
|---|---|
| **Categoria** | Processo — Gerenciamento de riscos |
| **Situação** | Com margem de cronograma de 0,6%, era previsível que em outubro haveria pressão para "correr mais" em vez de cortar escopo. A resposta foi definir **gatilhos automáticos**: se SPI < 0,90 em M4, corta-se todo o `SHOULD` — **sem nova análise, sem discussão**. |
| **Causa-raiz** | — |
| **Impacto** | A decisão difícil foi tomada em setembro, com informação completa e sem pressão. Em outubro, resta apenas **executar**. |
| **✅ Recomendação** | **Em qualquer projeto apertado, defina os gatilhos de corte ANTES de precisar deles.** Seu julgamento sob pressão é pior que seu julgamento hoje — e você sabe disso hoje. **Tire a decisão difícil do pior momento possível para tomá-la.** |
| **Rastreio** | DEC-09 · `07-cronograma.md §3.2` e §9 |

---

### `LA-15` — Congele o escopo CEDO justamente quando o projeto está apertado 🟠

| | |
|---|---|
| **Categoria** | Processo — Escopo |
| **Situação** | O marco M3 (vertical slice) precisou ser adiado de 17/10 para 07/11. O impulso natural seria adiar também o M4 (congelamento de escopo), "para decidir com mais informação". **M4 foi mantido em 24/10.** |
| **Causa-raiz** | O raciocínio intuitivo confunde os propósitos: congelamento **não** serve para decidir melhor — serve para **parar de decidir e começar a construir**. |
| **Impacto** | M4 em 24/10 deixa 6 semanas para construir o escopo congelado. M4 em 14/11 deixaria 3. |
| **✅ Recomendação** | **Quanto mais apertado o projeto, MAIS CEDO deve ser o congelamento de escopo.** É contraintuitivo, e é por isso que projetos apertados costumam adiá-lo — e é por isso que projetos apertados costumam falhar. Em prazo fixo, o escopo é a única alavanca; congelar tarde é abrir mão dela. |
| **Rastreio** | `07-cronograma.md §5.1` |

---

## 2. LIÇÕES DA EXECUÇÃO *(a preencher a partir de 19/09/2026)*

| ID | Situação | Causa-raiz | Impacto | Recomendação | Semana |
|---|---|---|---|---|---|
| LA-16 | | | | | |
| LA-17 | | | | | |

> 📌 **Fonte de captura:** seção 10 (*Aprendizado da semana*) de cada relatório de status.
> **Não espere dezembro.** Lição registrada 3 meses depois perde o detalhe que a torna útil.

---

## 3. SÍNTESE — O QUE LEVAR PARA O PRÓXIMO PROJETO

| # | Regra prática | Origem |
|---|---|---|
| 1 | Ao fechar a EAP, confira **cobertura**, não só totais | LA-01 |
| 2 | Verifique datas e cálculos do cliente **mecanicamente** | LA-02 |
| 3 | Analise **combinações** de opções, não só opções isoladas | LA-04 |
| 4 | Toda escolha do cliente: **"pode ser feito, e custa X"** | LA-05 |
| 5 | Toda mudança: **"o que sai para isso entrar?"** | LA-06 |
| 6 | Modele em SQL mesmo para implementar em JSON | LA-07 |
| 7 | Tabela de decisão sempre que houver ≥2 condições; calcule 2ⁿ | LA-08 |
| 8 | Percorra o registro de **riscos** buscando requisitos | LA-09 |
| 9 | Compare as conclusões de notações diferentes (**triangulação**) | LA-10 |
| 10 | Crie personas que **se contradigam** | LA-11 |
| 11 | Para o subjetivo: **proíba o indesejado**, item por item | LA-12 |
| 12 | Documento histórico **nunca** se reescreve | LA-13 |
| 13 | Defina **gatilhos automáticos** antes de precisar deles | LA-14 |
| 14 | Projeto apertado → congelamento de escopo **mais cedo** | LA-15 |
| 15 | Registre quando o **cliente estiver mais certo que você** | LA-03 |

---
*Lições Aprendidas · v1.0 · Pacote EAP 1.1.4.2 · 15 lições da fase de planejamento*
