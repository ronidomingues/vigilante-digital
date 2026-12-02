# -*- coding: utf-8 -*-
"""
Gerador dos tokens de design do Vigilante Digital.

LE:      design/tokens.json                       (fonte unica de verdade)
ESCREVE: css/tokens.css                           (usado pelo jogo)
         docs/.../04-paleta-e-tipografia.md       (referencia para outros documentos)
         assets/marca/paleta.png                  (folha de amostras p/ relatorio e slides)
CONFERE: docs/.../02-guia-de-estilo-acessivel.md  (avisa se divergir)

Os dois docs/... so sao escritos/conferidos se a pasta DOCS existir.

POR QUE ESTE SCRIPT EXISTE
--------------------------
A paleta ja aparecia em dois documentos. Um terceiro repetindo os mesmos numeros
recriaria exatamente o defeito do SM-008: dez razoes de contraste transcritas a
mao, todas erradas, uma delas classificada como AAA sendo AA.

A solucao nao e "conferir com mais cuidado" - e tirar o numero da mao humana.
Aqui, NENHUMA razao de contraste e digitada: todas sao calculadas pela formula
oficial da WCAG 2.1 a cada execucao. O documento de referencia e SAIDA, nao fonte.

E o script vai um passo alem: ele LE de volta o Guia de Estilo e compara os
numeros publicados la com os calculados. Se alguem editar um a mao, aparece.

Uso:  python3 ferramentas/gerar_tokens.py
"""
import json
import os
import re
import sys

AQUI = os.path.dirname(os.path.abspath(__file__))
RAIZ = os.path.join(AQUI, "..")
DOCS = os.path.join(RAIZ, "..", "docs", "02-analise-sistemas", "prototipos")
TOKENS = os.path.join(RAIZ, "design", "tokens.json")

falhas = []


# ------------------------------------------------------------ WCAG 2.1
# A formula mora em paleta.py, num lugar so do projeto inteiro.
from paleta import luminancia, contraste, br


def classificar(r, cor=None):
    """AAA = 7:1, AA = 4.5:1 - criterios de TEXTO.

    Cor que nao e texto nao se classifica por criterio de texto. Rotular o
    cenario decorativo de "REPROVA" seria comunicar defeito onde ha projeto:
    ele e discreto de proposito, e o minimo dele e um MAXIMO.
    """
    if cor is not None:
        if "maximo" in cor:
            return "decorativo"
        if cor.get("contorno"):
            return "arte"
    return "AAA" if r >= 7.0 else ("AA" if r >= 4.5 else "REPROVA")


def br(x):
    """Formata com virgula decimal - o documento e em portugues."""
    return ("%.2f" % x).replace(".", ",")


# --------------------------------------------------------------- carga
T = json.load(open(TOKENS, encoding="utf-8"))
CORES = {c["token"]: c for c in T["cores"]}
FUNDO = CORES["fundo"]["hex"]

print("Gerando tokens de design do Vigilante Digital\n")

# ------------------------------------------------- calculo dos contrastes
for c in T["cores"]:
    if c.get("papel") in ("fundo", "sobreposto"):
        c["contraste"] = None
        continue
    r = contraste(c["hex"], FUNDO)
    c["contraste"] = r
    c["classe"] = classificar(r, c)
    if "minimo" in c and r < c["minimo"]:
        falhas.append("%s: %s:1 contra o fundo, minimo %s (%s)"
                      % (c["token"], br(r), c["minimo"], c.get("requisito", "")))
    if "maximo" in c and r > c["maximo"]:
        falhas.append("%s: %s:1 contra o fundo, MAXIMO %s - chamativo demais para decoracao"
                      % (c["token"], br(r), c["maximo"]))

for k in T["combinacoes"]:
    r = contraste(CORES[k["frente"]]["hex"], CORES[k["atras"]]["hex"])
    k["contraste"] = r
    k["classe"] = classificar(r)
    if r < k["minimo"]:
        falhas.append("%s sobre %s: %s:1, minimo %s"
                      % (k["frente"], k["atras"], br(r), k["minimo"]))

# tipografia: o piso absoluto nao pode ser furado
piso = T["tipografia"]["piso_absoluto_px"]
for e in T["tipografia"]["escala"]:
    for onde in ("desktop", "mobile"):
        if e[onde] < piso:
            falhas.append("%s (%s) = %dpx, abaixo do piso de %dpx (RNF-03)"
                          % (e["token"], onde, e[onde], piso))

