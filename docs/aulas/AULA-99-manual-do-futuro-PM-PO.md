# AULA FINAL — MANUAL DO FUTURO PM/PO
## Como replicar este processo em qualquer projeto real

> **Esta é a aula de fechamento.** As anteriores explicaram *o que* cada documento é.
> Esta explica **como você faz isso sozinho, na segunda-feira, no seu primeiro emprego.**

---

## 1. O QUE VOCÊ ACABOU DE VER (em números)

| | |
|---|---|
| Documentos produzidos | **53** |
| Entrevistas conduzidas | 3 (12 perguntas estruturadas) |
| Decisões formais registradas | 21 (DEC-01 a DEC-21) |
| Solicitações de mudança processadas | 4 (SM-000 a SM-003) |
| Requisitos especificados | 92 (53 RF + 39 RNF) — **zero órfãos** |
| Casos de uso | 12, com fluxos alternativos e de exceção |
| Diagramas UML | 6 tipos |
| Modelos de dados | 3 níveis + 24 constraints |
| Regras de negócio | 24 catalogadas |
| Casos de teste | 47, cobertura 100% |
| Riscos gerenciados | 20 (18 ameaças + 2 oportunidades) |
| Lições aprendidas | 15 |
| **Erros encontrados no papel** | **8** *(veja §3)* |

---

## 2. A SEQUÊNCIA, EM UMA PÁGINA

> 📌 **Imprima esta página.** É o roteiro que você replica em qualquer projeto.

```
╔══════════════════════════════════════════════════════════════════════════╗
║  FASE 0 — ANTES DE QUALQUER COISA                                        ║
║  □ Transcreva o documento do cliente para texto versionável              ║
║  □ Faça uma leitura crítica e liste os ACHADOS (o que falta, o que       ║
║    está ambíguo, o que é restrição disfarçada de sugestão)               ║
╠══════════════════════════════════════════════════════════════════════════╣
║  FASE 1 — INICIAÇÃO 🎩[PM/PO]                                            ║
║  □ Business Case — inclua SEMPRE a opção "não fazer nada"                ║
║  □ Registro de Partes Interessadas — matriz poder × interesse            ║
║  □ ENTREVISTA 1 (estratégica) — roteiro escrito ANTES                    ║
║  □ Ata: resposta literal SEPARADA da sua interpretação                   ║
║  □ TAP — autoriza o projeto e declara sua AUTORIDADE                     ║
╠══════════════════════════════════════════════════════════════════════════╣
║  FASE 2 — PLANEJAMENTO 🎩[PM]     ⚠️ A ORDEM É OBRIGATÓRIA                ║
║  □ Declaração de Escopo — inclua as EXCLUSÕES explícitas                 ║
║  □ EAP — entregas (substantivos), Regra dos 100%, regra 8/80             ║
║  □ Dicionário da EAP — critério de aceitação em CADA pacote              ║
║  □ Cronograma — só agora! rede, caminho crítico, marcos, gatilhos        ║
║  □ Custos · Qualidade · Recursos/RACI · Comunicações · Riscos ·          ║
║    Aquisições · Engajamento · Controle de Mudanças                       ║
╠══════════════════════════════════════════════════════════════════════════╣
║  FASE 3 — ANÁLISE 🎩[AS/PO]                                              ║
║  □ ENTREVISTA 2 (funcional) e ENTREVISTA 3 (técnica/dados)               ║
║  □ Documento de Visão — elevator pitch                                   ║
║  □ Personas — pelo menos duas que se CONTRADIGAM                         ║
║  □ Requisitos RF e RNF — todo RNF com NÚMERO e método de medição         ║
║  □ Matriz de Rastreabilidade — zero órfãos, zero necessidades descobertas║
║  □ Backlog — histórias com "para quê", MoSCoW, critérios em Gherkin      ║
╠══════════════════════════════════════════════════════════════════════════╣
║  FASE 4 — MODELAGEM 🎩[AS]                                               ║
║  □ UML: Casos de Uso · Classes · Sequência · Atividades · Estados ·      ║
║    Componentes e Implantação                                             ║
║  □ Dados: Conceitual → Lógico (3FN) → Físico (DDL) → Dicionário          ║
║  □ Regras de Negócio: Catálogo · Tabelas de Decisão · BPMN               ║
║  □ Wireframes e Guia de Estilo                                           ║
║  □ ⭐ COMPARE as conclusões das notações diferentes (triangulação)        ║
╠══════════════════════════════════════════════════════════════════════════╣
║  FASE 5 — EXECUÇÃO E CONTROLE 🎩[PM]                                     ║
║  □ Ritual semanal: executar → medir → comparar (SPI) → DECIDIR → registrar║
║  □ Relatório de status com EVIDÊNCIAS toda semana                        ║
║  □ Gatilhos automáticos disparam sozinhos                                ║
╠══════════════════════════════════════════════════════════════════════════╣
║  FASE 6 — ENCERRAMENTO 🎩[PM]                                            ║
║  □ Verificar objetivos contra EVIDÊNCIA, não contra memória              ║
║  □ Aceite formal por quem NÃO construiu                                  ║
║  □ Lições Aprendidas com causa-raiz e recomendação acionável             ║
║  □ Declarar o encerramento formalmente                                   ║
╚══════════════════════════════════════════════════════════════════════════╝
```

