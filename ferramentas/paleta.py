# -*- coding: utf-8 -*-
"""
Modulo compartilhado de paleta e contraste do Vigilante Digital.

Existe para que a formula da WCAG e os valores de cor apareçam UMA vez no
projeto inteiro. Antes deste arquivo, gerar_sprites.py, gerar_marca.py e
gerar_tokens.py tinham cada um a sua copia da paleta e a sua copia da formula -
tres lugares para divergir, que e exatamente o defeito que a SM-008 registrou
e que a SM-010 removeu dos documentos.

Fonte dos valores: design/tokens.json
"""
import json
import os

_AQUI = os.path.dirname(os.path.abspath(__file__))
_TOKENS = os.path.join(_AQUI, "..", "design", "tokens.json")

TOKENS = json.load(open(_TOKENS, encoding="utf-8"))

# nome-do-token -> hex, na forma publicada (com hifen)
PALETA = {c["token"]: c["hex"] for c in TOKENS["cores"]}

# mesma paleta com sublinhado, que e como o codigo Python a referencia,
# mais os apelidos historicos usados pelos geradores de arte.
P = {t.replace("-", "_"): h for t, h in PALETA.items()}
P["branco"] = PALETA["fundo"]        # claro sobre cor semantica
P["azul"] = PALETA["destaque"]
P["escuro"] = PALETA["texto"]
P["claro"] = PALETA["fundo"]
P["verde"] = PALETA["legitima"]
P["cinza"] = PALETA["texto-suave"]


def hex2rgb(h):
    h = h.lstrip("#")
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def luminancia(hx):
    """Luminancia relativa - WCAG 2.1, secao 'Relative luminance'."""
    r, g, b = hex2rgb(hx)

    def canal(v):
        v /= 255.0
        return v / 12.92 if v <= 0.03928 else ((v + 0.055) / 1.055) ** 2.4
    return 0.2126 * canal(r) + 0.7152 * canal(g) + 0.0722 * canal(b)


def contraste(a, b):
    """Razao de contraste entre duas cores, de 1:1 a 21:1."""
    la, lb = luminancia(a), luminancia(b)
    hi, lo = max(la, lb), min(la, lb)
    return (hi + 0.05) / (lo + 0.05)


def br(x):
    """Formata com virgula decimal - os documentos sao em portugues."""
    return ("%.2f" % x).replace(".", ",")