print("  Contraste sobre --fundo (%s):" % FUNDO)
for c in T["cores"]:
    if c["contraste"] is None:
        continue
    lim = ("min %.1f" % c["minimo"]) if "minimo" in c else (
          ("max %.1f" % c["maximo"]) if "maximo" in c else "arte")
    print("    %-13s %-8s %6s:1  %-4s  %s"
          % (c["token"], c["hex"], br(c["contraste"]), c["classe"], lim))

# ----------------------------------------------------------- css/tokens.css
def gerar_css():
    L = ["/* ==========================================================================",
         "   Vigilante Digital - tokens de design",
         "   ARQUIVO GERADO por ferramentas/gerar_tokens.py a partir de design/tokens.json",
         "   NAO EDITE A MAO: altere o JSON e rode o gerador.",
         "",
         "   Toda razao de contraste nos comentarios abaixo foi CALCULADA, nunca digitada.",
         "   ========================================================================== */",
         "", ":root {", "  /* --- cores base --- */"]
    grupo_atual = "base"
    for c in T["cores"]:
        if c["grupo"] != grupo_atual:
            grupo_atual = c["grupo"]
            L.append("")
            L.append("  /* --- cores %s --- */" % grupo_atual)
        if c["contraste"] is None:
            nota = "referencia" if c.get("papel") == "fundo" else "sobre cor semantica"
        else:
            nota = "%s:1 %s" % (br(c["contraste"]), c.get("classe", ""))
        L.append("  --%-12s %s;%s/* %s */"
                 % (c["token"] + ":", c["hex"], " " * 3, nota))
    tp = T["tipografia"]
    L += ["", "  /* --- tipografia --- */",
          "  --fonte-principal: %s;" % tp["familia"]]
    for e in tp["escala"]:
        L.append("  --%-16s %srem;  /* %dpx - %s */"
                 % (e["token"] + ":", ("%g" % (e["desktop"] / 16.0)), e["desktop"], e["uso"]))
    L += ["  --altura-linha:    %s;" % tp["altura-linha"],
          "  --espaco-letra:    %s;" % tp["espaco-letra"],
          "  --largura-texto:   %s;" % tp["largura-max-texto"],
          "", "  /* --- dimensoes --- */"]
    for d in T["dimensoes"]:
        L.append("  --%-16s %s;%s/* %s */"
                 % (d["token"] + ":", d["valor"], " " * 2, d["uso"]))
    L += ["}", "", "/* --- telas estreitas: a escala desce, o piso de 18px nunca --- */",
          "@media (max-width: 480px) {", "  :root {"]
    for e in tp["escala"]:
        if e["mobile"] != e["desktop"]:
            L.append("    --%-16s %srem;  /* %dpx */"
                     % (e["token"] + ":", ("%g" % (e["mobile"] / 16.0)), e["mobile"]))
    for d in T["dimensoes"]:
        if "mobile" in d:
            L.append("    --%-16s %s;" % (d["token"] + ":", d["mobile"]))
    L += ["  }", "}", "",
          "/* --- fonte embutida localmente (RNF-23: zero dependencia externa) --- */",
          "@font-face {", '  font-family: "Atkinson Hyperlegible";',
          '  src: url("../assets/fontes/AtkinsonHyperlegible-Regular.woff2") format("woff2");',
          "  font-weight: 400;  font-style: normal;  font-display: swap;", "}",
          "@font-face {", '  font-family: "Atkinson Hyperlegible";',
          '  src: url("../assets/fontes/AtkinsonHyperlegible-Bold.woff2") format("woff2");',
          "  font-weight: 700;  font-style: normal;  font-display: swap;", "}", "",
          "/* --- pixel art nitida (DEC-14) --- */",
          "canvas, img.sprite {", "  image-rendering: pixelated;",
          "  image-rendering: crisp-edges;  /* reserva para Firefox antigo */", "}", "",
          "/* --- foco sempre visivel (RNF-11). Nunca use outline: none --- */",
          "*:focus-visible {",
          "  outline: var(--foco-largura) solid var(--destaque);",
          "  outline-offset: var(--foco-offset);", "}", "",
          "/* --- respeita quem pediu menos movimento --- */",
          "@media (prefers-reduced-motion: reduce) {",
          "  *, *::before, *::after {",
          "    animation-duration: 0.01ms !important;",
          "    transition-duration: 0.01ms !important;", "  }", "}", ""]
    cam = os.path.join(RAIZ, "css", "tokens.css")
    open(cam, "w", encoding="utf-8").write("\n".join(L))
    print("\n  css/tokens.css                  %d linhas" % len(L))


