# -*- coding: utf-8 -*-
"""
Gerador de sprites do Vigilante Digital.

Os PNG em assets/sprites/ sao ARTEFATOS GERADOS. Nao os edite a mao:
altere este script e rode `python3 ferramentas/gerar_sprites.py`.

Toda cor sai da paleta verificada do Guia de Estilo Acessivel
(docs/02-analise-sistemas/prototipos/02-guia-de-estilo-acessivel.md).
Nenhuma cor nova entra sem razao de contraste calculada - a funcao
verificar_contraste() ao final falha o build se alguma violar o minimo.
"""
from PIL import Image, ImageDraw
import math
import os

AQUI = os.path.dirname(os.path.abspath(__file__))
SAIDA = os.path.join(AQUI, "..", "assets", "sprites")
ESCALA = 1          # PNG em 1x; a escala >=2x e feita no Canvas (DEC-14)
TILE = 32

# ---------------------------------------------------------------- paleta
P = {
    "fundo":        "#F5F1E8",
    "texto":        "#1A1A1A",
    "texto_suave":  "#3D3D3D",
    "borda":        "#4A4A4A",
    "legitima":     "#1B5E20",
    "golpe":        "#8B1A1A",
    "destaque":     "#0D47A1",
    "atencao":      "#7A4E00",
    # --- tons de arte (silhueta garantida pelo contorno escuro) ---
    "pele":         "#C68642",
    "pele_sombra":  "#8D5A2B",
    "cabelo":       "#6D6D6D",   # grisalho: o avatar tem a idade do jogador
    "cabelo_luz":   "#9E9E9E",
    "camisa_luz":   "#1565C0",
    "calca":        "#3D3D3D",
    "branco":       "#F5F1E8",
    # --- cenario: decorativo, contraste MINIMO de proposito ---
    "cenario":      "#E8E2D4",   # ~1,10:1 sobre o fundo
}

def hex2rgb(h):
    h = h.lstrip("#")
    return tuple(int(h[i:i+2], 16) for i in (0, 2, 4))

# ---------------------------------------------------------------- canvas
class C:
    def __init__(self, w=TILE, h=TILE):
        self.w, self.h = w, h
        self.p = [[None] * w for _ in range(h)]

    def set(self, x, y, cor):
        if cor is not None and 0 <= x < self.w and 0 <= y < self.h:
            self.p[y][x] = cor

    def get(self, x, y):
        if 0 <= x < self.w and 0 <= y < self.h:
            return self.p[y][x]
        return None

    def rect(self, x0, y0, x1, y1, cor):
        for y in range(y0, y1 + 1):
            for x in range(x0, x1 + 1):
                self.set(x, y, cor)

    def moldura(self, x0, y0, x1, y1, cor, esp=1):
        for i in range(esp):
            for x in range(x0 + i, x1 - i + 1):
                self.set(x, y0 + i, cor); self.set(x, y1 - i, cor)
            for y in range(y0 + i, y1 - i + 1):
                self.set(x0 + i, y, cor); self.set(x1 - i, y, cor)

    def moldura_tracejada(self, x0, y0, x1, y1, cor, traco=3, vao=2):
        per = traco + vao
        i = 0
        for x in range(x0, x1 + 1):
            if i % per < traco:
                self.set(x, y0, cor); self.set(x, y1, cor)
            i += 1
        i = 0
        for y in range(y0, y1 + 1):
            if i % per < traco:
                self.set(x0, y, cor); self.set(x1, y, cor)
            i += 1

    def disco(self, cx, cy, r, cor):
        for y in range(cy - r, cy + r + 1):
            for x in range(cx - r, cx + r + 1):
                if (x - cx) ** 2 + (y - cy) ** 2 <= r * r:
                    self.set(x, y, cor)

    def poligono(self, pts, cor):
        m = Image.new("1", (self.w, self.h), 0)
        ImageDraw.Draw(m).polygon(pts, fill=1)
        mp = m.load()
        for y in range(self.h):
            for x in range(self.w):
                if mp[x, y]:
                    self.set(x, y, cor)

    def estrela(self, cx, cy, r_ext, r_int, pontas, cor):
        pts = []
        for i in range(pontas * 2):
            r = r_ext if i % 2 == 0 else r_int
            a = -math.pi / 2 + i * math.pi / pontas
            pts.append((cx + r * math.cos(a), cy + r * math.sin(a)))
        self.poligono(pts, cor)

    def contornar(self, cor="texto"):
        """Contorno escuro em volta de tudo que foi desenhado.
        Garante silhueta legivel sobre QUALQUER fundo - e o que sustenta
        RNF-01 sem depender da cor de preenchimento."""
        novos = []
        for y in range(self.h):
            for x in range(self.w):
                if self.p[y][x] is None:
                    if any(self.get(x + dx, y + dy) not in (None, cor)
                           for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))):
                        novos.append((x, y))
        for x, y in novos:
            self.set(x, y, cor)

    def imagem(self):
        img = Image.new("RGBA", (self.w, self.h), (0, 0, 0, 0))
        pa = img.load()
        for y in range(self.h):
            for x in range(self.w):
                c = self.p[y][x]
                if c is not None:
                    pa[x, y] = hex2rgb(P[c]) + (255,)
        return img

