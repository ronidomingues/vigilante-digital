# BACKLOG DO PRODUTO — ÉPICOS E HISTÓRIAS DE USUÁRIO

| Campo | Valor |
|---|---|
| **Produto** | Vigilante Digital |
| **Versão** | 1.0 |
| **Data** | 08/09/2026 |
| **Autor** | 🎩 `[PO]` Product Owner |
| **Pacote EAP** | 1.2.3.1 e 1.2.3.2 |

---

## 📚 AULA — Por que trocar Requisito por História, se o requisito já estava pronto?

Boa pergunta — e a resposta não é "porque é ágil".

| | **Requisito** | **História de Usuário** |
|---|---|---|
| Escrito para | Quem constrói e verifica | Quem **decide o que vale a pena** |
| Foco | O sistema | **A pessoa e o benefício** |
| Exemplo | "O sistema deve exibir o ranking com as 5 melhores pontuações" | "Como Antônio, quero ver as melhores pontuações **para saber se estou melhorando**" |
| Revela | O que fazer | 🔥 **POR QUE fazer** |

> 🎯 **O "para que" da história é a parte mais valiosa e a mais ignorada.**
> Ele é o que permite **cortar escopo com inteligência**. Se o objetivo do Antônio é *"saber se
> estou melhorando"*, talvez um ranking completo não seja necessário — talvez bastasse mostrar
> "sua melhor pontuação: 340". **Isso custa 1h em vez de 3h e atende ao mesmo benefício.**
>
> Sem o "para quê", você entrega a **solução que foi pedida**. Com ele, você entrega o
> **resultado que era desejado** — que é quase sempre mais barato.

### O critério INVEST — como saber se a história é boa

| Letra | Critério | Pergunta |
|---|---|---|
| **I** | *Independent* | Dá para fazer sem depender de outra? |
| **N** | *Negotiable* | É uma conversa, não um contrato fechado? |
| **V** | *Valuable* | Entrega valor **ao usuário**, não só ao sistema? |
| **E** | *Estimable* | Dá para estimar o tamanho? |
| **S** | *Small* | Cabe em uma iteração? |
| **T** | *Testable* | Dá para verificar se está pronta? |

### Story Points e a sequência de Fibonacci

Estimamos em **pontos**, não em horas. Motivo: humanos são péssimos em estimar tempo absoluto e
razoavelmente bons em estimar **tamanho relativo**. Você não sabe quanto tempo leva pintar uma
parede, mas sabe que a sala é **o dobro** do banheiro.

Usa-se **Fibonacci** (1, 2, 3, 5, 8, 13) porque os intervalos crescem — refletindo que
**quanto maior a tarefa, maior a incerteza da estimativa**. Não faz sentido debater se algo é
"7 ou 8": nesse tamanho, a margem de erro já é maior que a diferença.

> ⚠️ Item de **13 pontos** é um sinal de alerta: significa "grande e incerto demais".
> A regra é **quebrar em histórias menores** antes de aceitá-lo na Sprint.

---

## 1. ÉPICOS

> 📚 **Épico** = história grande demais para uma iteração; agrupa histórias relacionadas.
> Serve para dar visão macro do produto sem se afogar em detalhes.

| ID | Épico | Descrição | Histórias | Pontos |
|---|---|---|---|---|
| **EP-01** | **Identificação e Perfis** | O jogador se identifica e o jogo lembra dele | US-01 a US-04 | 11 |
| **EP-02** | **Aprender a Jogar** | Tutorial que ensina sem constranger | US-05 a US-07 | 13 |
| **EP-03** | **Jogar** | A mecânica central: mover, coletar, desviar | US-08 a US-13 | 28 |
| **EP-04** | **Aprender com o Erro** | O núcleo educativo do produto | US-14 a US-16 | 16 |
| **EP-05** | **Acompanhar meu Progresso** | Placar, ranking e diagnóstico | US-17 a US-20 | 18 |
| **EP-06** | **Usar com Conforto** | Acessibilidade e multiplataforma | US-21 a US-24 | 21 |
| **EP-07** | **Controlar meus Dados** | Privacidade e transparência | US-25, US-26 | 5 |
| | | | **26 histórias** | **112 pts** |

---

## 2. HISTÓRIAS DE USUÁRIO

### 🧑 EP-01 — Identificação e Perfis

