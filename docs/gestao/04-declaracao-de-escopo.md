# DECLARAÇÃO DO ESCOPO DO PROJETO
## *Project Scope Statement*

| Campo | Valor |
|---|---|
| **Projeto** | GWM-2026.2 — Vigilante Digital |
| **Versão** | 1.0 |
| **Data** | 08/09/2026 |
| **Autor** | 🎩 `[PM]` |
| **Área PMBOK** | 2 — Gerenciamento do Escopo · Processo 5.3 *Definir o Escopo* |
| **Entradas** | TAP v1.0 · Ata E01 · Business Case v1.1 |
| **Saídas** | Base para a EAP (processo 5.4) |
| **Status** | ✅ Aprovado em 08/09/2026 |

---

## 📚 AULA — TAP × Declaração de Escopo: qual a diferença?

Esta é a dúvida mais comum de quem estuda PMBOK. A resposta é simples:

| | **TAP** | **Declaração de Escopo** |
|---|---|---|
| Emitido por | Patrocinador | Gerente do Projeto |
| Nível de detalhe | Alto nível ("o quê") | Detalhado ("exatamente o quê") |
| Autoriza? | ✅ Sim, é o que dá existência ao projeto | ❌ Não, detalha o que já foi autorizado |
| Muda com frequência? | Raramente (é a certidão de nascimento) | Sim, é refinado progressivamente |
| Exemplo de conteúdo | "Um jogo que ensina sobre golpes digitais" | "3 tipos de golpe, 20 mensagens, 3 vidas, 90s por rodada, ranking top 5 local" |

> 🧠 **Analogia:** o TAP é a **certidão de nascimento** (existe, tem nome, tem data).
> A Declaração de Escopo é o **RG com todos os dados** (altura, filiação, características).

### Por que este documento é o mais importante do planejamento?

Porque ele contém a frase que salva projetos:

> **"Está fora do escopo."**

Todo projeto que morre, morre por escopo mal definido. Não por falta de talento técnico.
A Declaração de Escopo é onde você **escreve o "não" antes de precisar dele** — porque dizer
"não" no meio do projeto, sem documento, é conflito pessoal. Dizer "não" apontando um documento
aprovado é **processo**.

### As 6 seções obrigatórias (PMBOK):

1. Descrição do escopo do **produto**
2. **Entregas** do projeto
3. **Critérios de aceitação**
4. **Exclusões** (o que NÃO será feito) ← *a seção que quase ninguém escreve e é a mais valiosa*
5. Restrições
6. Premissas

---

## 1. DESCRIÇÃO DO ESCOPO DO PRODUTO

### 1.1. Declaração do produto

**"Vigilante Digital"** é um jogo eletrônico 2D para navegador web, do gênero **coletor top-down**
(visão superior), com finalidade **educativa e de intervenção social**, destinado a adultos e
idosos com **50 anos ou mais**, cujo propósito é desenvolver a capacidade de **reconhecer golpes
digitais** (phishing, fraudes por mensagem, fake news) por meio de prática lúdica repetida.

### 1.2. Conceito de jogo (*game concept*)

| Elemento | Definição |
|---|---|
| **Ambientação** | "Cidade Digital" — cenário estilizado que representa o ambiente online (caixa de mensagens) |
| **Avatar do jogador** | Personagem simples, animado em 4 direções, controlado pelo jogador |
| **Objetivo do jogador** | Coletar mensagens legítimas e **evitar** mensagens fraudulentas, dentro de um tempo limite |
| **Condição de vitória** | Sobreviver ao tempo da rodada com ≥ 1 vida e atingir a pontuação mínima do nível |
| **Condição de derrota** | Perder as 3 vidas antes do fim do tempo |
| **Feedback educativo** | Ao colidir com um golpe: pausa breve + cartão explicativo com **o sinal de alerta** daquele golpe |
| **Progressão** | Aumento gradual de velocidade e de proporção de golpes por nível |
| **Recompensa** | Pontuação, ranking local (top 5) e desbloqueio de fichas na "Enciclopédia de Golpes" |

### 1.3. Núcleo educativo — os 5 sinais de alerta ensinados