def folha(quadros, cols, nome):
    """Monta uma spritesheet e grava."""
    n = len(quadros)
    linhas = (n + cols - 1) // cols
    w, h = quadros[0].w, quadros[0].h
    img = Image.new("RGBA", (cols * w, linhas * h), (0, 0, 0, 0))
    for i, q in enumerate(quadros):
        img.paste(q.imagem(), ((i % cols) * w, (i // cols) * h))
    if ESCALA > 1:
        img = img.resize((img.width * ESCALA, img.height * ESCALA), Image.NEAREST)
    cam = os.path.join(SAIDA, nome)
    img.save(cam)
    print("  %-28s %dx%d  (%d quadros)" % (nome, img.width, img.height, n))

# ---------------------------------------------------------------- avatar
def avatar(direcao, frame):
    """32x32. direcao: baixo|cima|esq|dir. frame 0..3 (ciclo de caminhada)."""
    c = C()
    passo = frame in (1, 3)
    b = 1 if passo else 0          # leve balanco do corpo ao caminhar

    # ---- cabeca
    topo = 4 + b
    c.rect(11, topo + 4, 20, topo + 10, "pele")          # rosto
    c.rect(10, topo + 5, 10, topo + 9, "pele_sombra")    # laterais
    c.rect(21, topo + 5, 21, topo + 9, "pele_sombra")
    # cabelo grisalho
    c.rect(11, topo, 20, topo + 3, "cabelo")
    c.rect(10, topo + 1, 10, topo + 4, "cabelo")
    c.rect(21, topo + 1, 21, topo + 4, "cabelo")
    c.rect(12, topo, 19, topo, "cabelo_luz")

    if direcao == "baixo":
        c.rect(13, topo + 6, 14, topo + 7, "texto")      # olhos
        c.rect(17, topo + 6, 18, topo + 7, "texto")
        c.rect(14, topo + 9, 17, topo + 9, "pele_sombra")  # boca
    elif direcao == "cima":
        c.rect(10, topo, 21, topo + 8, "cabelo")         # so a nuca
        c.rect(11, topo + 1, 20, topo + 2, "cabelo_luz")
    else:
        dx = 1 if direcao == "dir" else -1
        ox = 16 + dx * 3
        c.rect(ox, topo + 6, ox + 1, topo + 7, "texto")  # um olho (perfil)
        nx = 21 if direcao == "dir" else 10
        c.set(nx, topo + 7, "pele")                      # nariz, na borda do rosto
        c.set(nx, topo + 8, "pele_sombra")
        # cabelo cobre o lado oposto ao rosto
        if direcao == "dir":
            c.rect(10, topo + 4, 13, topo + 9, "cabelo")
        else:
            c.rect(18, topo + 4, 21, topo + 9, "cabelo")

    # ---- tronco
    ty = topo + 11
    c.rect(11, ty, 20, ty + 8, "destaque")
    c.rect(12, ty, 19, ty + 1, "camisa_luz")             # luz no ombro

    # emblema do escudo no peito (so de frente)
    if direcao == "baixo":
        c.rect(13, ty + 2, 18, ty + 4, "branco")
        c.rect(14, ty + 5, 17, ty + 5, "branco")
        c.rect(15, ty + 6, 16, ty + 6, "branco")

    # ---- bracos (balancam em contrafase com as pernas)
    bal = {0: 0, 1: 2, 2: 0, 3: -2}[frame]
    if frame == 2:
        bal = 0
    c.rect(9, ty + 1 - bal, 10, ty + 6 - bal, "pele")
    c.rect(21, ty + 1 + bal, 22, ty + 6 + bal, "pele")

    # ---- pernas
    py = ty + 9
    if frame == 1:
        c.rect(12, py, 14, py + 4, "calca"); c.rect(17, py, 19, py + 3, "calca")
        c.rect(11, py + 5, 14, py + 6, "texto"); c.rect(17, py + 4, 20, py + 5, "texto")
    elif frame == 3:
        c.rect(12, py, 14, py + 3, "calca"); c.rect(17, py, 19, py + 4, "calca")
        c.rect(11, py + 4, 14, py + 5, "texto"); c.rect(17, py + 5, 20, py + 6, "texto")
    else:
        c.rect(12, py, 14, py + 4, "calca"); c.rect(17, py, 19, py + 4, "calca")
        c.rect(12, py + 5, 15, py + 6, "texto"); c.rect(16, py + 5, 19, py + 6, "texto")

    c.contornar()
    return c

# ---------------------------------------------------------------- mensagens
def mensagem(tipo):
    """Os 3 canais redundantes do Guia de Estilo secao 2:
    icone + forma (canto/borda) + cor. Legivel em escala de cinza."""
    c = C()
    if tipo == "legitima":
        cor = "legitima"
        c.rect(4, 7, 27, 24, "fundo")                 # corpo do cartao
        c.moldura(3, 6, 28, 25, cor, esp=2)           # borda CONTINUA
        for x, y in ((3, 6), (28, 6), (3, 25), (28, 25)):   # canto ARREDONDADO
            c.set(x, y, None)
        c.set(4, 7, cor); c.set(27, 7, cor); c.set(4, 24, cor); c.set(27, 24, cor)
        # icone: CHECK
        for i in range(5):
            c.rect(10 + i, 16 + i, 11 + i, 17 + i, cor)
        for i in range(8):
            c.rect(15 + i, 20 - i, 16 + i, 21 - i, cor)
    else:
        cor = "golpe"
        c.rect(4, 7, 27, 24, "fundo")
        c.moldura_tracejada(3, 6, 28, 25, cor)        # borda TRACEJADA
        c.moldura_tracejada(4, 7, 27, 24, cor)
        # canto RETO: reforca os 4 vertices
        for x, y in ((3, 6), (28, 6), (3, 25), (28, 25)):
            c.set(x, y, cor)
        # icone: TRIANGULO DE ALERTA com "!"
        for i in range(9):
            c.rect(15 - i, 10 + i, 16 + i, 10 + i, cor)
        c.rect(6, 19, 25, 20, cor)
        c.rect(15, 13, 16, 16, "fundo")
        c.rect(15, 18, 16, 18, "fundo")
    return c

# ---------------------------------------------------------------- sinais S1-S5
def sinal(codigo):
    c = C()
    k = "atencao"
    if codigo == "S1":            # urgencia artificial -> relogio
        c.disco(16, 16, 11, k); c.disco(16, 16, 9, "fundo")
        c.rect(15, 8, 16, 16, k); c.rect(16, 15, 21, 16, k)
        c.rect(13, 3, 18, 5, k)
    elif codigo == "S2":          # pedido de senha -> chave
        c.disco(11, 12, 6, k); c.disco(11, 12, 3, "fundo")
        c.rect(14, 15, 16, 27, k)
        c.rect(16, 20, 21, 22, k); c.rect(16, 25, 20, 27, k)
    elif codigo == "S3":          # vantagem boa demais -> presente
        c.rect(5, 13, 26, 27, k); c.rect(7, 15, 24, 25, "fundo")
        c.rect(14, 13, 17, 27, k); c.rect(5, 18, 26, 20, k)
        c.disco(11, 8, 4, k); c.disco(20, 8, 4, k)
        c.disco(11, 8, 2, "fundo"); c.disco(20, 8, 2, "fundo")
        c.rect(14, 8, 17, 13, k)
    elif codigo == "S4":          # link estranho -> dois elos partidos ao meio
        for x0 in (1, 18):
            c.rect(x0, 11, x0 + 12, 21, k)
            c.rect(x0 + 2, 13, x0 + 10, 19, "fundo")
            for dx, dy in ((0, 0), (12, 0), (0, 10), (12, 10)):   # elo arredondado
                c.set(x0 + dx, 11 + dy, None)
        # ruptura: zigue-zague entre os dois elos
        c.rect(15, 5, 17, 7, k); c.rect(14, 7, 16, 9, k)
        c.rect(16, 9, 18, 11, k)
        c.rect(14, 21, 16, 23, k); c.rect(16, 23, 18, 25, k)
        c.rect(14, 25, 17, 27, k)
    elif codigo == "S5":          # remetente que nao confere -> envelope + "?"
        c.rect(1, 12, 20, 27, k); c.rect(3, 14, 18, 25, "fundo")
        for i in range(8):                       # aba do envelope
            c.set(3 + i, 14 + i, k); c.set(18 - i, 14 + i, k)
        # interrogacao grande, sobreposta no canto superior direito
        c.rect(20, 3, 27, 5, k)
        c.rect(19, 5, 21, 8, k); c.rect(26, 5, 28, 9, k)
        c.rect(24, 9, 26, 12, k)
        c.rect(22, 12, 25, 15, k)
        c.rect(22, 18, 25, 21, k)
    c.contornar()
    return c

# ---------------------------------------------------------------- HUD
def hud(nome):
    c = C()
    if nome == "vida":            # coracao
        k = "golpe"
        c.disco(11, 12, 6, k); c.disco(20, 12, 6, k)
        for i in range(13):
            c.rect(4 + i, 14 + i, 27 - i, 15 + i, k)
    elif nome == "tempo":         # ampulheta
        k = "destaque"
        c.rect(6, 4, 25, 6, k); c.rect(6, 25, 25, 27, k)
        for i in range(9):
            c.rect(7 + i, 7 + i, 8 + i, 8 + i, k)
            c.rect(24 - i, 7 + i, 25 - i, 8 + i, k)
            c.rect(7 + i, 24 - i, 8 + i, 25 - i, k)
            c.rect(24 - i, 24 - i, 25 - i, 25 - i, k)
    elif nome == "ponto":         # estrela de 5 pontas
        k = "atencao"
        c.estrela(16, 17, 14.5, 6.0, 5, k)
    c.contornar()
    return c

# ---------------------------------------------------------------- D-pad
def dpad(direcao):
    """64x64 - alvo tatil de 64px exigido pelo Guia de Estilo secao 4."""
    c = C(64, 64)
    c.disco(32, 32, 30, "destaque")
    c.disco(32, 32, 26, "fundo")
    k = "destaque"
    for i in range(16):
        if direcao == "cima":
            c.rect(32 - i, 20 + i, 31 + i, 21 + i, k)
        elif direcao == "baixo":
            c.rect(32 - i, 44 - i, 31 + i, 45 - i, k)
        elif direcao == "esq":
            c.rect(20 + i, 32 - i, 21 + i, 31 + i, k)
        else:
            c.rect(44 - i, 32 - i, 45 - i, 31 + i, k)
    return c

# ---------------------------------------------------------------- cenario
def cenario(fase):
    """Ladrilho 64x64 de fundo, repetivel (tileable).

    REGRA QUE GOVERNA ESTA FUNCAO: o cenario e DECORACAO. Ele ambienta a fase e
    nao pode competir com as mensagens, que sao o conteudo. Por isso a cor do
    padrao fica a ~1,1:1 do fundo - visivel de perto, invisivel como ruido.

    O erro classico aqui e fazer um fundo bonito e descobrir no teste com
    usuario que o jogador de 63 anos nao acha mais o avatar. Fundo de jogo
    educativo tem uma funcao so: nao atrapalhar.
    """
    c = C(64, 64)
    k = "cenario"
    if fase == 1:                 # aplicativo de mensagens: baloes de conversa
        for (x0, y0, x1, y1) in ((3, 6, 34, 22), (29, 38, 60, 54)):
            c.moldura(x0, y0, x1, y1, k)
            for dx, dy in ((x0, y0), (x1, y0), (x0, y1), (x1, y1)):
                c.set(dx, dy, None)
            c.rect(x0 + 4, y0 + 5, x1 - 8, y0 + 5, k)
            c.rect(x0 + 4, y0 + 9, x1 - 12, y0 + 9, k)
        c.rect(3, 23, 6, 25, k)   # rabicho do balao
        c.rect(57, 55, 60, 57, k)
    elif fase == 2:               # rede social: cartoes com foto e linhas
        for ox, oy in ((2, 3), (34, 35)):
            c.moldura(ox, oy, ox + 27, oy + 25, k)
            c.rect(ox + 3, oy + 3, ox + 10, oy + 10, k)   # foto
            c.rect(ox + 13, oy + 4, ox + 24, oy + 5, k)
            c.rect(ox + 13, oy + 8, ox + 21, oy + 9, k)
            c.rect(ox + 3, oy + 14, ox + 24, oy + 15, k)
            c.rect(ox + 3, oy + 18, ox + 19, oy + 19, k)
    else:                         # caixa de entrada: linhas com envelope
        for oy in (5, 21, 37, 53):
            c.rect(0, oy + 11, 63, oy + 11, k)            # separador da linha
            c.moldura(4, oy, 15, oy + 8, k)               # envelope
            for i in range(5):
                c.set(5 + i, oy + 1 + i, k)
                c.set(14 - i, oy + 1 + i, k)
            c.rect(20, oy + 1, 52, oy + 2, k)
            c.rect(20, oy + 5, 42, oy + 6, k)
    return c

# ---------------------------------------------------------------- contraste
def luminancia(hx):
    def canal(v):
        v /= 255.0
        return v / 12.92 if v <= 0.03928 else ((v + 0.055) / 1.055) ** 2.4
    r, g, b = hex2rgb(hx)
    return 0.2126 * canal(r) + 0.7152 * canal(g) + 0.0722 * canal(b)

def contraste(a, b):
    la, lb = luminancia(a), luminancia(b)
    hi, lo = max(la, lb), min(la, lb)
    return (hi + 0.05) / (lo + 0.05)

def verificar_contraste():
    """Nenhuma cor de arte entra sem contraste calculado contra o fundo.
    3:1 e o minimo WCAG AA para componentes graficos (1.4.11)."""
    print("\n  Contraste sobre --fundo (#F5F1E8), minimo AA 3:1 para grafico:")
    falhas = []
    for nome in ("texto", "texto_suave", "borda", "legitima", "golpe",
                 "destaque", "atencao", "pele_sombra", "calca", "cabelo"):
        r = contraste(P[nome], P["fundo"])
        ok = r >= 3.0
        if not ok:
            falhas.append(nome)
        print("    %-14s %-8s %5.2f:1  %s" % (nome, P[nome], r, "OK" if ok else "FALHA"))
    # o contorno escuro garante a silhueta dos tons claros de arte
    for nome in ("pele", "cabelo_luz", "camisa_luz"):
        r = contraste(P[nome], P["fundo"])
        print("    %-14s %-8s %5.2f:1  (silhueta pelo contorno #1A1A1A, 15.8:1)"
              % (nome, P[nome], r))
    # o cenario e o caso INVERSO: precisa ser discreto o bastante para nao
    # competir, e o teste util e o do primeiro plano CONTRA ele.
    rc = contraste(P["cenario"], P["fundo"])
    print("\n  Cenario (decorativo - queremos POUCO contraste):")
    print("    %-14s %-8s %5.2f:1  %s" % ("cenario", P["cenario"], rc,
          "OK - discreto" if rc < 1.5 else "FALHA - chamativo demais"))
    if rc >= 1.5:
        falhas.append("cenario")
    print("  Primeiro plano sobre o cenario (o que de fato precisa passar):")
    for nome in ("texto", "legitima", "golpe", "destaque"):
        r = contraste(P[nome], P["cenario"])
        ok = r >= 4.5
        if not ok:
            falhas.append("%s sobre cenario" % nome)
        print("    %-14s %-8s %5.2f:1  %s" % (nome, P[nome], r, "OK" if ok else "FALHA"))
    if falhas:
        raise SystemExit("ERRO: %s" % ", ".join(falhas))

# ---------------------------------------------------------------- main
if __name__ == "__main__":
    print("Gerando sprites do Vigilante Digital\n")
    quadros = []
    for d in ("baixo", "esq", "dir", "cima"):
        for f in range(4):
            quadros.append(avatar(d, f))
    folha(quadros, 4, "avatar.png")
    folha([mensagem("legitima")], 1, "mensagem-legitima.png")
    folha([mensagem("golpe")], 1, "mensagem-golpe.png")
    folha([sinal("S%d" % i) for i in range(1, 6)], 5, "sinais.png")
    folha([hud(n) for n in ("vida", "tempo", "ponto")], 3, "hud.png")
    folha([dpad(d) for d in ("cima", "baixo", "esq", "dir")], 4, "dpad.png")
    for f in (1, 2, 3):
        folha([cenario(f)], 1, "cenario-fase%d.png" % f)
    verificar_contraste()
    print("\n  OK - 9 arquivos em assets/sprites/")
