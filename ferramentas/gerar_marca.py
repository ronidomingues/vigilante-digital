# -*- coding: utf-8 -*-
"""
Gerador da identidade visual do Vigilante Digital.

SVG e PNG em assets/marca/ sao ARTEFATOS GERADOS. Nao os edite a mao:
altere este script e rode `python3 ferramentas/gerar_marca.py`.

DECISAO DE MARCA:
    o simbolo e desenhado no MESMO grid de pixels dos sprites (DEC-14), e o
    logotipo usa uma fonte de bitmap autoral em vez de uma fonte instalada.
    Motivo duplo: (1) coerencia - a marca e feita da mesma materia que o jogo;
    (2) RNF-23 - zero dependencia externa em execucao. Logo que depende de
    fonte instalada quebra na maquina da apresentacao (risco R-09).

    O escudo do simbolo e o MESMO emblema que o avatar traz no peito.
    A marca nao foi colada no produto: ela saiu dele.
"""
from PIL import Image
import os

AQUI = os.path.dirname(os.path.abspath(__file__))
SAIDA = os.path.join(AQUI, "..", "assets", "marca")

COR = {
    "azul":    "#0D47A1",
    "escuro":  "#1A1A1A",
    "claro":   "#F5F1E8",
    "verde":   "#1B5E20",
    "cinza":   "#3D3D3D",
}

# ------------------------------------------------------- fonte de bitmap 5x7
F = {
 "A": ["01110","10001","10001","11111","10001","10001","10001"],
 "B": ["11110","10001","10001","11110","10001","10001","11110"],
 "C": ["01110","10001","10000","10000","10000","10001","01110"],
 "D": ["11110","10001","10001","10001","10001","10001","11110"],
 "E": ["11111","10000","10000","11110","10000","10000","11111"],
 "F": ["11111","10000","10000","11110","10000","10000","10000"],
 "G": ["01110","10001","10000","10111","10001","10001","01111"],
 "H": ["10001","10001","10001","11111","10001","10001","10001"],
 "I": ["11111","00100","00100","00100","00100","00100","11111"],
 "J": ["00111","00010","00010","00010","00010","10010","01100"],
 "K": ["10001","10010","10100","11000","10100","10010","10001"],
 "L": ["10000","10000","10000","10000","10000","10000","11111"],
 "M": ["10001","11011","10101","10101","10001","10001","10001"],
 "N": ["10001","11001","10101","10011","10001","10001","10001"],
 "O": ["01110","10001","10001","10001","10001","10001","01110"],
 "P": ["11110","10001","10001","11110","10000","10000","10000"],
 "Q": ["01110","10001","10001","10001","10101","10010","01101"],
 "R": ["11110","10001","10001","11110","10100","10010","10001"],
 "S": ["01111","10000","10000","01110","00001","00001","11110"],
 "T": ["11111","00100","00100","00100","00100","00100","00100"],
 "U": ["10001","10001","10001","10001","10001","10001","01110"],
 "V": ["10001","10001","10001","10001","10001","01010","00100"],
 "W": ["10001","10001","10001","10101","10101","11011","10001"],
 "X": ["10001","10001","01010","00100","01010","10001","10001"],
 "Y": ["10001","10001","01010","00100","00100","00100","00100"],
 "Z": ["11111","00001","00010","00100","01000","10000","11111"],
 " ": ["00000"] * 7,
}

# ------------------------------------------------------------------ grid
class G:
    def __init__(self, w, h):
        self.w, self.h = w, h
        self.p = [[None] * w for _ in range(h)]

    def set(self, x, y, c):
        if c and 0 <= x < self.w and 0 <= y < self.h:
            self.p[y][x] = c

    def rect(self, x0, y0, x1, y1, c):
        for y in range(y0, y1 + 1):
            for x in range(x0, x1 + 1):
                self.set(x, y, c)

    def colar(self, outro, ox, oy):
        for y in range(outro.h):
            for x in range(outro.w):
                self.set(ox + x, oy + y, outro.p[y][x])

    def recolorir(self, de, para):
        for y in range(self.h):
            for x in range(self.w):
                if self.p[y][x] == de:
                    self.p[y][x] = para

    def runs(self):
        """Compacta em faixas horizontais - 1 <rect> por faixa, nao por pixel."""
        for y in range(self.h):
            x = 0
            while x < self.w:
                c = self.p[y][x]
                if c is None:
                    x += 1
                    continue
                x0 = x
                while x < self.w and self.p[y][x] == c:
                    x += 1
                yield x0, y, x - x0, c

    def svg(self, nome, fundo=None, margem=2):
        w, h = self.w + margem * 2, self.h + margem * 2
        L = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" '
             'width="%d" height="%d" shape-rendering="crispEdges" '
             'role="img" aria-label="Vigilante Digital">' % (w, h, w * 8, h * 8)]
        if fundo:
            L.append('<rect width="%d" height="%d" fill="%s"/>' % (w, h, COR[fundo]))
        for x, y, n, c in self.runs():
            L.append('<rect x="%d" y="%d" width="%d" height="1" fill="%s"/>'
                     % (x + margem, y + margem, n, COR[c]))
        L.append("</svg>")
        cam = os.path.join(SAIDA, nome)
        open(cam, "w").write("\n".join(L))
        print("  %-26s %2dx%-3d  %5.1f KB" % (nome, w, h, os.path.getsize(cam) / 1024.0))

    def png(self, nome, esc, fundo=None, margem=2):
        w, h = self.w + margem * 2, self.h + margem * 2
        img = Image.new("RGBA", (w, h), (0, 0, 0, 0))
        if fundo:
            img = Image.new("RGBA", (w, h), tuple(
                int(COR[fundo].lstrip("#")[i:i+2], 16) for i in (0, 2, 4)) + (255,))
        pa = img.load()
        for x, y, n, c in self.runs():
            rgb = tuple(int(COR[c].lstrip("#")[i:i+2], 16) for i in (0, 2, 4))
            for i in range(n):
                pa[x + margem + i, y + margem] = rgb + (255,)
        img = img.resize((w * esc, h * esc), Image.NEAREST)
        cam = os.path.join(SAIDA, nome)
        img.save(cam)
        print("  %-26s %dx%d" % (nome, img.width, img.height))

