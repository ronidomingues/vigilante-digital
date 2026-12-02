# CATÁLOGO DE REGRAS DE NEGÓCIO

| Campo | Valor |
|---|---|
| **Produto** | Vigilante Digital |
| **Versão** | 1.0 |
| **Data** | 08/09/2026 |
| **Autor** | 🎩 `[AS/PO]` |
| **Pacote EAP** | 1.3.3.1 |
| **Referência** | *Business Rules Group* — Manifesto das Regras de Negócio |

---

## 📚 AULA — O que é uma Regra de Negócio (e por que ela não é código)

### Definição

> **Regra de Negócio** = uma diretriz que **define ou restringe** algum aspecto do negócio.
> Ela existe **independentemente de haver software**.

| | **Requisito** | **Regra de Negócio** |
|---|---|---|
| Diz | O que o **sistema** faz | O que o **negócio** determina |
| Existe sem software? | ❌ Não | ✅ **Sim** |
| Exemplo | "O sistema deve subtrair uma vida" | "O jogador tem 3 chances antes de perder" |
| Muda quando | O sistema muda | **A política muda** |

> 🔥 **O teste decisivo:** *"se eu jogasse este jogo no papel, com cartinhas, esta regra ainda
> existiria?"*
> - *"O jogador tem 3 vidas"* → **sim** → é regra de negócio
> - *"O sistema usa `localStorage`"* → **não** → é decisão técnica

### Por que catalogar separadamente do código

| Problema | Consequência |
|---|---|
| Regra enterrada no código | Mudar "3 vidas" para "5 vidas" exige caçar o número em 4 arquivos |
| Regra não documentada | Ninguém sabe **por que** são 3 vidas; o próximo dev muda "porque achou melhor" |
| Regra duplicada | O mesmo cálculo em dois lugares, que divergem com o tempo |

> 🎯 **Em sistemas corporativos, isso é ainda mais crítico.** A regra *"cliente com mais de 90
> dias de atraso não recebe novo crédito"* pode estar em 12 lugares de um sistema bancário.
> Quando a política muda, esquecer um lugar custa milhões. **Catalogar é a defesa.**

### Categorias de regras (classificação padrão)

| Tipo | O que faz | Exemplo aqui |
|---|---|---|
| **Definição / Termo** | Define um conceito | "Golpe é toda mensagem que contém ao menos um sinal de alerta" |
| **Fato** | Afirma um relacionamento | "Toda mensagem pertence a exatamente uma fase" |
| **Restrição** | Proíbe ou limita | "O apelido deve ter entre 2 e 20 caracteres" |
| **Derivação** | Calcula um valor | "Pontos = acertos × 10" |
| **Inferência / Ação** | Dispara comportamento | "Se as vidas chegarem a zero, a partida termina em derrota" |

---

## 1. CATÁLOGO

### 🧑 Grupo A — Identificação do Jogador

#### `RN-01` — Formato do apelido
| Campo | Valor |
|---|---|
| **Tipo** | Restrição |
| **Enunciado** | O apelido do jogador deve conter **entre 2 e 20 caracteres**, desconsiderando espaços nas extremidades |
| **Formalização** | `2 ≤ length(trim(apelido)) ≤ 20` |
| **Justificativa** | Mínimo 2: um caractere não identifica. Máximo 20: precisa caber no ranking com fonte ≥18px (RNF-03) sem quebrar linha |
| **Origem** | RF-01, RF-05 · Persona Marlene |
| **Onde vive** | `Jogador.validarApelido` (`js/modelo/Jogador.js`) · constraint `ck_jogador_apelido_tam` |
| **Se violada** | Exibir *"O apelido precisa ter entre 2 e 20 letras"* |

#### `RN-02` — Unicidade do apelido
| Campo | Valor |
|---|---|
| **Tipo** | Restrição |
| **Enunciado** | Não podem existir dois jogadores com o mesmo apelido no mesmo dispositivo |
| **Formalização** | `UNIQUE(apelido)` |
| **Justificativa** | DEC-16 prevê múltiplos perfis; sem unicidade, o jogador não distingue o próprio perfil |
| **Origem** | RF-05 · DEC-16 |
| **Onde vive** | `Jogador.validarApelido` (unicidade sem distinguir maiúsculas) · constraint `uk_jogador_apelido` |
| **Se violada** | *"Este apelido já está sendo usado. Escolha outro."* |