---

## 3. 🔥 OS 6 ERROS QUE O PROCESSO ENCONTROU (a prova de que ele funciona)

> **Esta seção é a mais importante do manual.** Documentação não se justifica por si mesma —
> ela se justifica pelo que **evita**. Aqui está a conta.

| # | Erro encontrado | Encontrado por | Custo se não fosse encontrado |
|---|---|---|---|
| 1 | **EAP violava a Regra dos 100%** — 33h de aula sem pacote | Conferência de cobertura ao montar o cronograma | Sobrecarga invisível de 26%, que apareceria como "atraso inexplicável" em novembro |
| 2 | **Aula 3 marcada numa sexta-feira** (proposta diz "todos os sábados") | Verificação mecânica de 12 datas contra o calendário | 1 falta indevida de apenas 2 permitidas → risco de reprovação |
| 3 | **Conflito ementa × plataforma** — objetivo exige teclado, público usa celular | Análise cruzada de requisitos na Ata E01 | Ou perde o objetivo pedagógico, ou perde o público real |
| 4 | **Cartão educativo não apareceria na última vida** | Tabela de Decisão TD-01, coluna R4 | Perda do momento pedagógico mais forte da partida |
| 5 | **Foco perdido após mensagem de erro** | Tabela de Decisão TD-02, ação A5 | Abandono do público-alvo no primeiro minuto |
| 6 | **Partida abandonada entraria no ranking** | Tabela de Decisão TD-03, regra R5 | Brecha: desistir antes de arriscar seria a estratégia vencedora |
| 7 | **Razões de contraste do Guia de Estilo superestimadas** — dez valores, um deles classificado como AAA sendo AA | Verificador de contraste embutido no gerador de sprites (SM-008) | Nenhum requisito violado (todas passam em AA), mas a paleta seria defendida na banca com números que não se sustentam ao recálculo |
| 8 | ⭐ **A correção do defeito 7 ficou pela metade** — a SM-008 corrigiu as tabelas do §1 e não tocou no bloco CSS do §8, que seguiu publicando 7 valores obsoletos | Auditor automático do `gerar_tokens.py`, que relê o guia e compara com o calculado (SM-010) | O `tokens.css` copiado dali nasceria com comentários errados, e a divergência voltaria a crescer a cada edição |

### O que isto significa

```
   6 defeitos encontrados NO PAPEL, antes de existir uma linha de código.
   Custo de encontrá-los: ~4 horas de análise.
   Custo de encontrá-los em produção: retrabalho, atraso, ou falha na
   apresentação de 05/12 diante do avaliador.
```

> 🎯 **Quando alguém disser que documentação é burocracia, mostre esta tabela.**
> A documentação não é o custo — ela é o **instrumento de detecção**. E detectar cedo é a
> diferença entre um ajuste de 10 minutos e uma crise de duas semanas.

---

## 4. AS 15 REGRAS PRÁTICAS PARA LEVAR NA CARREIRA