#### `US-01` — Criar meu perfil
> **Como** Marlene (63 anos, primeira vez no jogo),
> **quero** informar um apelido meu,
> **para que** o jogo me reconheça e guarde os meus resultados separados dos do meu marido.

| Prior. | Pontos | Requisitos | Pacote EAP |
|---|---|---|---|
| 🔴 MUST | 3 | RF-01, RF-05 | 1.4.6.2 |

**Critérios de aceitação (Gherkin):**
```gherkin
Cenário: Criar perfil com apelido válido
  Dado que estou na tela inicial
  Quando digito "Marlene" no campo de apelido
  E clico em "Começar"
  Então o jogo cria meu perfil
  E exibe "Olá, Marlene!"

Cenário: Apelido vazio
  Dado que estou na tela inicial
  Quando clico em "Começar" sem digitar nada
  Então vejo a mensagem "Escreva um apelido para começar"
  E a mensagem tem fonte de pelo menos 24px

Cenário: Apelido já existente
  Dado que já existe o perfil "Marlene"
  Quando tento criar outro perfil com "Marlene"
  Então vejo "Este apelido já está sendo usado. Escolha outro."
```

#### `US-02` — Escolher meu perfil existente
> **Como** Marlene (que já jogou antes),
> **quero** clicar no meu apelido em vez de digitar de novo,
> **para que** eu não precise lembrar como escrevi e não erre.

| Prior. | Pontos | Requisitos | Pacote EAP |
|---|---|---|---|
| 🔴 MUST | 3 | RF-03 | 1.4.6.2 |

```gherkin
Cenário: Selecionar perfil existente
  Dado que existem os perfis "Marlene" e "Antônio"
  Quando abro o jogo
  Então vejo os dois apelidos em botões
  E cada botão tem pelo menos 48x48 pixels
  Quando clico em "Marlene"
  Então entro no jogo com o perfil da Marlene
```

#### `US-03` — Trocar de jogador
> **Como** Antônio (que divide o computador com a esposa),
> **quero** trocar de jogador sem fechar o jogo,
> **para que** cada um tenha sua pontuação.

| Prior. | Pontos | Requisitos |
|---|---|---|
| 🟠 SHOULD | 2 | RF-04 |

#### `US-04` — Ter meus dados separados
> **Como** Antônio,
> **quero** que meus resultados não se misturem com os da minha esposa,
> **para que** eu veja a minha evolução de verdade.

| Prior. | Pontos | Requisitos |
|---|---|---|
| 🔴 MUST | 3 | RF-02, RF-38 |

---

### 🎓 EP-02 — Aprender a Jogar

#### `US-05` — Aprender o controle na prática
> **Como** Marlene (que nunca jogou nada no computador),
> **quero** que o jogo me mostre como andar antes de tudo,
> **para que** eu não fique perdida sem saber o que fazer.

| Prior. | Pontos | Requisitos |
|---|---|---|
| 🔴 MUST | 5 | RF-06, RF-07 |

```gherkin
Cenário: Tutorial na primeira vez
  Dado que criei meu perfil agora
  Quando entro no jogo pela primeira vez
  Então o tutorial começa automaticamente
  E a primeira instrução é sobre como mover o personagem
  E nenhum texto sobre golpes aparece antes de eu conseguir mover
```

#### `US-06` — Conhecer os 5 sinais
> **Como** Marlene,
> **quero** que o jogo me ensine os sinais de golpe um por vez,
> **para que** eu consiga guardar na cabeça.

| Prior. | Pontos | Requisitos |
|---|---|---|
| 🔴 MUST | 5 | RF-08 |

#### `US-07` — Pular o tutorial
> **Como** Antônio (que já sabe usar computador),
> **quero** pular o tutorial,
> **para que** eu não perca tempo com o que já sei.

| Prior. | Pontos | Requisitos |
|---|---|---|
| 🔴 MUST | 3 | RF-09 |

```gherkin
Cenário: Botão de pular sempre visível
  Dado que o tutorial começou
  Então vejo o botão "Pular tutorial" desde o primeiro segundo
  Quando clico em "Pular tutorial"
  Então vou direto para a escolha de fase
```

> 🔥 **US-05 e US-07 são o conflito Marlene × Antônio** identificado na matriz de personas.
> As duas histórias coexistem: **tutorial completo + botão de pular**. Nenhuma persona foi
> sacrificada. Repare que a solução **não foi negociada em reunião** — ela caiu da matriz.

