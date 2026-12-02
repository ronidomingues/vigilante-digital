# ESPECIFICAÇÃO DE REQUISITOS NÃO FUNCIONAIS (RNF)

| Campo | Valor |
|---|---|
| **Produto** | Vigilante Digital |
| **Versão** | 1.0 |
| **Data** | 08/09/2026 |
| **Autor** | 🎩 `[AS]` |
| **Pacote EAP** | 1.2.2.3 |
| **Modelo de qualidade** | ISO/IEC 25010:2011 (SQuaRE) |

---

## 📚 AULA — RNF: onde os projetos morrem em silêncio

### Por que RNF é mais perigoso que RF

Se um **RF** não é atendido, todo mundo percebe: "cadê o botão?".
Se um **RNF** não é atendido, o sistema **funciona** — só que ninguém consegue usar.

```
   RF ausente  →  "falta funcionalidade"  →  visível, cobrado, corrigido
   RNF ausente →  "o sistema é ruim"      →  invisível na especificação,
                                             fatal na adoção
```

> 🔥 **A frase que resume 30 anos de engenharia de software:**
> *"Requisitos funcionais fazem o software existir. Requisitos não funcionais fazem alguém usá-lo."*

**Neste projeto, isso é literal:** um jogo com todos os 53 RF implementados, mas com fonte 12px
e contraste 2:1, é **100% funcional e 0% útil** para a Marlene. Ela não conseguiria ler a tela.

### As 8 características de qualidade (ISO 25010)

| # | Característica | Pergunta |
|---|---|---|
| 1 | Adequação funcional | Faz o que promete? |
| 2 | **Eficiência de desempenho** | É rápido? Consome pouco? |
| 3 | **Compatibilidade** | Funciona com outras coisas? |
| 4 | **Usabilidade** | É fácil de usar? *(inclui acessibilidade)* |
| 5 | Confiabilidade | Falha pouco? Se recupera? |
| 6 | **Segurança** | Protege os dados? |
| 7 | Manutenibilidade | É fácil de modificar? |
| 8 | **Portabilidade** | Roda em outros ambientes? |

### ⚖️ A regra de ouro do RNF

> **Todo RNF precisa de um NÚMERO e de um MÉTODO DE MEDIÇÃO.**
>
> | ❌ | ✅ |
> |---|---|
> | "O jogo deve ser rápido" | "Carrega em ≤3s em conexão de 5 Mbps, medido no DevTools com throttling" |
> | "Deve ser acessível" | "Contraste ≥4.5:1 em 100% dos textos, medido no WebAIM Contrast Checker" |
> | "Deve ser fácil de usar" | "Usuário 50+ conclui a 1ª rodada em ≤3 min sem instrução verbal" |
>
> RNF sem número **não é requisito** — é desejo. E desejo não se testa, logo não se aceita,
> logo não se entrega.

---

## 1. REQUISITOS NÃO FUNCIONAIS

### 🔍 Categoria 1 — USABILIDADE E ACESSIBILIDADE (a mais crítica deste produto)

| ID | Requisito | Métrica | Verificação | Prior. | Origem |
|---|---|---|---|---|---|
| **RNF-01** | Contraste de todo texto contra o fundo | **≥ 4.5:1** | WebAIM Contrast Checker | 🔴 MUST | WCAG 1.4.3 · Marlene |
| **RNF-02** | Contraste de componentes de interface (bordas, ícones) | **≥ 3:1** | WebAIM | 🔴 MUST | WCAG 1.4.11 |
| **RNF-03** | Tamanho da fonte do corpo de texto | **≥ 18 px** | DevTools | 🔴 MUST | Marlene (presbiopia) |
| **RNF-04** | Tamanho da fonte de textos-chave (cartão educativo, instruções) | **≥ 24 px** no computador; **≥ 22 px** em telas de até 480 px, como prevê o Guia de Estilo (o piso de 18 px do RNF-03 vale sempre) | DevTools | 🔴 MUST | Marlene |
| **RNF-05** | Tamanho mínimo de alvos táteis | **≥ 48 × 48 px** | DevTools | 🔴 MUST | WCAG 2.5.5 · Marlene (req. 3) |
| **RNF-06** | Distinção golpe × legítima sem depender de cor | **ícone + forma + texto**, verificado sob simulação de protanopia, deuteranopia e tritanopia | DevTools → Rendering → Emulate vision deficiencies | 🔴 MUST | WCAG 1.4.1 · Ata E01 §2.5 |
| **RNF-07** | Legibilidade com zoom do navegador | Legível a **200%** sem perda de conteúdo | Ctrl+ no navegador | 🔴 MUST | WCAG 1.4.4 |
| **RNF-08** | Vocabulário empregado | **Zero termo técnico** ("phishing", "malware", "URL", "download") sem tradução cotidiana | Revisão de todo o texto de interface | 🔴 MUST | Marlene (req. 5) |
| **RNF-09** | Tempo para concluir a 1ª rodada, sem instrução verbal, por usuário 50+ | **≤ 3 min** | Sessão de teste (M6) | 🔴 MUST | CA-18 · MP-1 |
| **RNF-10** | Velocidade do avatar e ritmo de surgimento das mensagens | Calibrados para tempo de reação de público 50+; **sem exigência de timing inferior a 1,5 s** | Teste com usuário | 🔴 MUST | Ata E01 §2.5 |
| **RNF-11** | Indicação visual de foco em elementos interativos | Contorno visível com contraste ≥3:1 | Navegar com Tab | 🔴 MUST | WCAG 2.4.7 |
| **RNF-12** | Ausência de conteúdo piscante | **Nenhum** elemento piscando acima de **3 Hz** | Inspeção visual | 🔴 MUST | WCAG 2.3.1 |
| **RNF-13** | Tom da linguagem | Respeitoso e adulto; **proibidas** expressões como "é fácil!", "simples!", "qualquer um consegue" | Revisão de texto | 🔴 MUST | Antônio (req. 13) |