# ------------------------------------------------------------- o simbolo
def escudo(cor_corpo="azul", cor_detalhe="claro", cor_pupila="escuro"):
    """Escudo de 24x28 com um olho - protecao + vigilancia.
    E o mesmo emblema do peito do avatar, so que com resolucao para respirar."""
    g = G(24, 28)
    # corpo do escudo: reto ate 60% da altura, depois afunila em ponta
    for y in range(0, 17):
        g.rect(0, y, 23, y, cor_corpo)
    for i, y in enumerate(range(17, 28)):
        rec = i + 1
        if 23 - rec >= rec:
            g.rect(rec, y, 23 - rec, y, cor_corpo)
    # olho: lente (amendoa) clara, com pupila redonda dentro
    for y, (x0, x1) in enumerate([(8, 15), (6, 17), (4, 19), (3, 20),
                                  (4, 19), (6, 17), (8, 15)], start=7):
        g.rect(x0, y, x1, y, cor_detalhe)
    for y, (x0, x1) in enumerate([(10, 13), (9, 14), (9, 14),
                                  (9, 14), (10, 13)], start=8):
        g.rect(x0, y, x1, y, cor_pupila)
    g.rect(10, 9, 11, 10, cor_detalhe)        # brilho: o olho fica vivo
    return g

def palavra(txt, cor, esp=1):
    larg = sum(len(F[ch][0]) + esp for ch in txt) - esp
    g = G(larg, 7)
    x = 0
    for ch in txt:
        gl = F[ch]
        for y, linha in enumerate(gl):
            for i, v in enumerate(linha):
                if v == "1":
                    g.set(x + i, y, cor)
        x += len(gl[0]) + esp
    return g

# ------------------------------------------------------------- composicoes
def horizontal(c_corpo="azul", c_det="claro", c_pup="escuro", c_txt="escuro"):
    s = escudo(c_corpo, c_det, c_pup)
    l1, l2 = palavra("VIGILANTE", c_txt), palavra("DIGITAL", c_txt)
    larg_txt = max(l1.w, l2.w)
    g = G(s.w + 6 + larg_txt, 28)
    g.colar(s, 0, 0)
    g.colar(l1, s.w + 6, 7)
    g.colar(l2, s.w + 6, 17)
    return g

def vertical(c_corpo="azul", c_det="claro", c_pup="escuro", c_txt="escuro"):
    s = escudo(c_corpo, c_det, c_pup)
    l1, l2 = palavra("VIGILANTE", c_txt), palavra("DIGITAL", c_txt)
    larg = max(s.w, l1.w, l2.w)
    g = G(larg, 28 + 6 + 7 + 3 + 7)
    g.colar(s, (larg - s.w) // 2, 0)
    g.colar(l1, (larg - l1.w) // 2, 34)
    g.colar(l2, (larg - l2.w) // 2, 44)
    return g

def favicon():
    """16x16 nao comporta o olho inteiro: simplifica para escudo + pupila.
    Reduzir o simbolo e redesenhar, nao encolher."""
    g = G(16, 16)
    for y in range(0, 9):
        g.rect(0, y, 15, y, "azul")
    for i, y in enumerate(range(9, 16)):
        g.rect(i + 1, y, 14 - i, y, "azul")
    g.rect(3, 4, 12, 6, "claro")
    g.rect(6, 3, 9, 7, "claro")
    g.rect(6, 4, 9, 6, "escuro")
    return g

if __name__ == "__main__":
    print("Gerando a identidade visual do Vigilante Digital\n")
    print("  SVG:")
    escudo().svg("simbolo.svg")
    horizontal().svg("logo-horizontal.svg")
    vertical().svg("logo-vertical.svg")
    # versao monocromatica: 1 cor so, para impressao P&B, carimbo, gravacao
    m = horizontal("escuro", "claro", "escuro", "escuro")
    m.svg("logo-mono.svg")
    # versao para fundo escuro
    inv = horizontal("claro", "azul", "claro", "claro")
    inv.svg("logo-invertida.svg", fundo="escuro")
    favicon().svg("favicon.svg", margem=0)
    print("\n  PNG (para o relatorio e a apresentacao):")
    horizontal().png("logo-horizontal.png", 12)
    vertical().png("logo-vertical.png", 12)
    escudo().png("simbolo.png", 16)
    favicon().png("favicon-256.png", 16, margem=0)
    print("\n  OK - assets/marca/")