---

### 🎮 EP-03 — Jogar

#### `US-08` — Mover o personagem pelo teclado
> **Como** Antônio (jogando no computador),
> **quero** mover com as setas ou com WASD,
> **para que** eu use o controle que já conheço.

| Prior. | Pontos | Requisitos | ⚠️ |
|---|---|---|---|
| 🔴 MUST | 5 | RF-11, RF-12, RF-14, RF-15 | **Objetivo Específico 7 da ementa** |

#### `US-09` — Mover o personagem pelo toque
> **Como** Marlene (que usa celular em 95% do tempo),
> **quero** mover com os dedos na tela,
> **para que** eu possa jogar no aparelho que eu realmente uso.

| Prior. | Pontos | Requisitos |
|---|---|---|
| 🔴 MUST | 5 | RF-13, RNF-05 |

#### `US-10` — Ver as mensagens chegando
> **Como** jogador,
> **quero** ver mensagens aparecendo na tela,
> **para que** eu decida quais pegar e quais evitar.

| Prior. | Pontos | Requisitos |
|---|---|---|
| 🔴 MUST | 5 | RF-17, RF-18, RF-19 |

#### `US-11` — Coletar mensagens legítimas
> **Como** jogador,
> **quero** ganhar pontos ao encostar numa mensagem verdadeira,
> **para que** eu seja recompensado por reconhecer o que é seguro.

| Prior. | Pontos | Requisitos | ⚠️ |
|---|---|---|---|
| 🔴 MUST | 5 | RF-20, RF-21, RF-23 | **Objetivo Específico 9** |

```gherkin
Cenário: Coletar mensagem legítima
  Dado que estou jogando a Fase 1
  E há uma mensagem legítima na tela
  Quando encosto nela com meu personagem
  Então minha pontuação aumenta
  E a mensagem some da tela
  E ouço o som de acerto
  E a mesma colisão não é contada duas vezes
```

#### `US-12` — Ver o personagem andando
> **Como** jogador,
> **quero** ver o personagem animado ao andar,
> **para que** o jogo pareça vivo e eu entenda para onde estou indo.

| Prior. | Pontos | Requisitos | ⚠️ |
|---|---|---|---|
| 🔴 MUST | 5 | RF-52 | **Objetivos Específicos 6 e 8** |

#### `US-13` — Acompanhar a partida
> **Como** jogador,
> **quero** ver meus pontos, minhas vidas e o tempo restante,
> **para que** eu saiba como estou indo.

| Prior. | Pontos | Requisitos |
|---|---|---|
| 🔴 MUST | 3 | RF-34, RF-36, RF-33 |

---

### 📖 EP-04 — Aprender com o Erro

#### `US-14` — Entender por que errei
> **Como** Marlene,
> **quero** que o jogo me explique **qual era o sinal** quando eu pego um golpe,
> **para que** eu aprenda a reconhecer da próxima vez — inclusive na vida real.

| Prior. | Pontos | Requisitos | ⭐ |
|---|---|---|---|
| 🔴 MUST | 8 | RF-25, RF-26, RF-27 | **História mais importante do produto** |

```gherkin
Cenário: Cartão educativo ao errar
  Dado que estou jogando
  E há uma mensagem de golpe do tipo "urgência artificial"
  Quando encosto nela
  Então o jogo pausa em até 300ms
  E vejo um cartão explicando "Esta era falsa. O sinal era: pressa demais"
  E o texto tem pelo menos 24px
  E consigo fechar o cartão com uma tecla ou com um toque
  E NÃO ouço som agressivo
  E NÃO vejo tela vermelha de punição
```

> 🎯 **Por que esta é a história mais importante de todas as 26:**
> se eu tirar `US-14`, o produto vira **um joguinho de coletar caixinhas** — mantém 100% da
> mecânica e perde 100% do propósito. Todas as outras histórias existem para que esta funcione.
>
> 📚 **Lição de PO:** todo produto tem **uma** história que carrega o propósito. Descubra qual é
> a sua, e proteja-a de qualquer corte de escopo. É a última coisa a sair, nunca a primeira.

#### `US-15` — Não me sentir burro ao errar
> **Como** Marlene (que tem medo de errar),
> **quero** que o jogo me corrija com calma,
> **para que** eu não desista de jogar nem me sinta incapaz.

| Prior. | Pontos | Requisitos |
|---|---|---|
| 🔴 MUST | 3 | RF-28, RNF-13 |

