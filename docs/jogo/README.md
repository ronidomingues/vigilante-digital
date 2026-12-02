# O jogo Vigilante Digital — documentação

O Vigilante Digital é um jogo web que treina o público com 50 anos ou mais a reconhecer
golpes digitais. A pessoa conduz um boneco por uma tela cheia de mensagens: encosta nas
mensagens verdadeiras e foge das falsas. Quando encosta num golpe, o jogo para e um
cartão explica qual sinal denunciava aquela mensagem.

| Documento | Para quê |
|---|---|
| Este README | Entender o que é o jogo e como ele funciona |
| [Manual de uso](manual.md) ([PDF](manual.pdf)) | Jogar, passo a passo |
| [Explicação do código](codigo.md) | Manter e estender o código |
| [Vídeo de demonstração](demonstracao.mp4) | Ver uma partida completa da fase 1 (2 min 14 s) |

## Por que existe

Cartilha informa; jogo treina. Reconhecer um golpe é uma habilidade de reação: a
mensagem chega, parece urgente, e a pessoa age antes de pensar. O jogo repete essa
situação num ambiente seguro, em que errar custa uma "vida" e rende uma explicação, e
não dinheiro.

O público decide o resto do projeto: fonte grande e legível, contraste alto, ritmo
lento, linguagem do dia a dia, D-pad na tela para quem não usa teclado e nenhum cadastro.

## Como funciona

```
 Tela inicial ──► Instruções (6 passos) ──► Escolha da fase ──► Partida de 90 s
  (apelido)        andar + 5 sinais           (3 fases)            │
                                                                   ├─ encostou em mensagem boa → +10 pontos
                                                                   ├─ encostou em golpe → −1 vida e CARTÃO EDUCATIVO
                                                                   └─ fim do tempo ou das vidas
                                                                             │
                                          Ranking e diagnóstico ◄── Tela de fim
```

### As regras

| Regra | Valor |
|---|---|
| Duração de cada fase | 90 segundos |
| Vidas | 3 por partida |
| Mensagem boa coletada | +10 pontos |
| Golpe tocado | −1 vida, sem perder pontos, e o cartão educativo abre |
| Vitória | O tempo acaba com pelo menos 1 vida |
| Fim sem vitória | As 3 vidas acabam |
| Mensagem que ninguém tocou | Some depois de 8 segundos |
| Golpe que sumiu sem ser tocado | Conta como golpe evitado no diagnóstico |

### As três fases

| Fase | Ambiente | Sinais que mais aparecem | Ritmo |
|---|---|---|---|
| 1 — Mensagens | SMS e aplicativos de mensagem | Urgência artificial, remetente que não confere | Mensagem nova a cada 2,2 s, 40% golpes |
| 2 — Redes Sociais | Feed de rede social | Vantagem boa demais, link estranho | A cada 1,9 s, 50% golpes |
| 3 — E-mail e Banco | Caixa de entrada de e-mail | Pedido de senha, link estranho, remetente | A cada 1,6 s, 60% golpes |

### Os cinco sinais de alerta

| Código | Sinal |
|---|---|
| S1 | Urgência artificial |
| S2 | Pedido de senha ou código |
| S3 | Vantagem boa demais |
| S4 | Link estranho ou encurtado |
| S5 | Remetente que não confere |

O texto de cada sinal e as 24 mensagens ficam em `js/dominio/`, separados do código. Nenhuma
mensagem usa nome ou marca de instituição real: o Banco Aurora, a Loja Estrela e os demais
remetentes são inventados.

## Conceitos

- **Golpe x legítima, sem depender de cor.** Cada mensagem tem três sinais redundantes:
  o ícone (✓ ou !), a forma da borda (inteira e arredondada, ou tracejada e de canto reto) e a cor (verde ou vermelha).
  Quem não distingue cores joga igual.
- **Cartão educativo.** É o centro do produto. Ele mostra a mensagem, o nome do sinal e
  a explicação, e só fecha quando a pessoa confirma ("Entendi" ou qualquer tecla).
- **Diagnóstico.** O jogo soma, por sinal, quantos golpes a pessoa evitou e em quantos
  encostou, e mostra primeiro aqueles em que ela mais precisa prestar atenção.
- **Ranking.** As 5 maiores pontuações de cada fase no aparelho. Partida abandonada pela
  pausa não entra no ranking, mas conta no diagnóstico.

## Privacidade

| O jogo guarda | Onde | O jogo não guarda |
|---|---|---|
| Apelido, partidas, desempenho por sinal, preferência de som | Só no navegador do próprio aparelho (`localStorage`) | Nome real, e-mail, telefone, CPF ou qualquer outro dado pessoal |

Nada é enviado pela internet: o jogo não faz nenhuma requisição de rede, não usa cookie e
não carrega nada de fora. O botão **Apagar meus dados** remove, em dois cliques, o apelido, as partidas e o desempenho de quem está jogando; os outros jogadores do aparelho continuam como estão.
Se o navegador não permitir guardar dados (algumas janelas anônimas), o jogo funciona do
mesmo jeito e avisa que o placar some ao fechar a página.

## Requisitos e limites

| Item | Situação |
|---|---|
| Navegadores | Chrome, Edge e Firefox recentes |
| Instalação | Nenhuma: abrir o `index.html` (duplo clique) ou publicar a pasta num servidor estático |
| Internet | Não precisa |
| Telas | De 320 px (celular pequeno) a 1920 px; D-pad aparece em tela de toque ou estreita |
| Teclado | Setas ou W, A, S, D para andar; P ou Esc para pausar |
| Tamanho | ~0,5 MB entre código, imagens, sons e fonte |

Limites conhecidos:

- Os dados ficam no navegador: outro navegador ou outro aparelho começa do zero.
- O ritmo das fases (intervalo e proporção de golpes) foi definido no planejamento e
  ainda não foi calibrado com um teste de uso pelo público 50+.
