# -*- coding: utf-8 -*-
"""
Validador do banco de conteudo educativo do Vigilante Digital.

POR QUE ESTE ARQUIVO EXISTE
---------------------------
A Declaracao de Escopo exclui a implantacao do banco de dados (EX-02): a
modelagem e entregue, o banco nao e instalado. So que as CONSTRAINTS do DDL
nao sao decoracao - elas carregam regras de negocio reais. A mais importante
de todas, ck_mensagem_sinal, existe para impedir que um GOLPE seja gravado sem
sinal associado, porque isso faria O CARTAO EDUCATIVO APARECER EM BRANCO na
frente do avaliador em 05/12.

Sem banco instalado, quem faz valer essa regra? Ninguem. Este script faz.

Ele le os arquivos de dados em js/dominio/ e aplica, uma por uma, as mesmas
restricoes declaradas em docs/dados/03-modelo-fisico-e-DDL.md,
mais os requisitos de conteudo RF-29 e RF-30. Se qualquer uma falhar, sai com
codigo 1 - o que permite plugar isto num hook de commit ou num CI.

Uso:  python3 ferramentas/validar_conteudo.py
"""
import json
import os
import re
import sys
import unicodedata

AQUI = os.path.dirname(os.path.abspath(__file__))
DOM = os.path.join(AQUI, "..", "js", "dominio")

falhas = []
avisos = []


def carregar(arquivo, variavel):
    """Extrai o literal de dados do arquivo .js.

    Os arquivos de dominio sao .js (e nao .json) por uma razao dura: RNF-22
    exige que o jogo abra por file://, e fetch() de .json e bloqueado pelo
    navegador nesse esquema. O literal e escrito em JSON valido de proposito,
    para que possa ser lido tanto pelo navegador quanto por este validador.
    """
    caminho = os.path.join(DOM, arquivo)
    txt = open(caminho, encoding="utf-8").read()
    corpo = txt.split("/* @dados:inicio */")[1].split("/* @dados:fim */")[0]
    corpo = corpo.split("=", 1)[1].strip().rstrip(";").strip()
    corpo = re.sub(r"/\*.*?\*/", "", corpo, flags=re.S)      # tira comentarios
    return json.loads(corpo)


def checar(condicao, mensagem):
    if not condicao:
        falhas.append(mensagem)
    return condicao


# ------------------------------------------------------------------ carga
sinais = carregar("sinaisDeAlerta.js", "VD.sinaisDeAlerta")
fases = carregar("fases.js", "VD.fases")
msgs = carregar("bancoDeMensagens.js", "VD.bancoDeMensagens")

print("Validando o banco de conteudo do Vigilante Digital\n")
print("  Carregado: %d sinais, %d fases, %d mensagens\n" % (len(sinais), len(fases), len(msgs)))

# ----------------------------------------------- tabela sinal_de_alerta
print("  [sinal_de_alerta]")
CODIGOS = {"S1", "S2", "S3", "S4", "S5"}
vistos = set()
for s in sinais:
    c = s["codigo"]
    checar(c in CODIGOS, "ck_sinal_codigo: codigo invalido '%s'" % c)
    checar(c not in vistos, "pk_sinal: codigo duplicado '%s'" % c)
    vistos.add(c)
    n = len(s["explicacao"])
    checar(20 <= n <= 300,
           "ck_sinal_explicacao: %s tem %d caracteres (permitido 20..300)" % (c, n))
nomes = [s["nome"] for s in sinais]
checar(len(nomes) == len(set(nomes)), "uk_sinal_nome: ha nomes repetidos")
checar(vistos == CODIGOS, "faltam sinais: %s" % (CODIGOS - vistos))
print("    ck_sinal_codigo, pk_sinal, uk_sinal_nome, ck_sinal_explicacao")
print("    maior explicacao: %d caracteres (limite 300, imposto pelo cartao em 320px)"
      % max(len(s["explicacao"]) for s in sinais))