> 📚 **Nota `[PO]`:** o conteúdo educativo **não pode ser genérico**. Um jogo que diz "cuidado com
> golpes" não ensina nada. Um jogo que ensina **5 sinais concretos e memorizáveis** muda
> comportamento. Menos conteúdo, mais retenção. Isso é decisão de produto, não de programação.

| # | Sinal de alerta | Exemplo no jogo |
|---|---|---|
| S1 | **Urgência artificial** | "SUA CONTA SERÁ BLOQUEADA EM 2 HORAS!" |
| S2 | **Pedido de senha, código ou PIN** | "Confirme seu código de 6 dígitos" |
| S3 | **Vantagem boa demais** | "Você ganhou R$ 5.000! Clique aqui" |
| S4 | **Link estranho ou encurtado** | `bit.ly/banc0-brasil` |
| S5 | **Remetente que não confere** | "Banco do Brasil" vindo de `@gmail.com` |

### 1.4. Personagem e ambientação (alto nível)

Definição visual detalhada será elaborada na **Entrevista 02 (Funcional/UX)** e registrada em
`analise/prototipos/`.

---

## 2. ENTREGAS DO PROJETO (*deliverables*)

> 📚 **Regra:** entrega é **substantivo**, nunca verbo. "Protótipo funcional" é entrega.
> "Desenvolver o jogo" é atividade. A EAP é feita de **entregas**, não de atividades — este é
> o erro nº 1 na construção de EAP.

### 2.1. Entregas contratuais (exigidas pela UNISUAM)

| ID | Entrega | Critério de conclusão | Marco |
|---|---|---|---|
| **E1** | Protótipo funcional do jogo | Executável em navegador, todos os `MUST` implementados | M5 / M8 |
| **E2** | Relatório Final com evidências | Modelo institucional, com fotos e vídeos | M9 |
| **E6** | Apresentação/demonstração ao vivo | Demo executada em 05/12 sem falha bloqueante | M8 |

### 2.2. Entregas de gestão (Business Case ON-4)

| ID | Entrega | Conteúdo |
|---|---|---|
| **E3.1** | Documentos de Iniciação | Business Case, Registro de Stakeholders, TAP |
| **E3.2** | Documentos de Planejamento | Declaração de Escopo, EAP, Dicionário, Cronograma, e os 9 planos auxiliares |
| **E3.3** | Documentos de Monitoramento | Relatórios de status, log de mudanças, burndown |
| **E3.4** | Documentos de Encerramento | Termo de Encerramento, Lições Aprendidas |

### 2.3. Entregas de análise (Business Case ON-4)

| ID | Entrega | Conteúdo |
|---|---|---|
| **E4.1** | Elicitação | Roteiros e atas das entrevistas E01, E02, E03 |
| **E4.2** | Especificação de Requisitos | RF, RNF, Personas, Matriz de Rastreabilidade |
| **E4.3** | Modelagem UML | Casos de Uso, Classes, Sequência, Atividades, Estados, Componentes, Implantação |
| **E4.4** | Modelagem de Dados | Conceitual, Lógico, Físico, DER, Normalização, Dicionário de Dados, DDL SQL |
| **E4.5** | Regras de Negócio | Catálogo, Tabelas de Decisão, BPMN |
| **E4.6** | Backlog do Produto | Épicos, Histórias de Usuário, Critérios de Aceitação |

### 2.4. Entrega de portfólio

| ID | Entrega | Critério |
|---|---|---|
| **E5** | Repositório Git | Histórico completo de commits, ≥ 30 documentos, README de navegação |

---

## 3. CRITÉRIOS DE ACEITAÇÃO

> 📚 **Aula — a regra dos critérios de aceitação:**
> Um critério de aceitação precisa ser **VERIFICÁVEL POR UM TERCEIRO SEM CONVERSAR COM VOCÊ**.
>
> | ❌ Ruim | ✅ Bom |
> |---|---|
> | "O jogo deve ser intuitivo" | "Um usuário 50+ sem instrução verbal completa a 1ª rodada em ≤ 3 min" |
> | "Deve ser rápido" | "Carrega em ≤ 3s em conexão 4G (≈5 Mbps)" |
> | "Deve ser acessível" | "Contraste ≥ 4.5:1 medido no WebAIM Contrast Checker em 100% dos textos" |
>
> Adjetivo não é critério. **Número é critério.** Se você não consegue medir, não consegue aceitar
> — e se não consegue aceitar, o projeto nunca termina. Ele só é abandonado.