#### `RN-03` — Exibição automática do tutorial
| Campo | Valor |
|---|---|
| **Tipo** | Inferência / Ação |
| **Enunciado** | Se o jogador ainda não viu o tutorial, ele é exibido automaticamente antes da primeira partida |
| **Formalização** | `tutorial_visto = falso → exibir tutorial` |
| **Justificativa** | Persona Marlene: vergonha de perguntar; o jogo precisa ensinar sozinho |
| **Origem** | RF-06 · Persona Marlene (req. 7) |
| **Exceção** | O jogador pode pular a qualquer momento (RN-04) |

#### `RN-04` — Direito de pular o tutorial
| Campo | Valor |
|---|---|
| **Tipo** | Restrição (de interface) |
| **Enunciado** | O botão "Pular tutorial" deve estar visível **desde o primeiro segundo** do tutorial |
| **Justificativa** | Persona Antônio: *"odeio tutoriais infinitos"*. Sem isso, ele abandona |
| **Origem** | RF-09 · Persona Antônio (req. 11) · Matriz de personas |
| **Nota** | RN-03 e RN-04 são a **resolução documentada do conflito Marlene × Antônio** |

---

### 📩 Grupo B — Classificação de Mensagens

#### `RN-05` — Definição de mensagem fraudulenta
| Campo | Valor |
|---|---|
| **Tipo** | **Definição / Termo** |
| **Enunciado** | Uma mensagem é classificada como **GOLPE** quando apresenta ao menos um dos 5 sinais de alerta (S1 a S5). Caso contrário, é **LEGÍTIMA** |
| **Justificativa** | É a definição operacional que o jogo ensina. Toda a intervenção educativa se apoia nela |
| **Origem** | Documento de Visão §4.1 · Declaração de Escopo §1.3 |
| **Nota** | ⭐ **Esta é a regra fundamental do produto** — todas as outras existem para operacionalizá-la |

#### `RN-06` — Vinculação obrigatória de sinal
| Campo | Valor |
|---|---|
| **Tipo** | Restrição |
| **Enunciado** | Toda mensagem do tipo GOLPE deve estar vinculada a **exatamente um** sinal de alerta. Toda mensagem LEGÍTIMA **não pode** ter sinal vinculado |
| **Formalização** | `(tipo = GOLPE ∧ sinal ≠ ∅) ∨ (tipo = LEGITIMA ∧ sinal = ∅)` |
| **Justificativa** | Sem sinal vinculado, o cartão educativo (RF-26) apareceria em branco — o produto falharia em seu propósito |
| **Origem** | RF-19 · Modelo Conceitual §4.3 |
| **Onde vive** | Constraint `ck_mensagem_sinal` |
| **Também conhecida como** | RN-17 no documento de Casos de Uso |

#### `RN-07` — Proibição de marcas reais
| Campo | Valor |
|---|---|
| **Tipo** | Restrição |
| **Enunciado** | Nenhuma mensagem pode reproduzir nome, marca, logotipo ou identidade visual de instituição real |
| **Justificativa** | Risco jurídico de uso indevido de marca; risco de o jogo ser confundido com comunicação oficial |
| **Origem** | **RE-12** · RF-30 |
| **Verificação** | Revisão manual do banco de conteúdo antes de M5 |

#### `RN-08` — Geração de mensagens sem sobreposição
| Campo | Valor |
|---|---|
| **Tipo** | Restrição |
| **Enunciado** | Mensagens geradas no cenário não podem se sobrepor visualmente |
| **Justificativa** | Sobreposição torna impossível distinguir qual mensagem foi coletada; e prejudica a legibilidade para o público 50+ |
| **Origem** | RF-17 · RNF-03 |

---

### 🎮 Grupo C — Regras da Partida

#### `RN-09` — Pontuação por acerto
| Campo | Valor |
|---|---|
| **Tipo** | **Derivação** |
| **Enunciado** | Cada mensagem legítima coletada soma **10 pontos** |
| **Formalização** | `pontos += 10` |
| **Justificativa** | Valor redondo e fácil de acompanhar mentalmente pelo público 50+ (RNF-08) |
| **Origem** | DEC-03 |
| **⚠️ Volatilidade** | **Alta.** Por isso `pontos` é armazenado e não derivado (Modelo Conceitual §4.2) |

