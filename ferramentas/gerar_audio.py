# -*- coding: utf-8 -*-
"""
Gerador dos efeitos sonoros do Vigilante Digital.

Os WAV em assets/audio/ sao ARTEFATOS GERADOS. Nao os edite a mao:
altere este script e rode `python3 ferramentas/gerar_audio.py`.

Sintese aditiva com biblioteca padrao (wave + math). Sem gravacao, sem
microfone, sem sample de terceiro - portanto sem risco de licenca (RE-06).

REGRA DE PRODUTO QUE GOVERNA ESTE ARQUIVO (RF-28 / DEC-13):
    o som de erro NAO pode assustar nem punir.
    O publico-alvo tem medo de errar no computador; um buzzer agressivo
    ensina a parar de tentar, que e o oposto do objetivo educativo.
    Por isso o erro e um tom GRAVE, SUAVE e CURTO - um "hm", nao um "ERRO!".
"""
import wave, math, struct, os

AQUI = os.path.dirname(os.path.abspath(__file__))
SAIDA = os.path.join(AQUI, "..", "assets", "audio")
TAXA = 44100

# notas (Hz) - temperamento igual, A4 = 440
NOTA = {"C4": 261.63, "D4": 293.66, "E4": 329.63, "F4": 349.23, "G4": 392.00,
        "A4": 440.00, "B4": 493.88, "C5": 523.25, "D5": 587.33, "E5": 659.25,
        "G5": 783.99, "C6": 1046.50, "A3": 220.00, "F3": 174.61, "D3": 146.83}


def envelope(i, n, ataque=0.02, decaimento=0.25):
    """ADSR simplificado. O ataque nao-zero elimina o 'clique' de inicio,
    que e o defeito mais comum de audio sintetizado."""
    a = int(n * ataque)
    d = int(n * decaimento)
    if i < a:
        return i / max(a, 1)
    if i > n - d:
        return max(0.0, (n - i) / max(d, 1))
    return 1.0


def tom(freq, dur, vol=0.5, harmonicos=(1.0, 0.35, 0.12), ataque=0.02,
        decaimento=0.3, vibrato=0.0):
    """Um tom com harmonicos - senoide pura soa sintetica e fina."""
    n = int(TAXA * dur)
    saida = []
    for i in range(n):
        t = i / TAXA
        f = freq * (1 + vibrato * math.sin(2 * math.pi * 5 * t))
        v = sum(amp * math.sin(2 * math.pi * f * (k + 1) * t)
                for k, amp in enumerate(harmonicos))
        v /= sum(harmonicos)
        saida.append(v * vol * envelope(i, n, ataque, decaimento))
    return saida


def silencio(dur):
    return [0.0] * int(TAXA * dur)


def somar(a, b, atraso=0.0):
    """Mistura b sobre a, deslocado."""
    off = int(TAXA * atraso)
    n = max(len(a), off + len(b))
    r = [0.0] * n
    for i, v in enumerate(a):
        r[i] += v
    for i, v in enumerate(b):
        r[off + i] += v
    return r


def normalizar(sinal, pico=0.80):
    """Todos os efeitos saem no mesmo pico. Sem isso, um som fica
    gritante e outro inaudivel, e o jogador mexe no volume do sistema -
    o que quebra o equilibrio de todos os outros."""
    m = max(abs(v) for v in sinal) or 1.0
    return [v * pico / m for v in sinal]


def gravar(nome, sinal):
    sinal = normalizar(sinal)
    cam = os.path.join(SAIDA, nome)
    with wave.open(cam, "w") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(TAXA)
        w.writeframes(b"".join(
            struct.pack("<h", int(max(-1.0, min(1.0, v)) * 32767)) for v in sinal))
    dur = len(sinal) / TAXA
    kb = os.path.getsize(cam) / 1024.0
    print("  %-16s %5.0f ms   %6.1f KB" % (nome, dur * 1000, kb))


# ------------------------------------------------------------------ efeitos
def acerto():
    """Duas notas ASCENDENTES (terca maior). Ascendente = progresso.
    Curto, para nao atrapalhar quem coleta varias mensagens seguidas."""
    s = tom(NOTA["C5"], 0.09, 0.55, decaimento=0.5)
    s = somar(s, tom(NOTA["E5"], 0.14, 0.55, decaimento=0.6), 0.07)
    return s


def erro():
    """Duas notas DESCENDENTES e GRAVES, volume baixo, ataque lento.
    Comunica 'nao era essa' sem sobressalto. Ver RF-28."""
    s = tom(NOTA["A3"], 0.16, 0.38, harmonicos=(1.0, 0.18), ataque=0.10,
            decaimento=0.55)
    s = somar(s, tom(NOTA["F3"], 0.26, 0.34, harmonicos=(1.0, 0.15),
                     ataque=0.12, decaimento=0.6), 0.11)
    return s


def clique():
    """Tique curto de interface. 40 ms - abaixo disso vira estalo."""
    return tom(NOTA["G5"], 0.04, 0.30, harmonicos=(1.0, 0.20),
               ataque=0.05, decaimento=0.7)


def vitoria():
    """Arpejo maior ascendente - fim de fase bem-sucedido."""
    s = silencio(0.02)
    for i, nt in enumerate(("C5", "E5", "G5", "C6")):
        s = somar(s, tom(NOTA[nt], 0.30, 0.50, decaimento=0.55), 0.02 + i * 0.11)
    return s


def derrota():
    """Fim de fase sem vitoria. Desce, mas resolve numa nota ESTAVEL,
    nao dissonante: 'acabou', nao 'voce fracassou'."""
    s = silencio(0.02)
    for i, nt in enumerate(("G4", "E4", "C4")):
        s = somar(s, tom(NOTA[nt], 0.34, 0.42, harmonicos=(1.0, 0.20),
                         ataque=0.06, decaimento=0.6), 0.02 + i * 0.15)
    return s


def cartao():
    """Aparicao do cartao educativo. Um toque neutro que chama atencao
    para o texto sem competir com ele."""
    s = tom(NOTA["D5"], 0.12, 0.34, harmonicos=(1.0, 0.25), ataque=0.08,
            decaimento=0.6)
    return somar(s, tom(NOTA["A4"], 0.18, 0.30, ataque=0.10, decaimento=0.6), 0.08)


if __name__ == "__main__":
    print("Gerando efeitos sonoros do Vigilante Digital\n")
    for nome, fn in (("acerto.wav", acerto), ("erro.wav", erro),
                     ("clique.wav", clique), ("vitoria.wav", vitoria),
                     ("derrota.wav", derrota), ("cartao.wav", cartao)):
        gravar(nome, fn())
    print("\n  Verificacao RF-49 (acerto e erro devem ser DISTINGUIVEIS):")
    import statistics
    def centroide(sinal):
        """Centroide espectral aproximado por cruzamentos de zero -
        proxy simples de 'quao agudo soa'."""
        cruz = sum(1 for i in range(1, len(sinal))
                   if (sinal[i - 1] < 0) != (sinal[i] < 0))
        return cruz / (len(sinal) / TAXA) / 2
    ca, ce = centroide(normalizar(acerto())), centroide(normalizar(erro()))
    print("    acerto ~%.0f Hz   erro ~%.0f Hz   razao %.1fx" % (ca, ce, ca / ce))
    assert ca > ce * 1.8, "acerto e erro proximos demais - refazer"
    print("    OK - separacao suficiente para distincao auditiva")