| # | Regra | Onde ela apareceu |
|---|---|---|
| 1 | Cronograma **depois** da EAP. Sempre. `Escopo → EAP → Cronograma → Custo` | Aula 00 §6 |
| 2 | Ao fechar a EAP, confira **cobertura**, não só totais | LA-01 |
| 3 | Verifique datas e números do cliente **mecanicamente** | LA-02 |
| 4 | Adjetivo não é requisito. **Número é requisito** | RNF §Aula |
| 5 | Escreva as **exclusões** de escopo. É a seção que salva projetos | Escopo §4 |
| 6 | Toda escolha do cliente: **"pode ser feito, e custa X"** | LA-05 |
| 7 | Toda mudança: **"o que sai para isso entrar?"** | LA-06 |
| 8 | Tabela de decisão sempre que houver ≥2 condições. Calcule **2ⁿ** | LA-08 |
| 9 | Busque requisitos também no **registro de riscos** | LA-09 |
| 10 | Crie personas que **se contradigam** | LA-11 |
| 11 | Para o subjetivo: **proíba o indesejado**, item por item | LA-12 |
| 12 | Documento **histórico** nunca se reescreve | LA-13 |
| 13 | Defina **gatilhos automáticos** antes de precisar deles | LA-14 |
| 14 | Projeto apertado → congelamento de escopo **mais cedo** | LA-15 |
| 15 | Quem constrói **nunca** deve ser quem aceita | TAP §10 · RACI linha 27 |
| 16 | O mesmo número em dois documentos **é** um defeito futuro. Gere, não transcreva | LA-16 · SM-010 |

---

## 5. AS PERGUNTAS QUE UM PM/PO FAZ (e um dev não faz)

> 📚 A diferença entre os papéis não está nas ferramentas — está nas **perguntas**.

| Situação | 👨‍💻 Dev pergunta | 🎩 PM/PO pergunta |
|---|---|---|
| Novo pedido | *"Como eu implemento?"* | *"Que problema isso resolve? O que sai para isso entrar?"* |
| Estimativa | *"Quanto tempo leva?"* | *"O que precisa estar pronto antes? Qual a incerteza?"* |
| Bug | *"Onde está o erro?"* | *"Quantos usuários isso afeta? Bloqueia a entrega?"* |
| Entrega | *"Funciona?"* | *"Atende ao critério de aceitação escrito? Quem aceita?"* |
| Atraso | *"Vou correr mais"* | *"Qual o SPI? O que corto?"* |
| Sucesso | *"Entreguei"* | *"O comportamento do usuário mudou?"* |
| Documentação | *"Preciso mesmo?"* | *"Como alguém reconstrói esta decisão em 6 meses?"* |
| Tecnologia | *"Qual a melhor?"* | *"Qual atende à restrição e ao prazo?"* |

> 🎯 **Repare no padrão:** as perguntas de PM/PO quase sempre incluem **quem**, **quanto** e
> **por quê**. As de dev incluem **como**. Nenhuma é melhor — são camadas diferentes.
> Mas se você quer ser PM/PO, precisa treinar a coluna da direita **conscientemente**, porque
> a formação técnica te condicionou à da esquerda.

---

## 6. COMO USAR ESTE REPOSITÓRIO NA SUA CARREIRA

### 6.1. Como portfólio

Ao se candidatar a uma vaga de PM/PO/Analista:

| Faça | Não faça |
|---|---|
| Mostre a **Matriz de Rastreabilidade** — prova que você entende requisitos | Mostrar só o jogo rodando |
| Mostre o **cronograma com a análise de cadeia crítica** — prova que você entende recursos | Dizer "usei PMBOK" sem mostrar |
| Mostre a **Ata E03 §4** (a compensação de escopo) — prova que você negocia com números | Falar em "soft skills" genericamente |
| Mostre as **Lições Aprendidas** — prova maturidade e autocrítica | Esconder os erros do projeto |

> 🎯 **A pergunta mais provável numa entrevista para PM/PO é:**
> *"Conte sobre uma vez em que você precisou dizer não ao cliente."*
>
> **Sua resposta está pronta:** *"Numa entrevista de requisitos, o cliente pediu 4 funcionalidades
> que custavam 6 horas num cronograma com 1 hora de margem. Em vez de recusar ou aceitar em
> silêncio, apliquei a pergunta 'o que sai para isso entrar?' e encontrei 6 horas de escopo que
> tinha se tornado redundante. Entreguei tudo, sem estourar o prazo, e com valor de produto maior."*
>
> Isso é infinitamente mais forte que *"eu sei negociar"*.