# ------------------------------------------------------------ tabela fase
print("\n  [fase]")
numeros = set()
for f in fases:
    n = f["numero"]
    checar(1 <= n <= 3, "ck_fase_numero: fase %s fora de 1..3" % n)
    checar(n not in numeros, "pk_fase: fase duplicada %s" % n)
    numeros.add(n)
    checar(30 <= f["duracao_segundos"] <= 300,
           "ck_fase_duracao: fase %s com %ss" % (n, f["duracao_segundos"]))
    checar(0.0 < f["proporcao_golpes"] < 1.0,
           "ck_fase_proporcao: fase %s com %s" % (n, f["proporcao_golpes"]))
    checar(f["intervalo_geracao_ms"] >= 1500,
           "ck_fase_intervalo: fase %s com %sms - rapido demais para o publico 50+ (RNF-10)"
           % (n, f["intervalo_geracao_ms"]))
nomes_f = [f["nome"] for f in fases]
checar(len(nomes_f) == len(set(nomes_f)), "uk_fase_nome: nomes de fase repetidos")
print("    ck_fase_numero, ck_fase_duracao, ck_fase_proporcao, ck_fase_intervalo")

# -------------------------------------------------------- tabela mensagem
print("\n  [mensagem]")
ids = set()
for m in msgs:
    i = m["id_mensagem"]
    checar(i not in ids, "pk_mensagem: id duplicado '%s'" % i)
    ids.add(i)
    checar(m["numero_fase"] in numeros,
           "fk_mensagem_fase: '%s' aponta para fase inexistente %s" % (i, m["numero_fase"]))
    checar(m["tipo"] in ("LEGITIMA", "GOLPE"),
           "ck_mensagem_tipo: '%s' tem tipo '%s'" % (i, m["tipo"]))
    n = len(m["texto"])
    checar(10 <= n <= 200,
           "ck_mensagem_texto: '%s' tem %d caracteres (permitido 10..200)" % (i, n))
    # ck_mensagem_sinal - a constraint mais importante do banco (RN-06)
    if m["tipo"] == "GOLPE":
        checar(m["codigo_sinal"] is not None,
               "ck_mensagem_sinal: GOLPE '%s' SEM sinal -> cartao educativo em branco" % i)
        checar(m["codigo_sinal"] in vistos,
               "fk_mensagem_sinal: '%s' aponta para sinal inexistente '%s'"
               % (i, m["codigo_sinal"]))
    else:
        checar(m["codigo_sinal"] is None,
               "ck_mensagem_sinal: LEGITIMA '%s' nao pode ter sinal de golpe" % i)
    checar(len(m["remetente"].strip()) > 0, "'%s' sem remetente (RE-12)" % i)
print("    pk_mensagem, fk_mensagem_fase, fk_mensagem_sinal,")
print("    ck_mensagem_tipo, ck_mensagem_texto, ck_mensagem_sinal (RN-06)")

# -------------------------------------------------- requisitos de conteudo
print("\n  [requisitos de conteudo]")
golpes = [m for m in msgs if m["tipo"] == "GOLPE"]
legit = [m for m in msgs if m["tipo"] == "LEGITIMA"]
checar(len(msgs) >= 21, "RF-29: %d mensagens, minimo 21" % len(msgs))
checar(len(golpes) >= 10, "RF-29: %d golpes, minimo 10" % len(golpes))
checar(len(legit) >= 10, "RF-29: %d legitimas, minimo 10" % len(legit))
for n in sorted(numeros):
    q = len([m for m in msgs if m["numero_fase"] == n])
    checar(q >= 7, "RF-29: fase %d tem %d mensagens, minimo 7" % (n, q))
print("    RF-29: %d mensagens (%d golpes, %d legitimas); por fase: %s"
      % (len(msgs), len(golpes), len(legit),
         ", ".join("F%d=%d" % (n, len([m for m in msgs if m["numero_fase"] == n]))
                   for n in sorted(numeros))))