### 3.1. Critérios de aceitação do PRODUTO (E1)

| ID | Critério | Como verificar | Prioridade |
|---|---|---|---|
| CA-01 | O jogo executa em Chrome, Firefox e Edge (últimas 2 versões) sem erro no console | Abrir DevTools e verificar console limpo | MUST |
| CA-02 | O avatar se move nas 4 direções com setas **e** com WASD | Teste manual no desktop | MUST |
| CA-03 | O avatar se move nas 4 direções por D-pad tátil em tela ≤ 480px | Teste em celular real ou emulador | MUST |
| CA-04 | A colisão avatar × mensagem é detectada corretamente em 100% de 20 tentativas | Teste manual roteirizado | MUST |
| CA-05 | Coletar mensagem legítima aumenta a pontuação; colidir com golpe reduz 1 vida | Teste manual | MUST |
| CA-06 | Ao colidir com golpe, o jogo exibe o **sinal de alerta** correspondente (S1–S5) | Teste manual dos 5 tipos | MUST |
| CA-07 | Existem no mínimo **20 mensagens** distintas no banco de conteúdo (≥10 golpes, ≥10 legítimas) | Contagem no arquivo de dados | MUST |
| CA-08 | A rodada tem tempo limite e o jogo termina em vitória ou derrota | Teste manual | MUST |
| CA-09 | O tutorial é exibido automaticamente na primeira execução | Limpar `localStorage` e abrir | MUST |
| CA-10 | O ranking local (top 5) persiste após fechar e reabrir o navegador | Teste manual | MUST |
| CA-11 | Há efeito sonoro distinto para acerto e para erro | Teste auditivo | MUST |
| CA-12 | O avatar é animado por spritesheet (não é figura estática) | Inspeção visual + código | MUST |
| CA-13 | Todo texto tem contraste ≥ 4.5:1 | WebAIM Contrast Checker | MUST |
| CA-14 | Fonte do corpo ≥ 18px; textos-chave ≥ 24px | Inspeção no DevTools | MUST |
| CA-15 | Alvos táteis ≥ 48×48 px | Inspeção no DevTools | MUST |
| CA-16 | Golpe × legítima é distinguível **sem depender de cor** (ícone + forma + texto) | Simular daltonismo no DevTools | MUST |
| CA-17 | Carregamento completo em ≤ 3s em conexão de 5 Mbps | DevTools → Network → throttling | MUST |
| CA-18 | Um usuário 50+ conclui a 1ª rodada em ≤ 3 min sem instrução verbal | Sessão de teste (M6) | MUST |
| ~~CA-19~~ | ~~O jogo tem ≥ 3 níveis de dificuldade progressiva~~ | ✂️ **REMOVIDO por SM-003** — superado por DEC-12 (3 fases temáticas) | — |
| ~~CA-20~~ | ~~Existe tela "Enciclopédia de Golpes" consultável~~ | ✂️ **REMOVIDO por SM-003** — redundante com a tela de diagnóstico (DEC-18b) | — |
| CA-21 | O jogo suporta múltiplos perfis de jogador no mesmo navegador | Criar 2 apelidos e verificar rankings independentes | MUST |
| CA-22 | O histórico de partidas é persistido e limitado às últimas 50 por jogador | Jogar 3 partidas e verificar registros; testar limite | MUST |
| CA-23 | A tela de diagnóstico mostra acertos e erros por sinal (S1–S5) do jogador | Jogar e conferir contagem | SHOULD |
| CA-24 | Existe botão "Apagar meus dados" com confirmação, e aviso de privacidade visível | Apagar e verificar `localStorage` vazio | MUST |

### 3.2. Critérios de aceitação da DOCUMENTAÇÃO (E2–E5)