### 6.2. Como modelo para o próximo projeto

```bash
# Reaproveite a ESTRUTURA, não o conteúdo
cp -r docs/ ../novo-projeto/docs/
# Depois: esvazie o conteúdo, mantenha os cabeçalhos, as seções e as tabelas
```

Os documentos com maior valor de reúso:
1. `06-dicionario-da-EAP.md` — o formato do verbete
2. `13-registro-de-riscos.md` — as escalas e a matriz P×I
3. `16-controle-integrado-de-mudancas.md` — o formulário de SM
4. `01-plano-de-testes.md` — a estrutura de casos de teste
5. `02-personas.md` — o formato com requisitos derivados

### 6.3. Como material de estudo

| Se você vai fazer… | Leia |
|---|---|
| Prova de PMBOK/CAPM/PMP | Documentos 01 a 16 do `gestao/` |
| Prova de Análise de Sistemas | `analise/` + `uml/` |
| Prova de Banco de Dados | `dados/` — normalização passo a passo |
| Entrevista para vaga de PO | `analise/requisitos/01-documento-de-visao.md` + `historias-usuario/` |
| Entrevista para vaga de Analista | `05-matriz-de-rastreabilidade.md` + `regras/` |

---

## 7. O QUE ESTE PROJETO **NÃO** ENSINOU (seja honesto sobre os limites)

> 📚 **Um profissional honesto declara os limites do próprio trabalho.**
> Apresentar este portfólio como se cobrisse tudo seria um erro — e alguém experiente perceberia.

| Não coberto | Por quê | Onde aprender |
|---|---|---|
| Gestão de **equipe** (conflitos, motivação, delegação) | Projeto individual (DEC-01) | Experiência real; leitura sobre liderança |
| **Negociação com fornecedor** e contratos | Orçamento R$ 0 | Área de Aquisições em projeto comercial |
| **Métodos ágeis na prática** (Sprint Planning, Review, Retrospectiva com time) | Sem equipe para cerimônias | Scrum Guide + prática em time |
| **Orçamento financeiro real** (fluxo de caixa, ROI, TIR) | Custo zero | Curso de gestão financeira de projetos |
| **Escala** (sistemas com milhões de usuários, times distribuídos) | Protótipo acadêmico | Experiência em produto |
| **Stakeholders conflitantes** com interesses opostos | Poucos stakeholders, alinhados | Projeto corporativo real |

> 🎯 **Mas note o que ESTE projeto ensinou e que muitos projetos corporativos não ensinam:**
> o **ciclo completo, do zero ao encerramento, com rastreabilidade integral**. Em empresa, você
> costuma entrar num projeto já começado e sair antes de terminar. Ver o ciclo inteiro de ponta
> a ponta, **uma vez**, vale mais que participar de dez pedaços.

---

## 8. A ÚLTIMA LIÇÃO

Se você esquecer tudo o que está neste repositório e lembrar de uma única coisa, que seja esta:

> ## Todo artefato tem um pai.
>
> Nenhum requisito aparece do nada. Nenhuma decisão é "porque eu achei melhor".
> Nenhuma estimativa é chute. Nenhuma entrega é aceita por impressão.
>
> **Se você não consegue responder "de onde veio isso?", não é engenharia — é opinião.**
>
> E se você não consegue responder **"como eu sei que está pronto?"**, o projeto nunca vai
> terminar. Ele vai apenas ser abandonado.

```
   Proposta do cliente
        ↓
   Entrevista → Decisão → Requisito → Caso de Uso → História
        ↓                     ↓            ↓           ↓
   Risco ────────────────► Requisito   Diagrama    Critério
        ↓                     ↓            ↓           ↓
   EAP → Pacote → Cronograma → Código → Teste → Aceite
        ↓
   Lição Aprendida → próximo projeto
```

**Isso é o ofício. O resto é ferramenta.**

---

*Aula Final · Manual do Futuro PM/PO · Projeto GWM-2026.2 · 08/09/2026*