> 🎯 **RNF-13 parece subjetivo, mas não é — ele tem uma lista de proibições verificável.**
> É assim que se torna testável um requisito de tom: **não descreva o desejado, proíba o
> indesejado**. Uma lista de palavras proibidas é conferível por qualquer revisor.
>
> **Por que importa:** dizer "é fácil!" para alguém que está com dificuldade comunica
> *"o problema é você"*. Para um público que já se sente incapaz diante da tecnologia, essa
> única palavra pode encerrar o uso do produto.

### ⚡ Categoria 2 — DESEMPENHO

| ID | Requisito | Métrica | Verificação | Prior. |
|---|---|---|---|---|
| **RNF-14** | Tempo de carregamento completo | **≤ 3 s** a 5 Mbps | DevTools → Network (throttling) | 🔴 MUST |
| **RNF-15** | Taxa de quadros durante a partida | **≥ 30 FPS** sustentados por 5 min | DevTools → Performance | 🔴 MUST |
| **RNF-16** | Tempo de resposta ao comando de movimento | **≤ 100 ms** | Inspeção do loop | 🔴 MUST |
| **RNF-17** | Tamanho total dos assets | **≤ 2 MB** | Soma dos arquivos | 🟠 SHOULD |
| **RNF-18** | Tempo de exibição do cartão educativo após a colisão | **≤ 300 ms** | Inspeção | 🔴 MUST |
| **RNF-19** | Consumo de `localStorage` | **≤ 1 MB** por navegador | DevTools → Application | 🔴 MUST |

### 🌐 Categoria 3 — COMPATIBILIDADE E PORTABILIDADE

| ID | Requisito | Métrica | Verificação | Prior. |
|---|---|---|---|---|
| **RNF-20** | Navegadores suportados | Chrome, Firefox e Edge — **2 versões mais recentes** | Teste manual nos 3 | 🔴 MUST |
| **RNF-21** | Larguras de tela suportadas | **320 px a 1920 px**, sem rolagem horizontal | DevTools → device toolbar | 🔴 MUST |
| **RNF-22** | Execução local | Funciona por **duplo clique** em `index.html`, sem servidor | Abrir via `file://` | 🔴 MUST |
| **RNF-23** | Dependências externas em tempo de execução | **Zero** — sem CDN, sem fonte remota, sem API | DevTools → Network offline | 🔴 MUST |
| **RNF-24** | Orientação em dispositivos móveis | Funciona em retrato **e** paisagem | Girar o dispositivo | 🟠 SHOULD |

> 🔥 **RNF-22 e RNF-23 são requisitos de MITIGAÇÃO DE RISCO, não de produto.**
> Eles existem por causa do **R-09** (falha técnica na apresentação de 05/12). Um jogo que precisa
> de internet e de servidor pode falhar ao vivo; um que roda por duplo clique, offline,
> **não falha**.
>
> 📚 **Lição:** requisito não nasce só da necessidade do usuário. **Risco também gera requisito.**
> Um analista que só olha para o usuário perde metade da especificação.

### 🔐 Categoria 4 — SEGURANÇA E PRIVACIDADE

| ID | Requisito | Métrica | Verificação | Prior. |
|---|---|---|---|---|
| **RNF-25** | Dados pessoais coletados | **Apenas apelido**, escolhido livremente | Revisão de formulários e código | 🔴 MUST |
| **RNF-26** | Transmissão de dados pela rede | **Zero requisições** de saída | DevTools → Network | 🔴 MUST |
| **RNF-27** | Armazenamento | Exclusivamente `localStorage` do próprio dispositivo | Revisão de código | 🔴 MUST |
| **RNF-28** | Cookies e rastreadores | **Nenhum** | DevTools → Application → Cookies | 🔴 MUST |
| **RNF-29** | Direito de eliminação | Exclusão completa em **≤ 2 cliques** | Teste manual | 🔴 MUST |
| **RNF-30** | Sanitização de entrada | O apelido é tratado como texto puro (nunca interpretado como HTML) | Inserir `<script>alert(1)</script>` como apelido | 🔴 MUST |