#### `US-16` — Ver golpes parecidos com os de verdade
> **Como** Antônio (que recebe golpes todo dia),
> **quero** que as mensagens do jogo pareçam as que eu recebo,
> **para que** o treino sirva na vida real.

| Prior. | Pontos | Requisitos |
|---|---|---|
| 🔴 MUST | 5 | RF-29, RF-30 |

---

### 🏆 EP-05 — Acompanhar meu Progresso

#### `US-17` — Ver minha pontuação no fim
| Prior. | Pontos | Requisitos |
|---|---|---|
| 🔴 MUST | 3 | RF-35, RF-53 |

> **Como** jogador, **quero** ver quanto fiz ao terminar, **para que** eu saiba se fui bem.

#### `US-18` — Ver o ranking
> **Como** Antônio (competitivo),
> **quero** ver as 5 melhores pontuações,
> **para que** eu tente bater o recorde.

| Prior. | Pontos | Requisitos |
|---|---|---|
| 🔴 MUST | 5 | RF-40, RF-41 |

#### `US-19` — Não perder meus resultados
> **Como** Marlene,
> **quero** que meus resultados continuem lá quando eu voltar amanhã,
> **para que** eu veja que estou melhorando.

| Prior. | Pontos | Requisitos |
|---|---|---|
| 🔴 MUST | 5 | RF-38, RF-39, RF-41, RF-44 |

#### `US-20` — Saber onde eu erro mais
> **Como** Antônio (que se acha esperto e caiu num golpe),
> **quero** ver em que tipo de golpe eu erro mais,
> **para que** eu preste atenção justamente onde sou fraco.

| Prior. | Pontos | Requisitos | ⭐ |
|---|---|---|---|
| 🟠 SHOULD | 5 | RF-42, RF-43 | **História mais inovadora do produto** |

```gherkin
Cenário: Diagnóstico após várias partidas
  Dado que joguei 5 partidas
  E errei 4 golpes do tipo "urgência artificial"
  E acertei todos os do tipo "link estranho"
  Quando acesso "Meu Desempenho"
  Então vejo "Você reconhece bem: links estranhos"
  E vejo "Preste mais atenção em: pedidos urgentes"
```

---

### ♿ EP-06 — Usar com Conforto

#### `US-21` — Enxergar tudo com clareza
> **Como** Marlene (63 anos, presbiopia),
> **quero** letras grandes e cores bem contrastadas,
> **para que** eu consiga ler sem forçar a vista nem pedir ajuda.

| Prior. | Pontos | Requisitos |
|---|---|---|
| 🔴 MUST | 8 | RNF-01 a RNF-04, RNF-07 |

#### `US-22` — Distinguir golpe de mensagem boa mesmo sendo daltônico
> **Como** jogador daltônico (8% dos homens),
> **quero** distinguir golpe de mensagem legítima por outra coisa além da cor,
> **para que** eu consiga jogar.

| Prior. | Pontos | Requisitos |
|---|---|---|
| 🔴 MUST | 5 | RNF-06 |

#### `US-23` — Jogar no celular
| Prior. | Pontos | Requisitos |
|---|---|---|
| 🔴 MUST | 5 | RNF-21, RNF-24 |

#### `US-24` — Jogar no meu ritmo
> **Como** Marlene (reflexos mais lentos),
> **quero** que o jogo não me apresse,
> **para que** eu tenha tempo de pensar antes de agir.

| Prior. | Pontos | Requisitos |
|---|---|---|
| 🔴 MUST | 3 | RNF-10, RF-37 |

---

### 🔒 EP-07 — Controlar meus Dados

#### `US-25` — Saber que meus dados estão seguros
> **Como** Marlene (que está aprendendo justamente sobre proteção de dados),
> **quero** que o jogo me diga claramente o que ele guarda,
> **para que** eu confie nele.

| Prior. | Pontos | Requisitos |
|---|---|---|
| 🔴 MUST | 2 | RF-45, RF-47, RF-48 |

#### `US-26` — Apagar meus dados quando eu quiser
| Prior. | Pontos | Requisitos |
|---|---|---|
| 🔴 MUST | 3 | RF-46, RNF-29 |