#### `RN-10` — Perda de vida por erro
| Campo | Valor |
|---|---|
| **Tipo** | Inferência / Ação |
| **Enunciado** | Colidir com uma mensagem do tipo GOLPE subtrai **exatamente 1 vida**. Não há perda de pontos |
| **Justificativa** | DEC-13 — punição única e proporcional. Perder vida **e** pontos seria dupla punição, rejeitada na Entrevista E02 |
| **Origem** | RF-22 · DEC-13 |
| **Onde vive** | `js/modelo/Partida.js` · constraint `ck_partida_erros` (≤ 3) |

#### `RN-11` — Vidas iniciais
| Campo | Valor |
|---|---|
| **Tipo** | Restrição |
| **Enunciado** | Toda partida inicia com **3 vidas** |
| **Justificativa** | 3 é o padrão consagrado em jogos e permite errar e aprender **duas vezes** antes de perder — coerente com o "erro produtivo" (Ata E02 §2.3) |
| **Origem** | RF-34 · DEC-13 |

#### `RN-12` — Duração da partida
| Campo | Valor |
|---|---|
| **Tipo** | Restrição |
| **Enunciado** | Cada fase dura **90 segundos** |
| **Justificativa** | Persona Antônio: joga em intervalos de 5–10 min. 90s permite 3–5 partidas por sessão |
| **Origem** | RF-33 · Persona Antônio (req. 9) |
| **Parametrizado em** | `fase.duracao_segundos` |

#### `RN-13` — Condição de vitória
| Campo | Valor |
|---|---|
| **Tipo** | Inferência |
| **Enunciado** | A partida termina em **VITÓRIA** quando o tempo se esgota com pelo menos 1 vida restante |
| **Formalização** | `tempo = 0 ∧ vidas > 0 → resultado = VITORIA` |
| **Origem** | RF-35 |

#### `RN-14` — Condição de derrota
| Campo | Valor |
|---|---|
| **Tipo** | Inferência |
| **Enunciado** | A partida termina em **DERROTA** quando as vidas chegam a zero antes do fim do tempo |
| **Formalização** | `vidas = 0 → resultado = DERROTA` |
| **Origem** | RF-35 |
| **Restrição derivada** | `resultado = DERROTA → erros = 3` (constraint `ck_partida_coerencia`) |

#### `RN-15` — Ritmo mínimo (acessibilidade)
| Campo | Valor |
|---|---|
| **Tipo** | Restrição |
| **Enunciado** | O intervalo entre surgimentos de mensagens não pode ser inferior a **1500 ms** |
| **Justificativa** | Tempo de reação do público 50+ (Ata E01 §2.5). Abaixo disso, o jogo se torna teste de reflexo, não de reconhecimento |
| **Origem** | RNF-10 · DEC-08 |
| **Onde vive** | Constraint `ck_fase_intervalo` |
| **Nota** | ⭐ Regra de **acessibilidade** que virou regra de **negócio** — porque afeta o propósito, não só o conforto |

---

### 📖 Grupo D — Regras do Feedback Educativo

#### `RN-16` — Obrigatoriedade do feedback ⭐
| Campo | Valor |
|---|---|
| **Tipo** | Inferência / Ação |
| **Enunciado** | Toda colisão com mensagem do tipo GOLPE **deve** exibir o cartão educativo com o sinal correspondente, em no máximo 300 ms |
| **Justificativa** | ⭐ **É o propósito do produto.** Sem esta regra, o jogo é apenas um coletor de caixinhas |
| **Origem** | RF-25, RF-26 · DEC-13 · História **US-14** |
| **Nota** | Esta regra **não pode ser desativada** por configuração nem pulada pelo jogador |

#### `RN-17` — Proibição de punição agressiva
| Campo | Valor |
|---|---|
| **Tipo** | Restrição (negativa) |
| **Enunciado** | O sistema **não pode** emitir som agressivo, exibir tela vermelha, usar a expressão "GAME OVER" ou qualquer linguagem de derrota ao erro |
| **Justificativa** | Persona Marlene: *"tenho medo de apertar em algo errado"*. Punição gera abandono, não aprendizado |
| **Origem** | RF-28 · DEC-13 · Persona Marlene (req. 4) |
| **Verificação** | Inspeção audiovisual + revisão de texto |