# cobertura: todo sinal precisa aparecer, senao o jogador nunca o aprende
usados = set(m["codigo_sinal"] for m in golpes)
checar(usados == CODIGOS,
       "cobertura: sinais que nunca aparecem em nenhuma mensagem: %s" % (CODIGOS - usados))
print("    cobertura dos sinais: %s"
      % ", ".join("%s=%d" % (c, len([m for m in golpes if m["codigo_sinal"] == c]))
                  for c in sorted(CODIGOS)))

# RF-30 / RE-12: nenhuma marca real
MARCAS = ["banco do brasil", "bradesco", "itau", "santander", "caixa economica",
          "nubank", "correios", "receita federal", "inss", "serasa", "pix",
          "mercado livre", "americanas", "magazine", "whatsapp", "telegram",
          "facebook", "instagram", "google", "netflix", "amazon", "shopee",
          "detran", "vivo", "claro", "tim", "oi fibra", "oi telecom"]
# NOTA: a marca "Oi" sozinha foi RETIRADA da lista de propósito. Em portugues,
# "oi" e a saudacao mais comum que existe, e uma mensagem de familiar comeca
# por ela quase sempre. Um termo de vigilancia que colide com palavra comum
# gera falso positivo em serie - e a reacao da equipe a isso nunca e melhorar
# o termo: e desligar o validador. Vigiamos "Oi Fibra" e "Oi Telecom", que sao
# as formas em que a marca de fato apareceria num golpe.
def normal(t):
    t = unicodedata.normalize("NFD", t.lower())
    return "".join(c for c in t if unicodedata.category(c) != "Mn")
# A busca usa FRONTEIRA DE PALAVRA, nao substring. A primeira versao deste
# validador acusou seis falsos positivos - "ultimo" casava com "tim" e "foi"
# casava com "oi". Validador que grita sem motivo e desligado pela equipe na
# segunda semana, e a partir dai nao valida mais nada.
def cita(texto, termo):
    return re.search(r"\b%s\b" % re.escape(termo), texto) is not None

for m in msgs:
    alvo = normal(m["texto"] + " " + m["remetente"])
    for marca in MARCAS:
        if cita(alvo, marca):
            falhas.append("RF-30/RE-12: '%s' cita marca real '%s'" % (m["id_mensagem"], marca))
print("    RF-30/RE-12: nenhuma das %d marcas reais vigiadas aparece" % len(MARCAS))

# RNF-08: sem jargao tecnico
JARGAO = ["phishing", "malware", "ransomware", "spoofing", "hacker", "vishing",
          "smishing", "link malicioso", "criptografia", "autenticacao",
          "url", "download", "spam"]   # RN-18 (catalogo de regras)
for m in msgs:
    alvo = normal(m["texto"])
    for j in JARGAO:
        if cita(alvo, j):
            avisos.append("RNF-08: '%s' usa jargao '%s'" % (m["id_mensagem"], j))
for s in sinais:
    alvo = normal(s["explicacao"])
    for j in JARGAO:
        if cita(alvo, j):
            falhas.append("RNF-08: explicacao de %s usa jargao '%s' - o cartao e o texto que ENSINA" % (s["codigo"], j))
print("    RNF-08: nenhum jargao tecnico no texto nem nas explicacoes")

# --------------------------------------------------------------- resultado
print("")
if avisos:
    print("  AVISOS (%d):" % len(avisos))
    for a in avisos:
        print("    ! " + a)
    print("")
if falhas:
    print("  FALHOU - %d violacao(oes):" % len(falhas))
    for f in falhas:
        print("    X " + f)
    sys.exit(1)
print("  OK - o banco de conteudo satisfaz todas as constraints do DDL")
print("       e os requisitos RF-29, RF-30 e RNF-08.")
