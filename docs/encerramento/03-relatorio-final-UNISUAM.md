# RELATÓRIO FINAL — PROJETO DE EXTENSÃO
## Guia de preenchimento e conteúdo-base

| Campo | Valor |
|---|---|
| **Projeto** | GWM-2026.2 — Vigilante Digital |
| **Versão** | 1.0 (modelo) |
| **Autor** | 🎩 `[PM]` |
| **Pacote EAP** | 1.6.1 |
| **Destinatário** | Setor de Extensão UNISUAM (ST-05) e Avaliador (ST-10) |
| **⚠️ Restrição** | **RE-08** — deve seguir o modelo institucional e ser anexado com o título exato |

---

## 📚 AULA — O relatório NÃO é um resumo do que você fez. É uma PRESTAÇÃO DE CONTAS.

| ❌ Relatório fraco | ✅ Relatório forte |
|---|---|
| *"Desenvolvi um jogo em HTML5"* | *"Desenvolvi um jogo web que atende aos 10 objetivos específicos da ementa; veja o mapeamento item a item na tabela 3"* |
| Narra atividades | **Prova cumprimento de objetivos** |
| Texto corrido | Tabelas, evidências, números |
| Evidências no fim, se sobrar | Evidência **atrelada a cada afirmação** |

> 🔥 **Regra de ouro:** o avaliador tem 49 relatórios para ler. **Facilite o trabalho dele.**
> Se ele precisa procurar onde você atendeu ao objetivo 7, você perdeu.
> Se você entrega a tabela pronta, ele confere em 10 segundos e passa para o próximo.
>
> 📚 **Isso não é "esperteza". É respeito pelo tempo de quem avalia** — e é exatamente o mesmo
> princípio que faz um bom relatório executivo funcionar numa empresa.

---

## ⚠️ 1. CHECKLIST DE CONFORMIDADE (fazer ANTES de escrever)

| # | Item | Origem | Feito (02/12/2026) |
|---|---|---|---|
| 1 | Baixar o **modelo oficial** do aluno na plataforma | §1.1 da proposta | ☑ |
| 2 | Preencher **no modelo**, não em documento próprio | RE-08 | ☑ |
| 3 | Título do arquivo **exatamente**: `Relatório do aluno - Ronivaldo Domingues de Andrade` | §1.1 | ☑ |
| 4 | Descrição **detalhada** das atividades | §1.1 | ☑ |
| 5 | **Evidências: fotos e vídeos** | §1.1 | ☑ |
| 6 | Anexar na plataforma | §1.1 | ☑ |
| 7 | 🔴 **CLICAR EM "SALVAR ALTERAÇÕES"** | §1.1 | ☑ |

O relatório entregue está em [`docs/relatorio/`](../relatorio/), em `.docx` e `.pdf`.

> ⚠️ **O item 7 parece trivial e não é.** A proposta institucional **destaca explicitamente**
> essa instrução. Quando um cliente destaca uma instrução operacional simples, ele está te
> contando **onde outras pessoas erraram**. Anexar e não salvar = não entregou.

---

## 2. CONTEÚDO-BASE PARA O RELATÓRIO

*(Adaptar ao formato do modelo institucional. Este é o conteúdo, não o formato.)*

### 2.1. Identificação

| Campo | Valor |
|---|---|
| Aluno | Ronivaldo Domingues de Andrade |
| Projeto de Extensão | Desenvolvimento de Games com HTML5, CSS3 e JavaScript |
| Período | 19/09/2026 a 05/12/2026 |
| Orientador(es) | Leclerc Victer Caitano · Rafael Dias Ribeiro · Rodrigo Otavio do Canto Braga |
| Produto desenvolvido | **Vigilante Digital** — jogo web educativo de letramento digital |

### 2.2. Resumo (o parágrafo mais importante do relatório)

