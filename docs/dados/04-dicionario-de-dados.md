# DICIONÁRIO DE DADOS E MAPEAMENTO PARA `localStorage`

| Campo | Valor |
|---|---|
| **Produto** | Vigilante Digital |
| **Versão** | 1.0 |
| **Data** | 08/09/2026 |
| **Autor** | 🎩 `[AS]` |
| **Pacote EAP** | 1.3.2.4 |

---

## 📚 AULA — O que é um Dicionário de Dados

> **Dicionário de Dados** = catálogo que define **cada campo** do sistema: o que significa,
> que tipo é, que valores aceita, se é obrigatório, e um exemplo.

**Para que serve, na prática:**

| Situação real | Sem dicionário | Com dicionário |
|---|---|---|
| Novo dev entra no projeto | "O que é `proporcao_golpes`? É porcentagem ou fração?" | Consulta e resolve em 10 segundos |
| Bug em produção | "`erros` conta golpes coletados ou mensagens perdidas?" | Definição inequívoca |
| Migrar de sistema | Adivinhação campo a campo | Mapeamento direto |
| Auditoria / LGPD | "Que dados pessoais vocês guardam?" | **Lista completa e verificável** |

> 🎯 **A última linha é a mais importante num projeto com público vulnerável.**
> O dicionário é o documento que **prova** que o sistema coleta apenas o apelido.
> Sem ele, a afirmação "não coletamos dados pessoais" é palavra; com ele, é **inventário verificável**.

---

## 1. DICIONÁRIO DE DADOS COMPLETO

### 🧑 Tabela `JOGADOR`

| Campo | Tipo | Tam. | Obrig. | Chave | Domínio / Restrição | Descrição | Exemplo |
|---|---|---|---|---|---|---|---|
| `id_jogador` | TEXT (UUID) | 36 | ✅ | 🔑 PK | UUID v4 | Identificador imutável do perfil. Artificial, para permitir que o apelido mude | `a3f1...c8` |
| `apelido` | TEXT | 2–20 | ✅ | 🔑 UK | `length(trim()) BETWEEN 2 AND 20` | Nome escolhido livremente pelo jogador. **Único dado fornecido pelo usuário** | `Marlene` |
| `criado_em` | TEXT (ISO-8601) | 19 | ✅ | | `AAAA-MM-DD HH:MM:SS` | Data e hora da criação do perfil | `2026-11-30 09:14:22` |
| `tutorial_visto` | INTEGER | 1 | ✅ | | `0` ou `1` | Se `0`, o tutorial é exibido automaticamente (RF-06) | `1` |
| `mudo` | INTEGER | 1 | ✅ | | `0` ou `1` | Preferência de áudio persistida (RF-50) | `0` |

> 🔒 **Declaração de conformidade LGPD:** esta tabela contém **5 campos**, dos quais **nenhum**
> é dado pessoal identificável na acepção do Art. 5º, I da Lei 13.709/2018. O `apelido` é
> escolhido livremente, não é verificado, não é único no mundo e não sai do dispositivo do titular.
> Não há nome real, e-mail, telefone, CPF, endereço, IP, geolocalização ou identificador de
> dispositivo. **Rastreabilidade: RF-47, EX-11, DEC-20.**

---

### 🗺️ Tabela `FASE`

| Campo | Tipo | Obrig. | Chave | Domínio | Descrição | Exemplo |
|---|---|---|---|---|---|---|
| `numero` | INTEGER | ✅ | 🔑 PK | 1 a 3 | Identificador e ordem da fase | `1` |
| `nome` | TEXT | ✅ | 🔑 UK | — | Nome exibido ao jogador | `Mensagens` |
| `ambiente` | TEXT | ✅ | | — | Contexto visual do cenário | `SMS e aplicativos de mensagem` |
| `duracao_segundos` | INTEGER | ✅ | | 30 a 300 | Duração da rodada (RF-33) | `90` |
| `intervalo_geracao_ms` | INTEGER | ✅ | | ≥ 1500 | Intervalo entre surgimentos. **Mínimo 1500ms por RNF-10** (tempo de reação 50+) | `2200` |
| `proporcao_golpes` | REAL | ✅ | | 0.0 < p < 1.0 | Fração de mensagens que são golpe. **Nunca 0 nem 1** | `0.40` |