# ------------------------------------------------ auditoria do Guia de Estilo
def auditar_guia():
    """Le o Guia de Estilo e confere se os numeros publicados batem.

    E a peca que impede o SM-008 de acontecer de novo: nao basta o gerador
    estar certo se um documento vizinho continua publicando o numero antigo.
    """
    cam = os.path.join(DOCS, "02-guia-de-estilo-acessivel.md")
    if not os.path.exists(cam):
        return
    txt = open(cam, encoding="utf-8").read()
    divergencias = []

    # Casa por NOME DE TOKEN, nunca por hex: dois tokens podem compartilhar o
    # mesmo hex (--texto-suave e --calca sao ambos #3D3D3D) e a busca por hex
    # atribuia a linha de um ao outro. Linhas com "sobre" sao COMBINACAO de
    # duas cores e se conferem na volta seguinte, nao aqui.
    for c in T["cores"]:
        if c["contraste"] is None:
            continue
        for linha in txt.split("\n"):
            # (?![\w-]) e nao \b: "--texto\b" casaria dentro de
            # "--texto-suave", porque o hifen ja e fronteira de palavra.
            if not re.search(r"--%s(?![\w-])" % re.escape(c["token"]), linha):
                continue
            if "sobre" in linha.lower():
                continue
            m = re.search(r"(\d+[.,]\d+):1", linha)
            if m:
                publicado = float(m.group(1).replace(",", "."))
                if abs(publicado - c["contraste"]) > 0.05:
                    divergencias.append(
                        "%-13s guia publica %s:1, calculado %s:1"
                        % (c["token"], m.group(1), br(c["contraste"])))

    for k in T["combinacoes"]:
        for linha in txt.split("\n"):
            low = linha.lower()
            if "sobre" not in low or ("--%s" % k["atras"]) not in linha:
                continue
            m = re.search(r"(\d+[.,]\d+):1", linha)
            if m:
                publicado = float(m.group(1).replace(",", "."))
                if abs(publicado - k["contraste"]) > 0.05:
                    divergencias.append(
                        "%s sobre %s: guia publica %s:1, calculado %s:1"
                        % (k["frente"], k["atras"], m.group(1), br(k["contraste"])))
    print("\n  Auditoria do Guia de Estilo Acessivel:")
    if divergencias:
        print("    DIVERGENCIA em %d linha(s):" % len(divergencias))
        for d in sorted(set(divergencias)):
            print("      " + d)
        print("    -> a fonte de verdade e design/tokens.json; corrija o guia")
        falhas.append("Guia de Estilo publica %d numero(s) divergente(s)"
                      % len(set(divergencias)))
    else:
        print("    OK - todos os numeros publicados batem com o calculado")