> Desenvolvi, no âmbito do Projeto de Extensão *Desenvolvimento de Games com HTML5, CSS3 e
> JavaScript*, o jogo web **Vigilante Digital**, destinado a adultos e idosos com 50 anos ou mais.
> O jogo ensina, por meio da prática, a reconhecer os cinco sinais mais comuns de golpe digital
> (pressa artificial, pedido de senha, vantagem boa demais, link estranho e remetente que não
> confere). Foi construído exclusivamente com HTML5, CSS3, JavaScript puro e Canvas 2D, conforme
> a ementa, e atende ao nível **AA** das diretrizes internacionais de acessibilidade (WCAG 2.1),
> requisito essencial dado o público-alvo. Além do protótipo funcional, o projeto produziu um
> conjunto completo de artefatos de gerenciamento (PMBOK/PMI) e de análise de sistemas (UML,
> modelagem de dados e regras de negócio), versionados em repositório público. O tema atende às
> ODS 4 (Educação de Qualidade), 8 (Trabalho Decente), 9 (Inovação) e 11 (Cidades Sustentáveis),
> e à finalidade de **ação social, letramento digital, inclusão e educação cidadã** declarada no
> Objetivo Geral do projeto.

> 🎯 **Este parágrafo tem 5 elementos, nesta ordem:** o que foi feito · para quem · com o quê
> (conforme a ementa) · com que diferencial · **por que atende ao que foi pedido**.
> É a estrutura de qualquer resumo executivo — vale para relatório acadêmico e para memorando
> de diretoria.

### 2.3. ⭐ Tabela de atendimento aos Objetivos Específicos

> **Esta é a tabela mais importante do relatório.** Ela responde antecipadamente à pergunta
> que o avaliador precisa responder.

| # | Objetivo Específico da ementa | Como foi atendido | Evidência |
|---|---|---|---|
| 1 | Etapas de criação de jogo + VS Code | Ciclo completo documentado, do Business Case ao encerramento; projeto organizado em VS Code | Repositório `docs/` |
| 2 | Estruturar interfaces com HTML5 e CSS3 | `index.html` semântico + CSS responsivo (320px a 1920px) | Código-fonte · print da tela |
| 3 | Formulários e recursos de JavaScript | Formulário de identificação com validação (tamanho, unicidade, sanitização) | Print da tela inicial |
| 4 | Canvas e animação por programação | Todo o jogo renderizado em `<canvas>`, com `requestAnimationFrame` e delta-time | Código · vídeo |
| 5 | Orientação a objetos | 14 classes com padrões Strategy, Facade, Game Loop e State | Diagrama de Classes |
| 6 | Loop de animação e gerenciamento de sprites | Classe `Sprite` com recorte de spritesheet e controle de quadros | Código · vídeo |
| 7 | Captura de eventos do teclado | `InputManager` com `TecladoInput` (setas e WASD) | Vídeo demonstrativo |
| 8 | Spritesheets e áudio | Avatar animado em 4 direções; efeitos sonoros distintos para acerto e erro | Assets · vídeo |
| 9 | Detecção de colisões e ações associadas | Colisão AABB avatar × mensagem, com ação educativa | Código · vídeo |
| 10 | **Protótipo funcional de jogo** | Jogo jogável do início ao fim, testado em 3 navegadores e em celular | **Demo ao vivo em 05/12** |

### 2.4. Atendimento às ODS

| ODS | Como o projeto atende |
|---|---|
| **4 — Educação de Qualidade** | Ensina competência digital crítica a público historicamente excluído do letramento digital |
| **8 — Trabalho Decente** | Formação de competências profissionais (gestão de projetos, análise de sistemas, desenvolvimento) |
| **9 — Indústria, Inovação e Infraestrutura** | Uso de tecnologias web abertas e gratuitas para inovação social |
| **11 — Cidades e Comunidades Sustentáveis** | Comunidade mais protegida contra fraudes digitais; produto gratuito, sem cadastro e sem coleta de dados |

### 2.5. Atividades desenvolvidas (por semana)