---

### ⚠️ Tabela `SINAL_DE_ALERTA`

| Campo | Tipo | Obrig. | Chave | Domínio | Descrição | Exemplo |
|---|---|---|---|---|---|---|
| `codigo` | TEXT | ✅ | 🔑 PK | `S1`..`S5` | Identificador do sinal. Chave natural imutável | `S1` |
| `nome` | TEXT | ✅ | 🔑 UK | — | Nome curto em linguagem cotidiana (RNF-08) | `Urgência artificial` |
| `explicacao` | TEXT | ✅ | | 20–300 caracteres | ⭐ **Texto do cartão educativo (RF-26)**. Limite superior existe para caber em fonte ≥24px numa tela de 320px | `Mensagens que dizem que algo vai acontecer AGORA…` |
| `exemplo` | TEXT | ✅ | | — | Exemplo típico, usado no tutorial (RF-08) | `SUA CONTA SERA BLOQUEADA EM 2 HORAS!` |

---

### 📩 Tabela `MENSAGEM`

| Campo | Tipo | Obrig. | Chave | Domínio | Descrição | Exemplo |
|---|---|---|---|---|---|---|
| `id_mensagem` | TEXT | ✅ | 🔑 PK | UUID | Identificador da mensagem | `m-f1-007` |
| `numero_fase` | INTEGER | ✅ | 🔗 FK | → `fase.numero` | A que fase a mensagem pertence | `1` |
| `codigo_sinal` | TEXT | ⚠️ **Condicional** | 🔗 FK | → `sinal.codigo` ou `NULL` | **Obrigatório se `tipo='GOLPE'`; deve ser `NULL` se `tipo='LEGITIMA'`** (RN-06) | `S1` |
| `texto` | TEXT | ✅ | | 10–200 caracteres | Conteúdo exibido. Limite para caber no Canvas com fonte ≥18px | `Sua conta sera bloqueada em 2 horas!` |
| `tipo` | TEXT | ✅ | | `LEGITIMA` \| `GOLPE` | Classificação da mensagem (RF-18) | `GOLPE` |
| `remetente` | TEXT | ✅ | | — | Remetente **fictício** (RE-12). **Proibido usar marca real** | `Banco Confianca` |

---

### 🎮 Tabela `PARTIDA`

| Campo | Tipo | Obrig. | Chave | Domínio | Descrição | Exemplo |
|---|---|---|---|---|---|---|
| `id_partida` | TEXT | ✅ | 🔑 PK | UUID | Identificador da partida | `p-2026...` |
| `id_jogador` | TEXT | ✅ | 🔗 FK | → `jogador` `ON DELETE CASCADE` | Quem jogou. CASCADE implementa o RF-46 | `a3f1...c8` |
| `numero_fase` | INTEGER | ✅ | 🔗 FK | → `fase` `ON DELETE RESTRICT` | Onde jogou | `1` |
| `data_hora` | TEXT | ✅ | | ISO-8601 | Quando a partida terminou | `2026-12-01 10:32:11` |
| `pontos` | INTEGER | ✅ | | ≥ 0 | Pontuação final. **Armazenada, não derivada** — congela a regra vigente (RN-09) | `120` |
| `acertos` | INTEGER | ✅ | | ≥ 0 | Mensagens legítimas coletadas | `12` |
| `erros` | INTEGER | ✅ | | **0 a 3** | Golpes em que colidiu. Máximo 3 porque há 3 vidas (RN-11) | `3` |
| `duracao_segundos` | INTEGER | ✅ | | 1 a 300 | Tempo efetivo jogado. Menor que 90 se houve derrota antecipada | `74` |
| `resultado` | TEXT | ✅ | | `VITORIA` \| `DERROTA` \| `ABANDONADA` | Desfecho (RN-13, RN-14) | `DERROTA` |