# ----------------------------------------------------- folha de amostras PNG
def gerar_amostras():
    from PIL import Image, ImageDraw, ImageFont
    fonte_cam = os.path.join(RAIZ, "assets", "fontes", "AtkinsonHyperlegible-Regular.ttf")
    fonte_neg = os.path.join(RAIZ, "assets", "fontes", "AtkinsonHyperlegible-Bold.ttf")
    F = lambda p, t: ImageFont.truetype(p, t)
    visiveis = [c for c in T["cores"] if c["grupo"] in ("base", "semantica", "cenario")]
    arte = [c for c in T["cores"] if c["grupo"] == "arte"]
    LARG, ALT_L = 1100, 86
    alt = 150 + len(visiveis) * ALT_L + 70 + ((len(arte) + 5) // 6) * 90
    img = Image.new("RGB", (LARG, alt), (245, 241, 232))
    d = ImageDraw.Draw(img)
    d.text((40, 36), "Vigilante Digital — paleta", font=F(fonte_neg, 40), fill=(26, 26, 26))
    d.text((40, 90), "razões de contraste calculadas pela fórmula WCAG 2.1, não transcritas",
           font=F(fonte_cam, 19), fill=(61, 61, 61))
    y = 150
    for c in visiveis:
        hexa = c["hex"]
        rgb = tuple(int(hexa.lstrip("#")[i:i + 2], 16) for i in (0, 2, 4))
        d.rectangle([40, y, 190, y + 66], fill=rgb, outline=(74, 74, 74), width=2)
        d.text((210, y + 4), "--" + c["token"], font=F(fonte_neg, 26), fill=(26, 26, 26))
        d.text((210, y + 38), c["uso"][:58], font=F(fonte_cam, 18), fill=(61, 61, 61))
        d.text((760, y + 4), hexa, font=F(fonte_cam, 24), fill=(26, 26, 26))
        if c["contraste"] is not None:
            d.text((900, y + 4), br(c["contraste"]) + ":1", font=F(fonte_neg, 24), fill=(26, 26, 26))
            d.text((900, y + 38), c["classe"], font=F(fonte_cam, 18), fill=(61, 61, 61))
        else:
            d.text((900, y + 4), "—", font=F(fonte_cam, 24), fill=(61, 61, 61))
        y += ALT_L
    y += 20
    d.text((40, y), "cores de arte — silhueta garantida pelo contorno #1A1A1A",
           font=F(fonte_neg, 22), fill=(26, 26, 26))
    y += 44
    for i, c in enumerate(arte):
        x = 40 + (i % 6) * 175
        yy = y + (i // 6) * 90
        rgb = tuple(int(c["hex"].lstrip("#")[j:j + 2], 16) for j in (0, 2, 4))
        d.rectangle([x, yy, x + 150, yy + 44], fill=rgb, outline=(74, 74, 74), width=2)
        d.text((x, yy + 50), c["token"], font=F(fonte_cam, 17), fill=(26, 26, 26))
    cam = os.path.join(RAIZ, "assets", "marca", "paleta.png")
    img.save(cam)
    print("  assets/marca/paleta.png         %dx%d" % img.size)


# ------------------------------------------------------- documento markdown
def gerar_doc():
    # Os docs do projeto hoje sao PDFs compilados; a pasta de .md so existe
    # quando a documentacao-fonte esta ao lado. Sem ela, pula e segue.
    if not os.path.isdir(DOCS):
        print("  docs/.../04-paleta-e-tipografia.md  pulado (pasta de docs ausente)")
        return
    L = []
    A = L.append
    A("# PALETA E TIPOGRAFIA — REFERÊNCIA DE TOKENS")
    A("")
    A("| Campo | Valor |")
    A("|---|---|")
    A("| **Produto** | Vigilante Digital |")
    A("| **Projeto** | GWM-2026.2 |")
    A("| **Versão** | 1.0 |")
    A("| **Autor** | 🎩 `[AS]` |")
    A("| **Pacote EAP** | 1.3.4.2 |")
    A("| **Natureza** | ⚙️ **DOCUMENTO GERADO** — não edite à mão |")
    A("| **Fonte** | `vigilante-digital/design/tokens.json` |")
    A("| **Gerador** | `vigilante-digital/ferramentas/gerar_tokens.py` |")
    A("")
    A("---")
    A("")
    A("## ⚙️ Este documento é gerado. Por quê.")
    A("")
    A("A paleta já aparecia no **Guia de Estilo Acessível** e no **Manual da Marca**. Um terceiro")
    A("documento repetindo os mesmos números recriaria, letra por letra, o defeito registrado em")
    A("**SM-008**: dez razões de contraste calculadas à mão, transcritas, e todas erradas — uma")
    A("delas exibindo o selo AAA quando era AA.")
    A("")
    A("> 🔥 **A correção de um erro de transcrição não é transcrever com mais cuidado.**")
    A("> É parar de transcrever. Nenhum número desta página foi digitado: todos são calculados")
    A("> pela fórmula oficial da WCAG 2.1 a cada execução do gerador, a partir de um único")
    A("> arquivo de origem. Se a paleta mudar, esta página muda junto — ou não existe.")
    A("")
    A("**Como usar em outro documento:** cite o token (`--destaque`), nunca o valor (`#0D47A1`).")
    A("Token é estável; valor muda. Documento que copia o valor nasce desatualizado.")
    A("")
    A("---")
    A("")
    A("## 1. CORES")
    A("")
    A("Fundo de referência: **`%s`** (`--fundo`). Todas as razões abaixo são contra ele." % FUNDO)
    A("")
    for grupo, titulo in (("base", "1.1. Base"), ("semantica", "1.2. Semânticas"),
                          ("cenario", "1.3. Cenário")):
        itens = [c for c in T["cores"] if c["grupo"] == grupo]
        if not itens:
            continue
        A("### %s" % titulo)
        A("")
        A("| Token | Hex | Uso | Contraste | Nível | Exigência |")
        A("|---|---|---|---|---|---|")
        for c in itens:
            if c["contraste"] is None:
                ct, cl = "—", "—"
            else:
                ct, cl = "**%s:1**" % br(c["contraste"]), c["classe"]
            if "minimo" in c:
                ex = "mín. %.1f:1 · %s" % (c["minimo"], c.get("requisito", ""))
            elif "maximo" in c:
                ex = "**máx. %.1f:1** · %s" % (c["maximo"], c.get("requisito", ""))
            else:
                ex = "—"
            A("| `--%s` | `%s` | %s | %s | %s | %s |"
              % (c["token"], c["hex"], c["uso"], ct, cl, ex))
        A("")
    A("> ⚠️ **`--cenario` é o único token com contraste MÁXIMO, e não mínimo.** Ele é decoração:")
    A("> precisa ambientar a fase sem competir com as mensagens, que são o conteúdo. O erro")
    A("> clássico é fazer um fundo bonito e descobrir, no teste com usuário, que a pessoa de 63")
    A("> anos não acha mais o avatar. Fundo de jogo educativo tem uma função só: não atrapalhar.")
    A("")
    A("### 1.4. Cores de arte")
    A("")
    A("Preenchimentos internos dos sprites. **A silhueta é garantida pelo contorno `%s`**"
      % CORES["texto"]["hex"])
    A("(%s:1 sobre o fundo), aplicado automaticamente pelo gerador de sprites — por isso estes"
      % br(contraste(CORES["texto"]["hex"], FUNDO)))
    A("tons não precisam atingir o mínimo sozinhos.")
    A("")
    A("| Token | Hex | Uso | Contraste sobre o fundo |")
    A("|---|---|---|---|")
    for c in [c for c in T["cores"] if c["grupo"] == "arte"]:
        A("| `--%s` | `%s` | %s | %s:1 |" % (c["token"], c["hex"], c["uso"], br(c["contraste"])))
    A("")
    A("### 1.5. Combinações verificadas")
    A("")
    A("| Frente | Atrás | Uso | Contraste | Nível | Mínimo |")
    A("|---|---|---|---|---|---|")
    for k in T["combinacoes"]:
        A("| `--%s` | `--%s` | %s | **%s:1** | %s | %.1f:1 |"
          % (k["frente"], k["atras"], k["uso"], br(k["contraste"]), k["classe"], k["minimo"]))
    A("")
    A("---")
    A("")
    A("## 2. TIPOGRAFIA")
    A("")
    tp = T["tipografia"]
    A("| Campo | Valor |")
    A("|---|---|")
    A("| Família | `%s` |" % tp["familia"])
    A("| Licença | %s |" % tp["licenca"])
    A("| Arquivos | %s |" % " · ".join("`%s`" % a for a in tp["arquivos"]))
    A("| Altura de linha | %s |" % tp["altura-linha"])
    A("| Espaço entre letras | %s |" % tp["espaco-letra"])
    A("| Largura máxima de texto | %s |" % tp["largura-max-texto"])
    A("")
    A("> 📚 **A Atkinson Hyperlegible foi criada pelo Braille Institute para baixa visão.** Ela")
    A("> diferencia os caracteres que mais se confundem — `I l 1`, `O 0`, `rn m`. A fonte está")
    A("> **embutida em `assets/fontes/`**, nunca carregada do Google Fonts: o jogo precisa abrir")
    A("> por `file://` numa máquina sem internet (RNF-22, RNF-23, Plano B do risco R-09).")
    A("")
    A("### 2.1. Escala")
    A("")
    A("| Token | Desktop | Mobile (≤480px) | Uso | Requisito |")
    A("|---|---|---|---|---|")
    for e in tp["escala"]:
        A("| `--%s` | **%dpx** | %dpx | %s | %s |"
          % (e["token"], e["desktop"], e["mobile"], e["uso"], e.get("requisito", "—")))
    A("")
    A("> 🔒 **%dpx é o piso absoluto — nenhum texto do produto pode ser menor.** Se algo não cabe"
      % tp["piso_absoluto_px"])
    A("> em %dpx, a solução é **reduzir o texto**, jamais reduzir a fonte. O gerador falha se"
      % tp["piso_absoluto_px"])
    A("> qualquer valor da escala furar esse piso, em qualquer largura de tela.")
    A("")
    A("---")
    A("")
    A("## 3. DIMENSÕES")
    A("")
    A("| Token | Valor | Mobile | Uso | Requisito |")
    A("|---|---|---|---|---|")
    for d in T["dimensoes"]:
        A("| `--%s` | **%s** | %s | %s | %s |"
          % (d["token"], d["valor"], d.get("mobile", "—"), d["uso"], d.get("requisito", "—")))
    A("")
    A("---")
    A("")
    A("## 4. ONDE ESTES TOKENS VIVEM")
    A("")
    A("| Arquivo | Papel |")
    A("|---|---|")
    A("| `design/tokens.json` | **Fonte única de verdade.** Editar aqui |")
    A("| `css/tokens.css` | Gerado — consumido pelo jogo |")
    A("| Este documento | Gerado — referência para os demais documentos |")
    A("| `assets/marca/paleta.png` | Gerado — folha de amostras para relatório e slides |")
    A("| `ferramentas/gerar_sprites.py` | Lê a paleta daqui; falha se alguma cor violar o mínimo |")
    A("| `ferramentas/gerar_marca.py` | Lê a paleta daqui |")
    A("")
    A("```")
    A("   design/tokens.json")
    A("        │")
    A("        ├──▶ css/tokens.css            (o jogo consome)")
    A("        ├──▶ 04-paleta-e-tipografia.md (os documentos citam)")
    A("        ├──▶ assets/marca/paleta.png   (relatório e apresentação)")
    A("        ├──▶ gerar_sprites.py          (a arte obedece)")
    A("        └──▶ gerar_marca.py            (a marca obedece)")
    A("```")
    A("")
    A("> 🎯 **Repare que a seta nunca aponta para trás.** Nada consome um valor e o republica:")
    A("> tudo deriva do mesmo ponto. É o que torna impossível a divergência que a SM-008 registrou")
    A("> — e é a mesma ideia das cinco regras de arquitetura verificáveis por `grep` do Diagrama")
    A("> de Componentes §1.2. Regra que não tem como ser verificada é intenção, não regra.")
    A("")
    A("---")
    A("*Documento gerado por `gerar_tokens.py` · Vigilante Digital · GWM-2026.2*")
    cam = os.path.join(DOCS, "04-paleta-e-tipografia.md")
    open(cam, "w", encoding="utf-8").write("\n".join(L) + "\n")
    print("  docs/.../04-paleta-e-tipografia.md  %d linhas" % len(L))


def gerar_cores_tex():
    """Cores de marca para os documentos LaTeX - mesma fonte unica."""
    L = ["%% GERADO por ferramentas/gerar_tokens.py - nao edite a mao",
         "%% Cores da marca Vigilante Digital, de design/tokens.json",
         "\\RequirePackage{xcolor}", ""]
    for c in T["cores"]:
        nome = "VD" + c["token"].replace("-", "")
        L.append("\\definecolor{%s}{HTML}{%s}  %% --%s"
                 % (nome, c["hex"].lstrip("#").upper(), c["token"]))
    L += ["", "%% apelidos usados pelos arquivos de logo",
          "\\colorlet{VDazul}{VDdestaque}",
          "\\colorlet{VDescuro}{VDtexto}",
          "\\colorlet{VDclaro}{VDfundo}",
          "\\colorlet{VDverde}{VDlegitima}",
          "\\colorlet{VDcinza}{VDtextosuave}", ""]
    cam = os.path.join(RAIZ, "assets", "marca", "cores.tex")
    open(cam, "w", encoding="utf-8").write("\n".join(L))
    print("  assets/marca/cores.tex          %d cores" % len(T["cores"]))


gerar_css()
gerar_cores_tex()
gerar_doc()
gerar_amostras()
auditar_guia()

print("")
if falhas:
    print("  FALHOU - %d violacao(oes):" % len(falhas))
    for f in falhas:
        print("    X " + f)
    sys.exit(1)
print("  OK - todos os tokens dentro das exigencias declaradas.")