| Semana | Data | Atividades | Evidência |
|---|---|---|---|
| S0 | 08–18/09 | Planejamento: Business Case, entrevistas, TAP, EAP, cronograma, planos auxiliares | 45 documentos versionados |
| S1 | 19–25/09 | Aula 1; validação do escopo com o orientador; pesquisa de conteúdo; personas | Ata · print |
| S2 | 26/09–01/10 | Aula 2; requisitos funcionais e não funcionais; modelo conceitual de dados | Documentos |
| S3 | 02–09/10 | Aula 3; matriz de rastreabilidade; modelos lógico e físico de dados | Documentos |
| S4 | 10–16/10 | Aula 4; backlog; casos de uso; diagrama de classes; wireframes | Documentos |
| S5 | 17–23/10 | Aula 5; guia de estilo; assets; estrutura HTML/CSS; Canvas e loop | Print · código |
| S6 | 24–30/10 | Aula 6; congelamento de escopo; `InputManager`; movimento do avatar | Print · vídeo |
| S7 | 31/10–06/11 | Aula 7; sprites; banco de conteúdo; geração de mensagens | Vídeo |
| S8 | 07–13/11 | Aula 8; colisão; cartão educativo; persistência; placar | **Vídeo do vertical slice** |
| S9 | 14–20/11 | Aula 9; tutorial; layout responsivo e D-pad; plano de testes | Vídeo mobile |
| S10 | 21–27/11 | Acessibilidade WCAG; áudio; testes; **teste com usuário 50+** | **Vídeo do teste com usuário** |
| S11 | 28/11–04/12 | Aula 10; correções; relatório final; vídeo de backup | Documentos |
| S12 | 05/12 | **Encerramento e apresentação** | Print da apresentação |

### 2.6. 📸 Evidências (obrigatórias — §1.1)

| # | Tipo | Conteúdo | Semana |
|---|---|---|---|
| 1 | Print | Ambiente de desenvolvimento (VS Code + estrutura do projeto) | S5 |
| 2 | Print | Tela inicial com formulário de identificação | S9 |
| 3 | Print | Jogo em execução no desktop | S8 |
| 4 | Print | Jogo em execução no celular, com D-pad tátil | S9 |
| 5 | Print | **Cartão educativo exibindo um sinal de alerta** | S8 |
| 6 | Print | Tela de diagnóstico por sinal | S10 |
| 7 | Print | Verificação de contraste no WebAIM (evidência de acessibilidade) | S10 |
| 8 | Print | Simulação de daltonismo no DevTools | S10 |
| 9 | Print | Histórico de commits do Git | S11 |
| 10 | **Vídeo** | Partida completa, do início ao fim (2–3 min) | S8 |
| 11 | **Vídeo** | **Sessão de teste com usuário real 50+** *(com autorização)* | S10 |
| 12 | Print | Participação nas aulas remotas | contínuo |

> ⚠️ **Colete as evidências SEMANALMENTE**, conforme o item 9 do relatório de status.
> É a mitigação do risco **R-08**. Print de algo que já aconteceu não existe — não dá para
> fotografar o passado.
>
> ⚠️ **Evidência 11:** obter autorização verbal ou escrita da pessoa antes de gravar,
> e não expor rosto se ela não desejar. **O projeto ensina proteção de dados; precisa ser
> coerente também aqui.**

### 2.7. Resultados alcançados

| Resultado | Métrica |
|---|---|
| Protótipo funcional | ___ de 21 critérios `MUST` atendidos |
| Conteúdo educativo | ___ mensagens · 5 sinais de alerta |
| Acessibilidade | WCAG 2.1 AA — ___ de 13 critérios verificados |
| Teste com usuário real | ___ sessão(ões) · tempo até a 1ª rodada: ___ min |
| **Sinais que o usuário conseguiu nomear após jogar** | ___ de 5 |
| Documentação | ___ documentos versionados |
| Frequência | ___ % |

### 2.8. Dificuldades enfrentadas e soluções