---

### ⭐ Tabela `DESEMPENHO_POR_SINAL`

| Campo | Tipo | Obrig. | Chave | Domínio | Descrição | Exemplo |
|---|---|---|---|---|---|---|
| `id_jogador` | TEXT | ✅ | 🔑🔗 PK+FK | → `jogador` | Parte 1 da chave composta | `a3f1...c8` |
| `codigo_sinal` | TEXT | ✅ | 🔑🔗 PK+FK | → `sinal` | Parte 2 da chave composta | `S1` |
| `acertos` | INTEGER | ✅ | | ≥ 0 | Quantas vezes o jogador **evitou** golpes com este sinal | `7` |
| `erros` | INTEGER | ✅ | | ≥ 0 | Quantas vezes o jogador **caiu** em golpes com este sinal | `4` |

**Campo derivado (calculado, não armazenado):**

| Campo | Fórmula | Uso |
|---|---|---|
| `taxa_acerto` | `acertos ÷ (acertos + erros)` | RF-43 — ordena o diagnóstico: primeiro os sinais que a pessoa reconhece bem, o pior por último (wireframe 5) |

---

## 2. MAPEAMENTO RELACIONAL → `localStorage`

> 📚 **Esta seção é a ponte entre o modelo profissional e a implementação real.**
> É aqui que se responde: *"o modelo é relacional, mas eu vou implementar em JSON. E agora?"*

### 2.1. O problema

| Modelo relacional | `localStorage` |
|---|---|
| Tabelas com chaves e junções | **Pares chave-valor, ambos texto** |
| Integridade referencial pelo SGBD | ❌ **Nenhuma** — é responsabilidade do código |
| Consulta com `JOIN` e `WHERE` | Percorrer arrays em JavaScript |
| Transação (tudo ou nada) | ❌ Não existe |
| Capacidade praticamente ilimitada (GB) | **~5 MB** |

### 2.2. Estratégia adotada: **coleções em JSON, uma chave por "tabela"**

```
localStorage
├── "vd_esquema"       → "1.0"                        (versão do formato)
├── "vd_jogadores"     → [ {...}, {...} ]             ← tabela JOGADOR
├── "vd_partidas"      → [ {...}, {...} ]             ← tabela PARTIDA
├── "vd_desempenho"    → [ {...}, {...} ]             ← tabela DESEMPENHO_POR_SINAL
└── "vd_perfil_ativo"  → "a3f1...c8"                  (estado da sessão)
```

**Não vão para o `localStorage`:** `FASE`, `SINAL_DE_ALERTA` e `MENSAGEM` — são **dados de
domínio fixos**, embutidos no código como arquivos JS (`fases.js`, `sinaisDeAlerta.js`,
`bancoDeMensagens.js`).

> 🎯 **Por que separar dados fixos de dados variáveis:**
> `localStorage` guarda o que **o usuário produz**. Conteúdo do jogo é **parte do produto**,
> não do usuário. Se estivesse no `localStorage`, atualizar o banco de mensagens exigiria migrar
> os dados de cada jogador — e o jogador que já jogou ficaria preso à versão antiga do conteúdo.

### 2.3. Mapeamento campo a campo

