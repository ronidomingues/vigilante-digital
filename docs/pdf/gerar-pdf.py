#!/usr/bin/env python3
"""gerar-pdf.py — transforma um manual em Markdown num PDF diagramado.

Uso:
    python3 docs/pdf/gerar-pdf.py docs/<ferramenta>/manual.md [saida.pdf]
    python3 docs/pdf/gerar-pdf.py --todos

Sem saída, grava manual.pdf ao lado do .md. Com --todos, gera o PDF de cada
docs/*/manual.md. O PDF tem capa (título e subtítulo tirados do .md), sumário
das seções (## e ###), cabeçalho, número de página e o estilo de docs/pdf/estilo.css.

Precisa do módulo markdown do Python e do programa weasyprint no PATH.
"""

import datetime
import glob
import html
import os
import re
import shutil
import subprocess
import sys
import tempfile

AQUI = os.path.dirname(os.path.abspath(__file__))
DOCS = os.path.dirname(AQUI)


def partes_do_manual(texto):
    """Separa o título (a primeira linha "# ..."), o subtítulo (o primeiro
    parágrafo, se vier logo depois) e o corpo."""
    linhas = texto.splitlines()
    titulo, inicio = "Manual", 0
    for i, linha in enumerate(linhas):
        if linha.startswith("# "):
            titulo, inicio = linha[2:].strip(), i + 1
            break
    resto = linhas[inicio:]
    while resto and not resto[0].strip():
        resto.pop(0)
    subtitulo = []
    while resto and resto[0].strip() and not resto[0].startswith(("#", "|", "```", "-", ">")):
        subtitulo.append(resto.pop(0).strip())
    return titulo, " ".join(subtitulo), "\n".join(resto)


def soltar_blocos(md_texto):
    """Tira o recuo das tabelas e dos blocos de código que estão dentro de itens de
    lista. O GitHub os mostra dentro do item, mas o módulo markdown não: ele parte a
    lista e mostra o bloco como texto. Soltos, viram blocos normais, e a lista
    seguinte continua do número escrito no .md (4., 5., ...)."""
    saida, recuo_cerca = [], None
    for linha in md_texto.splitlines():
        sem_recuo = linha.lstrip(" ")
        recuo = len(linha) - len(sem_recuo)
        if recuo_cerca is not None:                      # dentro de um bloco recuado
            saida.append(linha[recuo_cerca:] if linha[:recuo_cerca].strip() == "" else linha)
            if sem_recuo.startswith("```"):
                recuo_cerca = None
            continue
        if 2 <= recuo <= 4 and sem_recuo.startswith("```"):
            recuo_cerca = recuo
            saida.append(sem_recuo)
        elif 2 <= recuo <= 4 and sem_recuo.startswith("|"):
            saida.append(sem_recuo)
        else:
            saida.append(linha)
    return "\n".join(saida)


def para_html(md_texto):
    """Markdown → HTML, com tabelas, blocos de código, listas e âncoras nos títulos."""
    import markdown
    md_texto = soltar_blocos(md_texto)
    conv = markdown.Markdown(extensions=["tables", "fenced_code", "sane_lists", "toc"],
                             extension_configs={"toc": {"toc_depth": "2-3"}})
    corpo = conv.convert(md_texto)
    return corpo, conv.toc


def sem_codigo(texto):
    """Tira a marcação do Markdown que sobra na capa: crases (`x` → x), negrito
    (**x** → x) e links ([texto](destino) → texto)."""
    texto = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", texto)
    texto = re.sub(r"\*\*([^*]*)\*\*", r"\1", texto)
    return re.sub(r"`([^`]*)`", r"\1", texto)


def montar(titulo, subtitulo, corpo, sumario, origem):
    data = datetime.date.today().strftime("%d/%m/%Y")
    titulo_txt = html.escape(sem_codigo(titulo))
    nome_curto = html.escape(sem_codigo(titulo.split(" — ")[0]))
    with open(os.path.join(AQUI, "estilo.css"), encoding="utf-8") as f:
        css = f.read()
    return f"""<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8">
<title>{titulo_txt}</title>
<style>{css}
@page {{ @top-left {{ content: "{nome_curto}"; }} }}
</style></head>
<body>
<section class="capa">
  <div class="faixa"></div>
  <p class="rotulo">Manual de uso</p>
  <h1 class="titulo">{titulo_txt}</h1>
  <p class="subtitulo">{html.escape(sem_codigo(subtitulo))}</p>
  <p class="rodape-capa">roniandrade · gerado em {data} a partir de <code>{html.escape(origem)}</code></p>
</section>
<section class="sumario">
  <h2>Sumário</h2>
  {sumario}
</section>
<main>
{corpo}
</main>
</body></html>
"""


def gerar(md, pdf=None):
    md = os.path.abspath(md)
    pdf = os.path.abspath(pdf or os.path.join(os.path.dirname(md), "manual.pdf"))
    with open(md, encoding="utf-8") as f:
        titulo, subtitulo, resto = partes_do_manual(f.read())
    corpo, sumario = para_html(resto)
    origem = os.path.relpath(md, os.path.dirname(DOCS)).replace(os.sep, "/")
    pagina = montar(titulo, subtitulo, corpo, sumario, origem)
    if not shutil.which("weasyprint"):
        sys.exit("O programa weasyprint não está no PATH (pip install --user weasyprint).")
    with tempfile.TemporaryDirectory() as tmp:
        arq_html = os.path.join(tmp, "manual.html")
        with open(arq_html, "w", encoding="utf-8") as f:
            f.write(pagina)
        # --presentational-hints: respeita o start="4" das listas que continuam depois de um bloco.
        r = subprocess.run(["weasyprint", "--quiet", "--presentational-hints", arq_html, pdf],
                           capture_output=True, text=True)
    if r.returncode != 0:
        sys.exit(f"O weasyprint falhou com {md}:\n{r.stderr}")
    print(f"{os.path.relpath(pdf)}  ({os.path.getsize(pdf) // 1024} KB)")


def main(argv):
    if len(argv) < 2 or argv[1] in ("-h", "--help"):
        print(__doc__.strip())
        return 0 if len(argv) > 1 else 2
    if argv[1] == "--todos":
        for md in sorted(glob.glob(os.path.join(DOCS, "*", "manual.md"))):
            gerar(md)
        return 0
    if argv[1].startswith("-"):
        print(f"Opção desconhecida: {argv[1]}\n\n{__doc__.strip()}", file=sys.stderr)
        return 2
    if not os.path.isfile(argv[1]):
        print(f"Arquivo não encontrado: {argv[1]}", file=sys.stderr)
        return 2
    gerar(argv[1], argv[2] if len(argv) > 2 else None)
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