> 🎯 **NÃO omita as dificuldades.** Um relatório sem dificuldade nenhuma parece superficial —
> e todo avaliador experiente sabe que nenhum projeto real transcorre sem problema.
> **Relatar a dificuldade E a solução demonstra maturidade;** omitir demonstra que você não
> percebeu ou não quis contar.

| Dificuldade | Solução adotada | Resultado |
|---|---|---|
| Prazo fixo com margem de apenas 0,6% | Priorização MoSCoW + congelamento de escopo em 24/10 + gatilhos automáticos de corte | |
| Conflito entre requisitos: ementa exige teclado, público usa celular | Camada de abstração de entrada (`InputManager`) atendendo ambos | |
| Público-alvo com limitações visuais e motoras | Adoção de WCAG 2.1 AA como requisito obrigatório, não opcional | |
| Executor acumulando todos os papéis (risco de auto-aceite) | Critérios de aceitação escritos antes da construção + teste com usuário externo + aceite obrigatório do orientador | |
| Inconsistência de data na proposta (Aula 3 em sexta-feira) | Confirmação com o orientador na primeira aula | |

### 2.9. Aprendizados

*(Extrair de `encerramento/02-licoes-aprendidas.md` — usar 3 a 5 lições mais relevantes,
reescritas em linguagem acessível.)*

### 2.10. Conclusão

> O projeto atingiu ___ dos 7 objetivos definidos, entregando um protótipo funcional de jogo web
> educativo em conformidade com a ementa do curso e com as diretrizes de acessibilidade WCAG 2.1
> AA. Além do produto, foi produzido um conjunto completo de documentação de gerenciamento de
> projeto e de análise de sistemas, com ___ documentos versionados, que registram todo o processo
> decisório — da elicitação de requisitos ao encerramento formal. O jogo está publicamente
> acessível em ______________ e pode ser utilizado gratuitamente, sem instalação e sem cadastro,
> por qualquer pessoa que queira aprender a se proteger de golpes digitais.

---

## 3. ROTEIRO DA APRESENTAÇÃO (05/12 — máx. 10 min)

| Tempo | Conteúdo |
|---|---|
| 0:00–1:00 | **O problema:** adultos 50+ são os mais vitimados por golpes digitais. Não existe produto que **treine** — só cartilhas que informam |
| 1:00–2:00 | **A solução:** *Vigilante Digital* — jogo que transforma reconhecer golpe em ação repetida |
| 2:00–5:00 | 🎮 **DEMO AO VIVO:** criar perfil → tutorial → jogar → **colidir de propósito com um golpe para mostrar o cartão educativo** → ver o diagnóstico |
| 5:00–7:00 | **Como atende à ementa:** tabela dos 10 objetivos específicos |
| 7:00–8:30 | **O que aprendi de processo:** EAP, entrevistas, UML, modelagem de dados, riscos |
| 8:30–10:00 | Resultados, teste com usuário real e perguntas |

### 3.1. 🛡️ Plano de contingência da apresentação (R-09)

| Plano | Ação | Requisito que o viabiliza |
|---|---|---|
| **A** | Abrir pela URL do GitHub Pages | — |
| **B** | Abrir `index.html` por duplo clique, offline | **RNF-22, RNF-23** |
| **C** | Exibir o vídeo de backup gravado | Pacote 1.6.3 |

**Preparação obrigatória até 28/11 (M7):**
- [ ] Testar o jogo em **máquina diferente** da de desenvolvimento
- [ ] Gravar o vídeo de backup completo
- [ ] Levar o projeto em pen drive
- [ ] Ensaiar a apresentação cronometrada

> 🎯 **O momento mais importante da demo é o intervalo 2:00–5:00, quando você colide de
> propósito com um golpe.** É ali que o avaliador vê **o propósito do produto**, não só a
> mecânica. Ensaie especificamente esse trecho.

---
*Relatório Final UNISUAM · v1.0 (modelo) · Pacote EAP 1.6.1*