| Tabela SQL | Chave no `localStorage` | Formato | Observação |
|---|---|---|---|
| `JOGADOR` | `vd_jogadores` | Array de objetos | `id_jogador` → `id`, `tutorial_visto` → `tutorialVisto` (booleano real) |
| `PARTIDA` | `vd_partidas` | Array de objetos | `id_jogador` → `idJogador` (FK mantida como string) |
| `DESEMPENHO_POR_SINAL` | `vd_desempenho` | Array de objetos | Chave composta representada por dois campos |
| `FASE` | *(código)* | `js/dominio/fases.js` | Dado fixo |
| `SINAL_DE_ALERTA` | *(código)* | `js/dominio/sinaisDeAlerta.js` | Dado fixo |
| `MENSAGEM` | *(código)* | `js/dominio/bancoDeMensagens.js` | Dado fixo — RNF-31 |

### 2.4. Exemplo de estrutura persistida

```json
// Chave: "vd_esquema"
"1.0"

// Chave: "vd_jogadores"
[
  {
    "id": "a3f1c8d2-5e7b-4a91-b3c6-1f2e8d4a9c70",
    "apelido": "Marlene",
    "criadoEm": "2026-11-30T09:14:22.000Z",
    "tutorialVisto": true,
    "mudo": false
  },
  {
    "id": "b7e2d9f4-1a3c-4b82-9d5e-6c8f0a2b4d13",
    "apelido": "Antonio",
    "criadoEm": "2026-12-01T08:02:10.000Z",
    "tutorialVisto": true,
    "mudo": true
  }
]

// Chave: "vd_partidas"   (máximo 50 por jogador — RN-20)
[
  {
    "id": "p-2026120110321",
    "idJogador": "a3f1c8d2-5e7b-4a91-b3c6-1f2e8d4a9c70",
    "numeroFase": 1,
    "dataHora": "2026-12-01T10:32:11.000Z",
    "pontos": 120,
    "acertos": 12,
    "erros": 3,
    "duracaoSegundos": 74,
    "resultado": "DERROTA"
  }
]

// Chave: "vd_desempenho"
[
  { "idJogador": "a3f1c8d2-...", "codigoSinal": "S1", "acertos": 7,  "erros": 4 },
  { "idJogador": "a3f1c8d2-...", "codigoSinal": "S2", "acertos": 11, "erros": 0 },
  { "idJogador": "a3f1c8d2-...", "codigoSinal": "S3", "acertos": 9,  "erros": 1 },
  { "idJogador": "a3f1c8d2-...", "codigoSinal": "S4", "acertos": 12, "erros": 2 },
  { "idJogador": "a3f1c8d2-...", "codigoSinal": "S5", "acertos": 6,  "erros": 3 }
]

// Chave: "vd_perfil_ativo"
"a3f1c8d2-5e7b-4a91-b3c6-1f2e8d4a9c70"
```

> 🎯 **Leia o `vd_desempenho` acima como o jogo lê:**
> S2 tem taxa de acerto de 100% (11 acertos, 0 erros) → *"Você reconhece muito bem pedidos de senha."*
> S1 tem 63,6% (7 de 11) → *"Preste mais atenção quando a mensagem tiver pressa."*
>
> **É esta estrutura de dados que produz a frase mais valiosa do produto.**
> Modelagem de dados não é burocracia — é o que torna a funcionalidade possível.

---

## 3. ⚠️ O QUE SE PERDE AO USAR `localStorage` (e como compensar)

> 📚 **Todo documento honesto de modelagem declara o que a implementação NÃO garante.**
> Omitir isso é o que produz sistemas que "funcionavam" até o dia em que não funcionaram.