#### `RN-18` — Proibição de jargão técnico
| Campo | Valor |
|---|---|
| **Tipo** | Restrição |
| **Enunciado** | Nenhum texto exibido ao jogador pode conter termo técnico sem tradução cotidiana. **Proibidos:** *phishing, malware, URL, link (isolado), download, spam, hacker, criptografia*. "Link" é aceito quando vem qualificado em linguagem cotidiana, como no nome do sinal S4, **"Link estranho ou encurtado"**: a palavra é familiar ao público, e o sinal ensina justamente a desconfiar dela |
| **Justificativa** | Persona Marlene: *"não sei o que é phishing"*. Jargão exclui exatamente quem o produto quer incluir |
| **Origem** | RNF-08 |
| **Verificação** | Busca automatizada pelos termos proibidos em todo o texto de interface |

#### `RN-19` — Proibição de linguagem condescendente
| Campo | Valor |
|---|---|
| **Tipo** | Restrição |
| **Enunciado** | Nenhum texto pode conter expressões que minimizem a dificuldade. **Proibidos:** *"é fácil!", "simples!", "qualquer um consegue", "basta", "é só"* |
| **Justificativa** | Persona Antônio: *"não me trate como criança"*. Dizer "é fácil" a quem tem dificuldade comunica *"o problema é você"* |
| **Origem** | RNF-13 · Persona Antônio (req. 13) |

---

### 💾 Grupo E — Regras de Persistência

#### `RN-20` — Retenção de histórico
| Campo | Valor |
|---|---|
| **Tipo** | Restrição |
| **Enunciado** | O sistema mantém no máximo as **50 partidas mais recentes** por jogador; as anteriores são descartadas |
| **Formalização** | `count(partidas por jogador) ≤ 50`, descarte por `data_hora` mais antiga |
| **Justificativa** | Limite de ~5 MB do `localStorage` (RNF-19) e higiene de dados |
| **Origem** | DEC-19 (derivada na Ata E03) |
| **Onde vive** | `repositorio.aplicarRetencao()` |

#### `RN-21` — Composição e desempate do ranking
| Campo | Valor |
|---|---|
| **Tipo** | Derivação |
| **Enunciado** | O ranking exibe as **5 maiores pontuações** por fase. Em caso de empate, vence a partida **mais antiga** |
| **Formalização** | `ORDER BY pontos DESC, data_hora ASC LIMIT 5` |
| **Justificativa** | O desempate por antiguidade premia quem alcançou a marca primeiro e evita que o ranking mude sozinho |
| **Origem** | RF-40 · Persona Antônio (req. 10) |

#### `RN-22` — Acumulação do desempenho por sinal
| Campo | Valor |
|---|---|
| **Tipo** | Derivação |
| **Enunciado** | Para cada par (jogador, sinal), o sistema acumula acertos e erros ao longo de **todas** as partidas, sem descarte |
| **Justificativa** | O diagnóstico (RF-43) precisa de base histórica ampla. Diferente do histórico de partidas (RN-20), aqui só se guardam contadores — o custo é constante |
| **Origem** | DEC-18 (Ata E03/T3) |
| **Nota** | ⚠️ Esta regra **sobrevive à retenção RN-20**: apagar partidas antigas **não** apaga o desempenho acumulado |

#### `RN-23` — Direito de eliminação
| Campo | Valor |
|---|---|
| **Tipo** | Restrição |
| **Enunciado** | O jogador pode apagar **todos** os seus dados em no máximo 2 cliques, com confirmação. A exclusão remove perfil, partidas e desempenho |
| **Justificativa** | Coerência ética: um produto que ensina proteção de dados deve ser exemplar no trato dos dados de quem o usa |
| **Origem** | DEC-20 · RF-46 · RNF-29 · espírito do Art. 18 da LGPD |
| **Onde vive** | `ON DELETE CASCADE` nas FKs de `partida` e `desempenho_por_sinal` |

#### `RN-24` — Degradação graciosa da persistência
| Campo | Valor |
|---|---|
| **Tipo** | Inferência |
| **Enunciado** | Se o armazenamento local estiver indisponível, o jogo continua funcionando, com perfis, ranking e desempenho guardados **só na memória até fechar a página**, e mostra um aviso fixo na tela inicial enquanto isso durar |
| **Justificativa** | R-17 · Janela anônima e navegadores com armazenamento bloqueado são cenários reais |
| **Origem** | RF-44 · RNF-36 |

---

## 2. RESUMO DO CATÁLOGO

