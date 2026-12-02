/* ==========================================================================
   Vigilante Digital - Sinais de alerta S1 a S5
   --------------------------------------------------------------------------
   Espelha a tabela `sinal_de_alerta` de docs/04-modelagem-dados/03-modelo-fisico-e-DDL.md

   O campo `explicacao` e O TEXTO DO CARTAO EDUCATIVO (RF-26). Do ponto de vista
   do PROPOSITO do produto, e o conteudo mais importante do projeto inteiro:
   e ele que efetivamente ensina.

   RESTRICOES HERDADAS DO DDL (verificadas por ferramentas/validar_conteudo.py):
     - codigo em ('S1'..'S5')          ck_sinal_codigo
     - nome unico                      uk_sinal_nome
     - length(explicacao) 20..300      ck_sinal_explicacao
       (300 e o limite para o cartao caber em tela de 320px com fonte >=24px)

   LINGUAGEM: portugues cotidiano, zero jargao (RNF-08). Nao aparece aqui
   "phishing", "malware" nem "link malicioso" - a Marlene nao sabe o que e,
   e o objetivo e que ela reconheca o golpe, nao que ela aprenda vocabulario.
   ========================================================================== */
var VD = VD || {};

/* @dados:inicio */
VD.sinaisDeAlerta = [
  {
    "codigo": "S1",
    "nome": "Urgência artificial",
    "explicacao": "O golpe cria pressa para você não ter tempo de pensar. Banco de verdade não dá prazo de duas horas. Quando a mensagem manda correr, é hora de parar.",
    "exemplo": "SUA CONTA SERÁ BLOQUEADA EM 2 HORAS!"
  },
  {
    "codigo": "S2",
    "nome": "Pedido de senha ou código",
    "explicacao": "Nenhum banco, loja ou órgão público pede sua senha nem o código que chegou por mensagem. Quem pede é golpista. Esse código é a chave da sua conta: entregá-lo é entregar o dinheiro.",
    "exemplo": "Confirme seu código de 6 dígitos"
  },
  {
    "codigo": "S3",
    "nome": "Vantagem boa demais",
    "explicacao": "Prêmio que você não disputou, desconto grande demais, dinheiro fácil. Ninguém dá nada de graça na rua, e também não dá pela internet. Se parece bom demais, é porque é.",
    "exemplo": "Você ganhou R$ 5.000! Clique aqui"
  },
  {
    "codigo": "S4",
    "nome": "Link estranho ou encurtado",
    "explicacao": "Endereço com letras trocadas, número no lugar de letra ou endereço curto demais esconde para onde você está indo. Antes de clicar, leia o endereço devagar, da esquerda para a direita.",
    "exemplo": "bit.ly/banc0-oficial"
  },
  {
    "codigo": "S5",
    "nome": "Remetente que não confere",
    "explicacao": "O nome diz uma coisa e o endereço diz outra. Empresa de verdade não escreve de conta de e-mail gratuita nem de número desconhecido. Confira quem está falando antes de ouvir o que ele diz.",
    "exemplo": "\"Seu Banco\" escrevendo de @email-gratis.com"
  }
];
/* @dados:fim */