> ⚠️ **RNF-30 previne XSS (*Cross-Site Scripting*).** Mesmo sem servidor, se o apelido for inserido
> na página com `innerHTML`, um texto malicioso é executado. Solução: usar `textContent`.
>
> 🎯 **Coerência de produto:** seria constrangedor um jogo sobre segurança digital ser vulnerável
> à injeção mais elementar que existe. **Coerência entre o que o produto ensina e o que o produto
> faz é requisito, não detalhe.**

### 🔧 Categoria 5 — MANUTENIBILIDADE

| ID | Requisito | Métrica | Verificação | Prior. |
|---|---|---|---|---|
| **RNF-31** | Separação entre conteúdo e código | Banco de mensagens em **arquivo de dados separado** | Inspeção da estrutura | 🔴 MUST |
| **RNF-32** | Organização por responsabilidade | Uma classe por arquivo; **nenhuma** classe com mais de 200 linhas | Inspeção | 🟠 SHOULD |
| **RNF-33** | Abstração de entrada | Nenhuma classe de jogo lê tecla ou toque diretamente — apenas o `InputManager` | Busca por `addEventListener('key` fora do InputManager | 🔴 MUST |
| **RNF-34** | Nomenclatura | Nomes em português, descritivos; **sem abreviação** não óbvia | Revisão de código | 🟠 SHOULD |
| **RNF-35** | Versionamento | Todo pacote da EAP concluído gera **≥1 commit** com mensagem descritiva | `git log` | 🔴 MUST |

> 📚 **RNF-31 é um requisito de manutenibilidade que virou GESTÃO DE RISCO.**
> Se o conteúdo estiver separado do código, trocar o tema do jogo (plano de contingência do
> **R-05** — orientador rejeitar o tema) custa ~3h em vez de refazer o projeto.
> **Boa arquitetura é resposta a risco, escrita em código.**

### 🛡️ Categoria 6 — CONFIABILIDADE

| ID | Requisito | Métrica | Verificação | Prior. |
|---|---|---|---|---|
| **RNF-36** | Tolerância a `localStorage` indisponível | O jogo funciona em janela anônima ou com armazenamento bloqueado, com os dados (inclusive o ranking) só na memória até fechar a página | Testar em janela anônima | 🔴 MUST |
| **RNF-37** | Tolerância a falha de áudio | O jogo funciona normalmente se o navegador bloquear o som | Bloquear áudio e jogar | 🔴 MUST |
| **RNF-38** | Erros no console durante o uso normal | **Zero** | DevTools → Console | 🔴 MUST |
| **RNF-39** | Recuperação de dados corrompidos | Se o JSON salvo estiver inválido, o sistema reinicia os dados sem travar | Corromper manualmente e recarregar | 🟠 SHOULD |

---

## 2. RESUMO

| Categoria | Qtd | MUST | SHOULD |
|---|---|---|---|
| Usabilidade e Acessibilidade | 13 | 13 | 0 |
| Desempenho | 6 | 5 | 1 |
| Compatibilidade e Portabilidade | 5 | 4 | 1 |
| Segurança e Privacidade | 6 | 6 | 0 |
| Manutenibilidade | 5 | 3 | 2 |
| Confiabilidade | 4 | 3 | 1 |
| **Total** | **39** | **34** | **5** |

> 🎯 **A categoria de Usabilidade/Acessibilidade tem 13 requisitos, todos MUST — mais que
> qualquer outra.** Isso não é acidente: é a **tradução numérica** da decisão DEC-08 e da palavra
> "inclusão" do Objetivo Geral da proposta.
>
> 📚 **Lição:** compare este documento com a Ata E01 §2.5. Lá, a informação era *"o público tem
> 50+ anos"* — um único fato. Aqui, esse fato virou **13 requisitos verificáveis com número e
> ferramenta de medição**.
>
> **Isso é o trabalho do Analista de Sistemas em uma frase:** transformar um fato do mundo real
> em especificação testável. Quem apenas transcreve o que o cliente diz é estenógrafo.
> Quem **deriva** requisito a partir do fato é analista.

---

## 3. MATRIZ RNF × PERSONA

| RNF | Marlene | Antônio | Juliana |
|---|---|---|---|
| RNF-01/02 Contraste | 🔴 | 🟡 | — |
| RNF-03/04 Fonte grande | 🔴 | 🟡 | — |
| RNF-05 Alvo tátil | 🔴 | 🟠 | — |
| RNF-08 Sem jargão | 🔴 | 🟠 | — |
| RNF-09 ≤3 min | 🔴 | 🟠 | 🔴 |
| RNF-10 Ritmo lento | 🔴 | 🟡 | — |
| RNF-13 Tom respeitoso | 🔴 | 🔴 | 🟠 |
| RNF-14 Carga rápida | 🟠 | 🔴 | 🟠 |
| RNF-21 Responsivo | 🔴 | 🔴 | 🔴 |
| RNF-22 Roda offline | 🟠 | 🟠 | 🔴 |
| RNF-25..29 Privacidade | 🔴 | 🟠 | 🔴 |

---
*Requisitos Não Funcionais · v1.0 · Pacote EAP 1.2.2.3*