| Grupo | Regras | Tipos predominantes |
|---|---|---|
| A — Identificação | RN-01 a RN-04 | Restrição, Ação |
| B — Classificação de mensagens | RN-05 a RN-08 | **Definição**, Restrição |
| C — Partida | RN-09 a RN-15 | Derivação, Inferência |
| D — Feedback educativo | RN-16 a RN-19 | **Ação**, Restrição negativa |
| E — Persistência | RN-20 a RN-24 | Derivação, Restrição |
| **Total** | **24 regras** | |

| Classificação | Quantidade |
|---|---|
| Definição / Termo | 1 |
| Restrição | 12 |
| Derivação | 4 |
| Inferência / Ação | 7 |

---

## 3. 🔥 ANÁLISE — as 4 regras NEGATIVAS e por que elas são as mais importantes

| Regra | Enunciado negativo |
|---|---|
| RN-07 | **NÃO** reproduzir marcas reais |
| RN-17 | **NÃO** punir agressivamente |
| RN-18 | **NÃO** usar jargão técnico |
| RN-19 | **NÃO** usar linguagem condescendente |

> 🎯 **Regras negativas são raras em catálogos de projeto — e quase sempre são as mais valiosas.**
>
> Uma regra positiva ("o sistema deve exibir X") é fácil de verificar: ou exibe, ou não.
> Uma regra negativa exige que alguém **procure ativamente** pela violação — e ninguém procura
> pelo que não sabe que é proibido.
>
> **Por isso cada uma destas quatro tem uma lista explícita de termos ou comportamentos vetados.**
> Sem a lista, "não seja condescendente" é opinião. Com a lista de palavras proibidas
> (*"é fácil", "simples", "basta", "é só"*), vira um `grep`.
>
> 📚 **Lição de carreira:** quando você precisar especificar algo subjetivo (tom, estilo,
> experiência), **não descreva o desejado — proíba o indesejado, item por item.**
> A proibição é verificável; a descrição é discutível.

---

## 4. MATRIZ REGRA × ONDE ELA VIVE

> 📚 **Esta tabela responde à pergunta que quebra projetos:** *"se esta regra mudar, quantos
> lugares eu preciso alterar?"*
>
> ⚠️ **Toda linha com mais de um lugar é um risco de inconsistência.**

| Regra | Código | Banco (constraint) | Teste | ⚠️ Lugares |
|---|---|---|---|---|
| RN-01 | `js/modelo/Jogador.js` | `ck_jogador_apelido_tam` | CT-01 | **2** |
| RN-02 | `js/modelo/Jogador.js` | `uk_jogador_apelido` | CT-02 | **2** |
| RN-06 | `js/dominio/bancoDeMensagens.js` | `ck_mensagem_sinal` | CT-18 | **2** |
| RN-09 | `js/modelo/Partida.js` | — | CT-12 | 1 |
| RN-10, RN-11 | `js/modelo/Partida.js` | `ck_partida_erros` | CT-13 | **2** |
| RN-12 | `js/dominio/fases.js` (dado) | `ck_fase_duracao` | CT-19 | **2** |
| RN-13, RN-14 | `js/modelo/Partida.js` | `ck_partida_coerencia` | CT-20 | **2** |
| RN-15 | `js/dominio/fases.js` (dado) | `ck_fase_intervalo` | CT-33 | **2** |
| RN-16 | `js/interface/CartaoEducativo.js` | — | CT-15 | 1 |
| RN-17, RN-18, RN-19 | revisão de texto | — | CT-16, CT-34 | 1 |
| RN-20 | `js/servicos/Repositorio.js` | — | CT-24 | 1 |
| RN-21 | `js/servicos/Repositorio.js` | índice `idx_partida_ranking` | CT-25 | 1 |
| RN-23 | `js/servicos/Repositorio.js` | `ON DELETE CASCADE` | CT-28 | **2** |

> ⚠️ **Nove regras vivem em dois lugares** (código **e** banco). Isso é **duplicação deliberada**,
> chamada **defesa em profundidade**: o código valida para dar mensagem amigável ao usuário; o
> banco valida para garantir que nenhum caminho esquecido corrompa os dados.
>
> **O preço:** se a regra mudar, é obrigatório alterar **os dois**.
> **A mitigação:** esta tabela existe justamente para que ninguém esqueça o segundo lugar.
>
> 📚 Numa empresa, essa duplicação é intencional e padrão. O erro não é duplicar — é duplicar
> **sem documentar onde**.

---
*Catálogo de Regras de Negócio · v1.0 · Pacote EAP 1.3.3.1*