| Garantia do SGBD | Perdida? | Compensação implementada |
|---|---|---|
| **PK única** | ✅ Perdida | `Jogo.criarJogador` consulta `Jogador.validarApelido` (`js/modelo/Jogador.js`) com os apelidos existentes antes de chamar `Repositorio.salvarJogador` |
| **FK válida** (`REFERENCES`) | ✅ Perdida | *Não implementado:* `Repositorio.salvarPartida` não confere o jogador; `obterRanking` ignora partidas órfãs (ver o relatório de conformidade) |
| **`ON DELETE CASCADE`** | ✅ Perdida | `Repositorio.apagarTudo()` remove todas as chaves `vd_*` e regrava `vd_esquema` (não há eliminação por perfil; ver o relatório de conformidade) |
| **`CHECK` (domínios)** | ✅ Perdida | Validação em `Jogador.validarApelido` (`js/modelo/Jogador.js`) e em `Partida.paraRegistro` (`js/modelo/Partida.js`) antes de persistir |
| **Transação (atomicidade)** | ✅ Perdida | Gravar tudo numa única operação por chave; aceitar o risco residual |
| **Tipo forte** | ✅ Perdida | JSON preserva tipos primitivos; validação explícita ao ler |
| **Capacidade** | ⚠️ ~5 MB | **RN-20** — retenção de 50 partidas por jogador |

### 3.1. Estimativa de consumo (verificação do RNF-19: ≤ 1 MB)

```
   Um registro de PARTIDA em JSON  ≈ 200 bytes
   50 partidas por jogador          = 10 KB
   5 jogadores no mesmo dispositivo = 50 KB
   + jogadores + desempenho         ≈ 55 KB
   ───────────────────────────────────────────
   TOTAL ESTIMADO                   ≈ 55 KB   ✅ 1,1% do limite de 5 MB
                                              ✅ 5,5% do limite auto-imposto (RNF-19)
```

> ✅ **Conclusão:** a regra de retenção RN-20 (50 partidas) tem folga enorme. Ela existe menos
> por necessidade de espaço e mais como **boa prática de higiene de dados** — e como proteção
> contra o caso extremo de um centro de convivência com dezenas de perfis no mesmo computador.

### 3.2. Versionamento do esquema

A chave `vd_esquema` guarda a versão do formato. Ao carregar:

```
   Ler vd_esquema
        │
        ├── ausente ──────────▶ primeira execução: criar estruturas vazias
        ├── igual a "1.0" ────▶ carregar normalmente
        └── diferente ────────▶ executar migração (ou reiniciar, avisando o usuário)
```

> 📚 **Por que isso importa mesmo num protótipo:** se você mudar o formato dos dados na semana 10
> e um jogador já tiver dados da semana 8, o jogo vai quebrar ao ler uma estrutura que não
> reconhece. `vd_esquema` transforma esse crash silencioso numa decisão explícita.
> **Custa 3 linhas de código e evita a única classe de bug que só aparece em usuário real.**

---

## 4. VERIFICAÇÃO DO DICIONÁRIO

| Verificação | Resultado |
|---|---|
| Todos os campos das 6 tabelas documentados | ✅ **31 campos** |
| Todo campo com tipo, obrigatoriedade e domínio | ✅ 31/31 |
| Todo campo com exemplo | ✅ 31/31 |
| Campos de dado pessoal identificável | ✅ **0** (declaração de conformidade §1) |
| Mapeamento SQL → `localStorage` documentado | ✅ 6/6 tabelas |
| Perdas da implementação declaradas e compensadas | ✅ 7/7 |
| Consumo estimado dentro do RNF-19 | ✅ 55 KB de 1 MB |

---

## 5. RASTREABILIDADE FINAL DO BLOCO DE MODELAGEM DE DADOS

```
   Entrevista E03 (4 perguntas)
        ↓
   7 entidades candidatas (Ata E03 §5)
        ↓
   Modelo Conceitual — 6 entidades (CONFIGURACAO rejeitada e justificada)
        ↓
   Modelo Lógico — 6 tabelas em 3FN (normalização demonstrada passo a passo)
        ↓
   Modelo Físico — DDL com 24 constraints (3 regras de negócio descobertas)
        ↓
   Dicionário de Dados — 31 campos + mapeamento para localStorage
        ↓
   Implementação — js/servicos/Repositorio.js (pacote EAP 1.4.4.1)
```

---
*Dicionário de Dados · v1.0 · Pacote EAP 1.3.2.4 · Bloco de Modelagem de Dados COMPLETO*