| ID | Critério | Como verificar |
|---|---|---|
| CA-D1 | Relatório Final segue o modelo institucional e é anexado com o título "Relatório do aluno - Ronivaldo Domingues de Andrade" | Conferência na plataforma |
| CA-D2 | Relatório contém evidências visuais (≥ 5 imagens + ≥ 1 vídeo) | Contagem |
| CA-D3 | Existem ≥ 30 documentos versionados em `docs/` | `find docs -name "*.md" \| wc -l` |
| CA-D4 | Todo requisito rastreia até uma entrevista ou à proposta original | Matriz de Rastreabilidade completa |
| CA-D5 | Existem os 7 diagramas UML previstos | Conferência da pasta `uml/` |
| CA-D6 | Modelagem de dados cobre os 3 níveis (conceitual, lógico, físico) + DDL | Conferência da pasta `dados/` |

---

## 4. 🚫 EXCLUSÕES EXPLÍCITAS DO ESCOPO

> 🔥 **ESTA É A SEÇÃO MAIS IMPORTANTE DO DOCUMENTO.**
>
> Quase nenhum PM júnior escreve exclusões — e é justamente por isso que quase todo projeto júnior
> atrasa. Quando você **não** escreve o que está fora, o cliente presume que está dentro. E ele
> não está sendo desonesto: ele está preenchendo o silêncio.
>
> **Escrever a exclusão não é ser negativo. É ser claro.** E clareza no início evita conflito no fim.

| ID | O que está FORA | Por quê | Se for pedido depois |
|---|---|---|---|
| EX-01 | Backend, API ou servidor | Restrição RE-03; PR-06 confirmada em E01 | Solicitação de Mudança + reavaliação de prazo |
| EX-02 | Banco de dados **implantado** (a modelagem É entregue, a implantação não) | Escopo pedagógico; +40h | Idem |
| EX-03 | Cadastro de usuário com login e senha | Sem backend, seria falso; e coletaria dado pessoal sem base legal | Idem |
| EX-04 | Ranking global / online | Depende de backend (EX-01) | Idem |
| EX-05 | Multiplayer | Fora do escopo pedagógico e de prazo | Rejeitar |
| EX-06 | Aplicativo nativo (Android/iOS) ou publicação em loja | RE-03 exige web | Rejeitar |
| EX-07 | Gráficos 3D, física realista, IA de inimigos | Fora do gênero definido (DEC-03) | Rejeitar |
| EX-08 | Internacionalização (outros idiomas) | Público-alvo é brasileiro | Versão futura |
| EX-09 | Acessibilidade nível AAA, leitor de tela completo, Libras | AA é o compromisso (DEC-08); AAA exigiria auditoria especializada | Versão futura |
| EX-10 | Assets pagos ou de licença restritiva | Orçamento R$ 0,00 (RE-06) | Rejeitar |
| EX-11 | Coleta de dados pessoais (nome real, e-mail, telefone, CPF) | LGPD: sem base legal, sem responsável, sem necessidade. **Apelido local basta.** | **Rejeitar sempre** |
| EX-12 | Analytics, rastreamento de usuário, cookies de terceiros | LGPD + público vulnerável | **Rejeitar sempre** |
| EX-13 | Monetização, anúncios, compras no app | Natureza extensionista/social | Rejeitar |
| EX-14 | Pesquisa acadêmica com amostragem estatística e Comitê de Ética | Escopo de TCC, não de extensão | Fora |
| EX-15 | Manutenção e suporte após 05/12/2026 | Projeto tem fim definido | Novo projeto |
| EX-16 | Registro de software / INPI / publicação de artigo | Não exigido | Fora |

### 4.1. 🔒 Nota especial sobre EX-11 e EX-12 (LGPD)

> 📚 **Aula de responsabilidade profissional:**
> O público-alvo (adultos 50+) é considerado **vulnerável** no contexto de golpes digitais.
> Um jogo que ensina "não forneça seus dados" e **simultaneamente coleta dados** é
> contraditório e eticamente indefensável.
>
> **Decisão `[PO]` registrada:** o jogo coleta **apenas um apelido**, armazenado **exclusivamente
> no navegador do próprio jogador** (`localStorage`), sem transmissão a servidor algum. Não há
> tratamento de dado pessoal na acepção da LGPD (Lei 13.709/2018), pois não há controlador, não
> há transmissão e o dado não sai do dispositivo do titular.
>
> Isto é **privacy by design** — Art. 46 da LGPD — e será documentado no Plano de Qualidade.
> **Registre isso na sua carreira:** o melhor jeito de estar em conformidade com a LGPD é
> **não coletar o dado**. Dado que você não tem é dado que você não vaza.

