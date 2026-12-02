# PLANO DE GERENCIAMENTO DOS RISCOS

| Campo | Valor |
|---|---|
| **Projeto** | GWM-2026.2 |
| **Versão** | 1.0 |
| **Data** | 08/09/2026 |
| **Autor** | 🎩 `[PM]` |
| **Área PMBOK** | 8 — Riscos (11.1 a 11.7) |

---

## 📚 AULA — Risco não é problema. Problema é risco que você ignorou.

### A definição exata

> **Risco = evento INCERTO que, SE ocorrer, tem efeito em um objetivo do projeto.**

Três palavras decidem tudo:

| Palavra | Significa | Contraexemplo |
|---|---|---|
| **Incerto** | Pode ou não acontecer | "O prazo é 05/12" não é risco — é **restrição** (certeza) |
| **Se ocorrer** | Ainda não ocorreu | "Estou 2 semanas atrasado" não é risco — é **problema** (já ocorreu) |
| **Efeito em objetivo** | Impacta prazo/custo/escopo/qualidade | "Vai chover sábado" não é risco (não afeta aula remota) |

> 🔥 **Risco pode ser POSITIVO.** O PMBOK chama de **oportunidade**. Muita gente esquece disso.
> Exemplo neste projeto: *"o orientador liberar bibliotecas"* é um risco positivo — se ocorrer,
> economiza horas. Você **planeja para explorá-lo**, não só para se defender.

### As 5 respostas a riscos NEGATIVOS (ameaças)

| Resposta | O que faz | Exemplo aqui |
|---|---|---|
| **Prevenir** (*avoid*) | Elimina a causa | Não usar backend → elimina o risco de servidor |
| **Mitigar** | Reduz probabilidade ou impacto | Vídeo de backup reduz impacto de falha na demo |
| **Transferir** | Passa o impacto a terceiro | Usar assets prontos transfere o risco de produção de arte |
| **Aceitar** | Convive com ele | Aceitar que o áudio pode não tocar em alguns navegadores |
| **Escalar** | Está fora da sua alçada | Mudança do calendário institucional → escalar ao orientador |

### As 5 respostas a riscos POSITIVOS (oportunidades)

| Resposta | O que faz |
|---|---|
| **Explorar** | Garantir que aconteça |
| **Melhorar** | Aumentar a probabilidade |
| **Compartilhar** | Parceria com quem captura melhor |
| **Aceitar** | Aproveitar se acontecer |
| **Escalar** | Acima da sua alçada |

---

## 1. METODOLOGIA

| Processo | Como será feito neste projeto |
|---|---|
| **Identificar** | Análise da proposta, das premissas (toda premissa é risco disfarçado), das entrevistas e da estrutura da EAP |
| **Análise qualitativa** | Matriz Probabilidade × Impacto (5×5), gerando Exposição |
| **Análise quantitativa** | Impacto convertido em **horas** (a moeda deste projeto) |
| **Planejar respostas** | Uma das 5 estratégias, com dono, prazo e gatilho |
| **Implementar respostas** | Ações incorporadas ao cronograma |
| **Monitorar** | Reavaliação quinzenal + revisão obrigatória em cada marco |

---

## 2. ESCALAS DE AVALIAÇÃO

### 2.1. Probabilidade

| Nível | Rótulo | Faixa | Interpretação |
|---|---|---|---|
| 1 | Muito Baixa | ≤ 10% | Improvável |
| 2 | Baixa | 11–30% | Pouco provável |
| 3 | Média | 31–50% | Pode acontecer |
| 4 | Alta | 51–70% | Provável |
| 5 | Muito Alta | > 70% | Quase certo |

### 2.2. Impacto (em horas e em objetivo)

| Nível | Rótulo | Impacto em prazo | Impacto em objetivo |
|---|---|---|---|
| 1 | Muito Baixo | < 2 h | Imperceptível |
| 2 | Baixo | 2–5 h | Absorvido pela contingência |
| 3 | Médio | 6–12 h | Consome > 50% da contingência |
| 4 | Alto | 13–25 h | Exige corte de escopo `SHOULD` |
| 5 | Muito Alto | > 25 h ou reprovação | **Falha de objetivo do projeto** |

### 2.3. Matriz Probabilidade × Impacto

```
              IMPACTO →
              1(MB)  2(B)   3(M)   4(A)   5(MA)
         5   │  5  │ 10  │ 15  │ 20  │ 25  │  MA
    P    4   │  4  │  8  │ 12  │ 16  │ 20  │  A
    R    3   │  3  │  6  │  9  │ 12  │ 15  │  M
    O    2   │  2  │  4  │  6  │  8  │ 10  │  B
    B    1   │  1  │  2  │  3  │  4  │  5  │  MB
         ↑
    LEGENDA DE EXPOSIÇÃO:
    🟢 1–4   BAIXA      → aceitar e monitorar
    🟡 5–9   MÉDIA      → mitigar quando conveniente
    🟠 10–15 ALTA       → resposta obrigatória e planejada
    🔴 16–25 CRÍTICA    → resposta obrigatória + plano de contingência + gatilho
```

---

## 3. LIMITES DE TOLERÂNCIA (apetite a risco)

| Objetivo | Tolerância | Se ultrapassar |
|---|---|---|
| **Prazo (M8 — 05/12)** | **ZERO** | Restrição institucional. Corta-se escopo, nunca a data |
| **Frequência (≥75%)** | **ZERO** | Máximo 2 faltas. Falta 3 = reprovação |
| Escopo `MUST` | Baixa | Só com renegociação formal |
| Escopo `SHOULD` | **Alta** | Descartável a qualquer momento — é a válvula de escape |
| Escopo `COULD` | **Total** | Assume-se que não será feito |
| Qualidade (acessibilidade) | Baixa | AA é compromisso ético (DEC-08) |
| Esforço | Média | Até 186 h (com reservas) |

> 📚 **"Apetite a risco" é a pergunta que quase ninguém faz e que define todas as decisões:**
> *o que eu estou disposto a perder?* Aqui a resposta é clara: **estou disposto a perder escopo,
> nunca prazo nem frequência.** Uma vez que isso está escrito, cada decisão difícil do projeto
> já vem meio resolvida.

---

## 4. PAPÉIS E PERIODICIDADE

| Atividade | Responsável | Frequência |
|---|---|---|
| Identificação de novos riscos | `[PM]` | Contínua + a cada relatório de status |
| Reavaliação do registro | `[PM]` | Quinzenal + em cada marco |
| Acionamento de contingência | `[PM]` | Conforme gatilho |
| Acionamento de reserva gerencial | Patrocinador | Sob justificativa escrita |

---

## 5. APROVAÇÃO

| Papel | Assinatura | Data |
|---|---|---|
| Gerente do Projeto | ☐ Elaborado e aprovado | ___/___/2026 |