> 🎯 **Ironia produtiva:** um jogo que ensina *"cuidado com quem pede seus dados"* precisa ser
> **irrepreensível** no tratamento dos dados de quem joga. `US-25` e `US-26` não são
> funcionalidades: são **coerência**. E, num produto educativo, coerência **é** parte do conteúdo.

---

## 3. PRIORIZAÇÃO MoSCoW E CAPACIDADE

| Prioridade | Histórias | Pontos | % dos pontos |
|---|---|---|---|
| 🔴 **MUST** | 24 | 105 | 93,8% |
| 🟠 **SHOULD** | 2 (US-03, US-20) | 7 | 6,2% |
| 🟡 COULD | 0 | 0 | 0% |
| **Total** | **26** | **112** | 100% |

### 3.1. Verificação de capacidade

```
   Esforço total de desenvolvimento (EAP 1.4) ......... 40 h
   Pontos totais do backlog .......................... 112 pts
   Velocidade implícita .............................. 112 ÷ 40 = 2,8 pts/hora

   Apenas MUST (105 pts) ............................. ≈ 37,5 h  ✅ cabe, com 2,5 h de margem
   MUST + SHOULD (112 pts) ........................... ≈ 40,0 h  ⚠️ consome 100% da capacidade
```

> ⚠️ **Conclusão `[PO]`:** o escopo `MUST` cabe com **4h de margem**. `MUST + SHOULD` consome
> **exatamente** a capacidade, sem folga alguma.
>
> **Isso confirma numericamente a decisão pré-comprometida do cronograma:** no marco M4, se o
> SPI ficar abaixo de 0,90, cortam-se as **2 histórias `SHOULD` — US-03 e US-20 (7 pontos ≈ 2,5 h)** —
> e, se ainda for insuficiente, o requisito **RF-31** (fases 2 e 3, ≈ 6 h de conteúdo e
> desenvolvimento), que é a válvula de escape principal. Total recuperável: **≈ 8,5 h**.
>
> 📌 Note que a mesma conclusão apareceu por **três caminhos independentes**: pelo cronograma
> (§3.2), pelos requisitos (RF §3) e agora pelo backlog. **Quando três análises independentes
> convergem, a conclusão é sólida.** Isso se chama triangulação, e é o mais próximo de certeza
> que um plano consegue chegar.

---

## 4. ORDEM DE EXECUÇÃO (sequenciada por dependência e valor)

| Ordem | História | Semana | Por que nesta posição |
|---|---|---|---|
| 1 | US-08 Mover (teclado) | S5–S6 | Base de tudo; sem movimento não há jogo |
| 2 | US-12 Animação | S7 | Dá vida ao que já se move |
| 3 | US-10 Mensagens | S7 | Dá o que coletar |
| 4 | US-11 Coletar | S8 | **Fecha o primeiro ciclo jogável** |
| 5 | US-13 HUD | S8 | Dá retorno visual |
| 6 | **US-14 Cartão educativo** | S8 | ⭐ **É o propósito do produto** |
| 7 | US-15 Erro sem punição | S8 | Complementa US-14 |
| 8 | US-19 Persistir | S8 | Base de US-01 e US-18 |
| 9 | US-01/02/04 Perfis | S9 | Depende da persistência |
| 10 | US-05/06/07 Tutorial | S9 | Depende do jogo funcionando |
| 11 | US-09 Toque | S9 | Multiplataforma |
| 12 | US-21/22/23/24 Acessibilidade | S10 | Transversal, aplicada ao que existe |
| 13 | US-17/18 Placar e ranking | S10 | |
| 14 | US-25/26 Privacidade | S10 | |
| 15 | US-16 Conteúdo realista | S7 (paralelo) | Independente do código |
| 16 | 🟠 US-03 e US-20 (histórias `SHOULD`) + RF-31 (fases 2 e 3) | S10–S11 | **Somente se houver folga medida em M4** |

> 📚 **Repare na ordem: US-14 (o cartão educativo) é a 6ª a ser feita, não a última.**
> A tentação natural é deixar "o conteúdo" para o fim e fazer "a parte técnica" primeiro.
> Isso é exatamente o que faz projetos entregarem a mecânica sem a alma.
>
> 🎯 **Regra: o que define o propósito do produto entra CEDO.** Se sobrar pouco tempo, é melhor
> ter um jogo feio com o cartão educativo funcionando do que um jogo bonito que não ensina nada.

---
*Backlog do Produto · v1.0 · Pacotes EAP 1.2.3.1 e 1.2.3.2*