---

## 5. RESTRIÇÕES

*(Herdadas integralmente do TAP §8 — RE-01 a RE-11. Sem alterações nesta versão.)*

### 5.1. Restrição adicional identificada nesta fase

| ID | Restrição | Origem |
|---|---|---|
| **RE-12** | O conteúdo educativo (golpes exibidos) deve ser **realista, porém fictício** — não pode reproduzir marca, logotipo ou identidade visual de instituição real | Risco jurídico de uso indevido de marca + risco de o jogo ser confundido com material oficial |

---

## 6. PREMISSAS

*(Herdadas do TAP §7 — PR-01 a PR-10.)*

### 6.1. Premissas adicionais desta fase

| ID | Premissa | Se falsa |
|---|---|---|
| PR-11 | Conteúdo sobre golpes pode ser elaborado a partir de fontes públicas (cartilhas Febraban, gov.br, CERT.br) sem restrição de uso | Necessário produzir conteúdo 100% autoral (+4h) |
| PR-12 | Navegadores-alvo suportam Canvas 2D e `localStorage` sem *polyfill* | Aumento de esforço em compatibilidade |

---

## 7. RASTREABILIDADE — DE ONDE VEIO CADA DECISÃO DESTE DOCUMENTO

> 📚 **Por que esta tabela existe:** para provar que **nada foi inventado**. Se alguém questionar
> "por que o jogo é top-down?", a resposta não é "porque eu achei melhor" — é
> *"Ata E01, resposta C1, decisão DEC-03"*. Rastreabilidade é o que transforma opinião em decisão.

| Decisão neste documento | Origem | Rastreável em |
|---|---|---|
| Gênero coletor top-down | Resposta C1 | DEC-03 / Ata E01 |
| Público 50+ | Resposta B2 | DEC-02 / Ata E01 |
| Tema golpes digitais | Resposta B1 | DEC-02 / Ata E01 |
| `localStorage` + modelagem completa | Resposta C2 | DEC-04 / Ata E01 |
| Desktop + mobile | Resposta B3 | DEC-05 / Ata E01 |
| JS puro sem engine | Resposta D1 | DEC-06 / Ata E01 |
| Apresentação ao vivo | Resposta E1 | DEC-07 / Ata E01 |
| WCAG 2.1 AA | Derivado de B2 | DEC-08 / Ata E01 §2.5 |
| MoSCoW + congelamento M4 | Derivado da análise de esforço | DEC-09 / Ata E01 §2.3 |
| 5 sinais de alerta (S1–S5) | Decisão `[PO]` desta fase | Declaração de Escopo §1.3 |
| Exclusões LGPD (EX-11/12) | Decisão `[PO]` desta fase | Declaração de Escopo §4.1 |
| RE-12 (marcas fictícias) | Decisão `[PM]` desta fase | Declaração de Escopo §5.1 |
| Objetivos Específicos 1–10 atendidos | Proposta original | TAP §4.3 |

---

## 8. APROVAÇÃO

| Papel | Nome | Assinatura | Data |
|---|---|---|---|
| Gerente do Projeto | Ronivaldo D. de Andrade | ☑ Elaborado | 08/09/2026 |
| Patrocinador | Ronivaldo D. de Andrade | ☑ Aprovado | 08/09/2026 |

Aprovado pelo próprio autor, que é também o patrocinador: o projeto é de aprendizado em gerenciamento, planejado e aprovado pela mesma pessoa.

> 🔒 Após a aprovação, este documento torna-se a **LINHA DE BASE DO ESCOPO (*scope baseline*)**,
> junto com a EAP e o Dicionário da EAP. A partir daí, qualquer alteração só ocorre via
> **Solicitação de Mudança formal** (documento 16).

---

## 9. HISTÓRICO DE REVISÕES

| Versão | Data | Alteração |
|---|---|---|
| 1.0 | 08/09/2026 | Emissão inicial a partir do TAP v1.0 e da Ata E01 |

---
*Declaração de Escopo · GWM-2026.2 · Documento controlado*
