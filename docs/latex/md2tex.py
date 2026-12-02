#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
md2tex.py — gera os PDFs da documentação do Vigilante Digital a partir do Markdown.

Cada docs/<tema>/**/<nome>.md vira docs/<tema>/**/<nome>.pdf, no estilo do jogo
(docs/latex/gwmdoc.sty). O índice docs/README.md vira docs/indice.pdf.

Uso (da raiz do repositório):
    python3 docs/latex/md2tex.py                 # todos os documentos
    python3 docs/latex/md2tex.py docs/uml/*.md   # só os indicados
    python3 docs/latex/md2tex.py --so-tex DIR    # só escreve os .tex em DIR (sem compilar)

Motor exigido: XeLaTeX (os diagramas em arte ASCII usam molduras Unicode).
"""
import os, re, sys, shutil, subprocess, tempfile, unicodedata, collections

AQUI  = os.path.dirname(os.path.abspath(__file__))
RAIZ  = os.path.dirname(os.path.dirname(AQUI))
DOCS  = os.path.join(RAIZ, 'docs')

# Pastas temáticas, na ordem de leitura; o rótulo vai na capa de cada documento.
TEMAS = [
    ('gestao',       'Gerenciamento do Projeto (PMI/PMBOK)'),
    ('analise',      'Análise de Sistemas'),
    ('uml',          'Diagramas UML'),
    ('dados',        'Modelagem de Dados'),
    ('regras',       'Regras de Negócio'),
    ('aulas',        'Material didático'),
    ('testes',       'Execução e Controle'),
    ('encerramento', 'Encerramento'),
]

# sentinelas na Área de Uso Privado (não ocorrem nos documentos)
S_COD, S_LNK   = '\ue000', '\ue001'
NEG_A, NEG_F   = '\ue002', '\ue003'
ASP_A, ASP_F   = '\ue008', '\ue009'
ITA_A, ITA_F   = '\ue004', '\ue005'
TAC_A, TAC_F   = '\ue006', '\ue007'

# ------------------------------------------------------------------ símbolos
SIMBOLOS = {
    '✅':r'\gwmOk{}', '❌':r'\gwmNao{}', '✔':r'\gwmOk{}', '✗':r'\gwmNao{}',
    '⚠':r'\gwmAtencao{}', '⭐':r'\gwmEstrela{}', '★':r'\gwmEstrela{}',
    '🔴':r'\gwmCritico{}', '🟠':r'\gwmAlto{}', '🟡':r'\gwmMedio{}', '🟢':r'\gwmBaixo{}',
    '⚫':r'\gwmNeutro{}', '⬛':r'\gwmNeutro{}', '🔵':r'\gwmNeutro{}',
    '☐':r'\gwmCaixa{}', '☑':r'\gwmCaixaOk{}', '⏳':r'\gwmPend{}',
    '🔒':r'\gwmCadeado{}', '✂':r'\gwmCorte{}', '🔑':'', '🔗':'',
    '📚':'', '🎯':'', '🔥':'', '📌':'', '💡':'', '📦':'', '⏱':'', '🎩':'',
    '📄':'', '📊':'', '📁':'', '📐':'', '🗄':'', '⚖':'', '▶️':'', '🏁':'',
    '🚀':'', '🧑':'', '🎮':'', '📩':'', '🗺':'', '🏆':'', '♿':'', '⚡':'',
    '👤':'', '👥':'', '🚫':'', '🔍':'', '🧠':'', '💰':'', '🛡':'', '📸':'',
    '🔇':'', '🖥':'', '📱':'', '💾':'', '🌐':'', '📖':'', '🔊':'', '💻':'',
    '☁':'', '🎓':'', '🏛':'', '👨':'', '👩':'', '🌍':'', '💬':'', '😰':'',
    '📋':'', '🔧':'', '⚙':'', '🎨':'', '📈':'', '🖊':'', '✍':'', '📝':'',
    '→':r'\gwmSeta{}', '←':r'\gwmSetaEsq{}', '↓':r'\gwmSetaBaixo{}', '↑':r'\gwmSetaCima{}',
    '⬅':r'\gwmSetaEsq{}', '➡':r'\gwmSeta{}', '⬆':r'\gwmSetaCima{}', '⬇':r'\gwmSetaBaixo{}',
    '▶':r'\gwmSimb{▶}', '◀':r'\gwmSimb{◀}', '▲':r'\gwmSimb{▲}', '▼':r'\gwmSimb{▼}',
    '●':r'$\bullet$', '○':r'$\circ$', '■':r'$\blacksquare$', '□':r'$\square$',
    '◆':r'$\blacklozenge$', '◇':r'$\lozenge$', '✕':r'$\times$', '×':r'$\times$',
    '≥':r'$\geq$', '≤':r'$\leq$', '≠':r'$\neq$', '≈':r'$\approx$', '÷':r'$\div$',
    '±':r'$\pm$', '·':r'$\cdot$', '†':r'\dag{}', '‡':r'\ddag{}',
    '½':r'$\nicefrac{1}{2}$'.replace(r'\nicefrac',r'\frac'), '°':r'\textdegree{}',
    '\ufe0f':'', '\u200d':'', '\u2060':'', '\ufeff':'',
    'ⁿ':r'$^{n}$', '⁵':r'$^{5}$', '⁴':r'$^{4}$', '³':r'$^{3}$', '²':r'$^{2}$',
    '¹':r'$^{1}$', '⏸':r'\textbf{[pausa]}',
    '入':r'{\gwmcjk 入}', '力':r'{\gwmcjk 力}',
    '−':r'$-$', '✓':r'\gwmOk{}', '⛔':r'\gwmNao{}', '🚨':r'\gwmAtencao{}',
    '↳':r'\gwmSimb{↳}', '↔':r'$\leftrightarrow$', '⇢':r'\gwmSimb{⇢}',
    '◉':r'$\odot$', '◎':r'$\odot$', '▭':r'$\square$', '⬡':r'\gwmSimb{⬡}',
    '√':r'$\surd$', '👉':r'\gwmSeta{}', '⇒':r'$\Rightarrow$', '⇐':r'$\Leftarrow$',
}
# molduras e blocos: só aparecem em prosa esporadicamente -> fonte com cobertura
MOLDURA = set('─│┌┐└┘├┤┬┴┼═║╔╗╚╝╠╣╦╩╬╭╮╯╰█▓▒░▪▫◦‣⁃╱╲')

ESCAPE = {'\\':r'\textbackslash{}', '{':r'\{', '}':r'\}', '$':r'\$', '&':r'\&',
          '#':r'\#', '^':r'\textasciicircum{}', '_':r'\_', '%':r'\%',
          '~':r'\textasciitilde{}'}

nao_mapeados = collections.Counter()

def escapar(t):
    return ''.join(ESCAPE.get(c, c) for c in t)

SENTINELAS = {S_COD, S_LNK, NEG_A, NEG_F, ITA_A, ITA_F, TAC_A, TAC_F, ASP_A, ASP_F}

def simbolizar(t):
    saida = []
    for c in t:
        if c in SENTINELAS:
            saida.append(c)
        elif c in SIMBOLOS:
            saida.append(SIMBOLOS[c])
        elif c in MOLDURA:
            saida.append(r'\gwmSimb{%s}' % c)
        elif ord(c) > 0x2000 and not unicodedata.category(c).startswith(('L', 'N', 'P', 'Z')):
            nao_mapeados[c] += 1
        elif 0x1F000 <= ord(c) <= 0x1FAFF:
            nao_mapeados[c] += 1
        else:
            saida.append(c)
    return ''.join(saida)

def inline(t, so_texto=False):
    """Converte marcação inline do Markdown em LaTeX."""
    codigos, links = [], []

    def _cod(m):
        codigos.append(m.group(1)); return f'{S_COD}{len(codigos)-1}{S_COD}'
    t = re.sub(r'`([^`]+)`', _cod, t)

    def _lnk(m):
        links.append((m.group(1), m.group(2))); return f'{S_LNK}{len(links)-1}{S_LNK}'
    t = re.sub(r'\[([^\]]*)\]\(([^)]+)\)', _lnk, t)

    if t.count('"') >= 2:
        t = re.sub(r'"([^"]*)"', lambda m: ASP_A + m.group(1) + ASP_F, t)
    t = re.sub(r'~~(.+?)~~', lambda m: TAC_A + m.group(1) + TAC_F, t)
    t = re.sub(r'\*\*(.+?)\*\*', lambda m: NEG_A + m.group(1) + NEG_F, t, flags=re.S)
    t = re.sub(r'(?<![\*\w])\*([^\*\n]+?)\*(?!\*)', lambda m: ITA_A + m.group(1) + ITA_F, t)

    t = escapar(t)
    if so_texto:
        for a in (NEG_A, NEG_F, ITA_A, ITA_F, TAC_A, TAC_F, ASP_A, ASP_F):
            t = t.replace(a, '')
        t = ''.join(c for c in t if c in SENTINELAS or
                    (c not in SIMBOLOS and c not in MOLDURA
                     and not (0x1F000 <= ord(c) <= 0x1FAFF)
                     and not (0xE000 <= ord(c) <= 0xF8FF)))
    else:
        t = (t.replace(NEG_A, r'\textbf{').replace(NEG_F, '}')
               .replace(ITA_A, r'\emph{').replace(ITA_F, '}')
               .replace(TAC_A, r'\sout{').replace(TAC_F, '}')
               .replace(ASP_A, '\u201c').replace(ASP_F, '\u201d'))
        t = simbolizar(t)

    for i, (rot, url) in enumerate(links):
        rot_l = inline(rot, so_texto)
        if so_texto or url.startswith(('http://', 'https://')) is False:
            sub = rot_l if so_texto else r'\textit{%s}' % rot_l
        else:
            sub = r'\href{%s}{%s}' % (url.replace('%', r'\%').replace('#', r'\#'), rot_l)
        t = t.replace(f'{S_LNK}{i}{S_LNK}', sub)

    for i, c in enumerate(codigos):
        if so_texto:
            sub = escapar(c)
        else:
            e = escapar(c)
            for k in ('入', '力', '⏸'):
                e = e.replace(k, r'{\gwmcjk %s}' % k if k != '⏸' else r'{\simbolos %s}' % k)
            for ch in ('/', '-', '.', ':', r'\_', '|', ','):
                e = e.replace(ch, ch + r'\allowbreak{}')
            sub = r'\texttt{\small %s}' % e
        t = t.replace(f'{S_COD}{i}{S_COD}', sub)
    return t

def limpar_titulo(t):
    t = re.sub(r'^[^\w`\d\(\[]+', '', t.strip())
    return t.strip()

# ------------------------------------------------------------------ tabelas
def cels(linha):
    linha = linha.strip()
    if linha.startswith('|'): linha = linha[1:]
    if linha.endswith('|'):   linha = linha[:-1]
    partes = re.split(r'(?<!\\)\|', linha)
    return [p.strip().replace('\\|', '|') for p in partes]

def tabela(bloco, dentro_caixa=False):
    cab = cels(bloco[0])
    n = len(cab)
    corpo = [cels(l) for l in bloco[2:]]
    corpo = [(r + [''] * n)[:n] for r in corpo]

    def limpo(x):
        return re.sub(r'[*`]', '', x)

    pesos, maior_token = [], []
    for i in range(n):
        celulas = [limpo(cab[i])] + [limpo(r[i]) for r in corpo]
        pesos.append(max(max((len(c) for c in celulas), default=1), 3) ** 0.72)
        # maior sequência sem espaço = trecho que o LaTeX não consegue quebrar
        tok = 1
        for c in celulas:
            for p in re.split(r'\s+', c):
                p = re.sub(r'\\[a-zA-Z]+\{?|\}', '', p)
                tok = max(tok, len(p))
        maior_token.append(tok)
    total = sum(pesos)
    larg = [p / total for p in pesos]

    tam = r'\footnotesize' if n <= 5 else (r'\scriptsize' if n <= 9 else r'\tiny')
    sep = 3
    desconto = 2 * n * sep + 4
    # piso por coluna: precisa caber a maior palavra indivisível
    pt_por_char = {r'\footnotesize': 4.1, r'\scriptsize': 3.6, r'\tiny': 2.8}[tam]
    disponivel = (500.0 if (n >= 7 and len(corpo) > 16) else 471.0) - desconto
    piso = [min(0.42, t * pt_por_char / disponivel) for t in maior_token]
    for _ in range(6):
        deficit = sum(max(0.0, piso[i] - larg[i]) for i in range(n))
        if deficit < 1e-4:
            break
        folga = sum(max(0.0, larg[i] - piso[i]) for i in range(n))
        if folga < 1e-6:
            break
        fator = min(1.0, deficit / folga)
        for i in range(n):
            if larg[i] < piso[i]:
                larg[i] = piso[i]
            else:
                larg[i] -= (larg[i] - piso[i]) * fator
    soma = sum(larg)
    larg = [x / soma for x in larg]
    col = ''.join('L{%.4f\\dimexpr\\linewidth-%dpt\\relax}' % (w * 0.995, desconto) for w in larg)

    lin_cab = ' & '.join(r'\gwmCab{%s}' % inline(c) for c in cab) + r' \\'
    linhas  = [' & '.join(inline(c) for c in r) + r' \\' for r in corpo]

    largo = n >= 7
    longa = len(corpo) > 16

    out = []
    if largo and longa and not dentro_caixa:
        out.append(r'\begin{landscape}')
    if (longa or len(corpo) > 24) and not dentro_caixa:
        out.append('{%s\\setlength{\\tabcolsep}{%dpt}' % (tam, sep))
        out.append(r'\begin{longtable}{%s}' % col)
        out.append(r'\toprule ' + lin_cab)
        out.append(r'\midrule \endfirsthead')
        out.append(r'\toprule ' + lin_cab)
        out.append(r'\midrule \endhead')
        out.append(r'\bottomrule \endfoot')
        out.extend(linhas)
        out.append(r'\end{longtable}}')
    else:
        out.append(r'\begin{center}')
        out.append(r'\begin{adjustbox}{max width=\linewidth}')
        out.append('{%s\\setlength{\\tabcolsep}{%dpt}' % (tam, sep))
        out.append(r'\begin{tabular}{%s}' % col.replace(r'\linewidth', r'\textwidth'))
        out.append(r'\toprule ' + lin_cab)
        out.append(r'\midrule')
        out.extend(linhas)
        out.append(r'\bottomrule')
        out.append(r'\end{tabular}}')
        out.append(r'\end{adjustbox}')
        out.append(r'\end{center}')
    if largo and longa and not dentro_caixa:
        out.append(r'\end{landscape}')
    return out

# ------------------------------------------------------------------ código
LINGUAGENS = {'sql':'SQL','javascript':'JavaScript','css':'CSS','json':'JSON',
              'bash':'Shell','gherkin':'Gherkin','markdown':'Markdown','mermaid':'Mermaid'}

MONO_SEGURO = {
    '✅':'✓', '☑':'✓', '✔':'✓', '❌':'✗', '⛔':'✗',
    '✕':'✗', '⚠':'!', '🚨':'!', '⭐':'★', '🎯':'◎',
    '🔥':'▲', '📚':'▪', '📌':'▪', '💡':'▪',
    '📦':'▪', '⏱':'▪', '🎩':'▪', '🔑':'▪',
    '🔗':'▪', '🔒':'▪', '⏳':'◌', '🔴':'●',
    '🟠':'◕', '🟡':'◑', '🟢':'○', '⚫':'■',
    '⬛':'█', '🔵':'●', '☐':'□', '👉':'→',
    '➡':'→', '⬅':'←', '⬆':'↑', '⬇':'↓',
    '️':'', '‍':'',
}

def sanear_mono(linhas):
    """Troca emojis por glifos existentes na fonte monoespacada."""
    saida = []
    for l in linhas:
        r = []
        for c in l:
            if c in MONO_SEGURO:            r.append(MONO_SEGURO[c])
            elif 0x1F000 <= ord(c) <= 0x1FAFF: r.append('▪')
            elif 0x2600 <= ord(c) <= 0x27bf and c not in '✓✗★☐☑': r.append('▪')
            elif 0x2300 <= ord(c) <= 0x23ff: r.append('▪')
            elif 0x4e00 <= ord(c) <= 0x9fff: r.append('?')
            else:                            r.append(c)
        saida.append(''.join(r))
    return saida

def quebrar_suave(linhas, limite=94):
    """Quebra linhas muito longas em pontos seguros, marcando a continuação."""
    saida = []
    for l in linhas:
        if len(l) <= limite:
            saida.append(l); continue
        recuo = len(l) - len(l.lstrip()) + 4
        atual = l
        while len(atual) > limite:
            corte = atual.rfind(' ', 0, limite)
            if corte <= recuo: corte = limite
            saida.append(atual[:corte])
            atual = ' ' * recuo + '\u21b3 ' + atual[corte:].lstrip()
        saida.append(atual)
    return saida

def bloco_codigo(linhas, lang, dentro_caixa=False):
    linhas = sanear_mono(linhas)
    largura = max((len(l) for l in linhas), default=0)
    altura  = len(linhas)
    quebrado = False
    if largura > 98 and altura > 40:
        linhas = quebrar_suave(linhas)
        largura = max((len(l) for l in linhas), default=0)
        quebrado = True

    if   largura <= 78: tam = r'\small'
    elif largura <= 87: tam = r'\footnotesize'
    else:               tam = r'\scriptsize'
    escala = largura > 98

    corpo = '\n'.join(linhas)
    amb = 'BVerbatim' if escala else 'Verbatim'
    v = [f'\\begin{{{amb}}}[fontsize={tam}]', corpo, f'\\end{{{amb}}}']
    if escala:
        v = [r'\begin{adjustbox}{max width=\linewidth}'] + v + [r'\end{adjustbox}']

    if dentro_caixa:
        return [r'\begin{center}\begin{minipage}{0.96\linewidth}'] + v + [r'\end{minipage}\end{center}']

    caixa = 'gwmDiagrama' if lang == '' else 'gwmCodigo'
    out = [f'\\begin{{{caixa}}}'] + v + [f'\\end{{{caixa}}}']
    leg = []
    if lang in LINGUAGENS: leg.append('Listagem em %s.' % LINGUAGENS[lang])
    if quebrado: leg.append('Linhas longas foram quebradas; \\gwmSimb{\u21b3} indica continuação.')
    if leg: out.append(r'\gwmLegenda{%s}' % ' '.join(leg))
    return out

# ------------------------------------------------------------------ blocos
def tipo_caixa(texto):
    cab = texto[:120]
    if '⚠' in cab:                        return 'gwmAlerta'
    if '📚' in cab:                        return 'gwmAula'
    if '🔥' in cab or '🎯' in cab:          return 'gwmChave'
    return 'gwmNota'

def blocos(linhas, dentro_caixa=False):
    out, i, n = [], 0, len(linhas)
    while i < n:
        l = linhas[i]

        # bloco de código
        m = re.match(r'^\s*```(\w*)\s*$', l)
        if m:
            lang = m.group(1); i += 1; buf = []
            while i < n and not re.match(r'^\s*```\s*$', linhas[i]):
                buf.append(linhas[i]); i += 1
            i += 1
            out += bloco_codigo(buf, lang, dentro_caixa); continue

        # citação -> caixa
        if l.startswith('>'):
            buf = []
            while i < n and (linhas[i].startswith('>') or
                             (linhas[i].strip() == '' and i + 1 < n and linhas[i+1].startswith('>'))):
                buf.append(re.sub(r'^>\s?', '', linhas[i])); i += 1
            bruto = '\n'.join(buf)
            amb = tipo_caixa(bruto)
            interno = blocos(buf, dentro_caixa=True)
            if dentro_caixa:
                out += [r'\begin{quote}'] + interno + [r'\end{quote}']
            else:
                out += [f'\\begin{{{amb}}}'] + interno + [f'\\end{{{amb}}}']
            continue

        # tabela
        if l.strip().startswith('|') and i + 1 < n and re.match(r'^\s*\|[\s:|-]+\|\s*$', linhas[i+1]):
            buf = []
            while i < n and linhas[i].strip().startswith('|'):
                buf.append(linhas[i]); i += 1
            out += tabela(buf, dentro_caixa); continue

        # título
        m = re.match(r'^(#{1,6})\s+(.*)$', l)
        if m:
            nivel, txt = len(m.group(1)), limpar_titulo(m.group(2))
            cmd = {1: 'section', 2: 'section', 3: 'subsection',
                   4: 'subsubsection', 5: 'paragraph', 6: 'paragraph'}[nivel]
            curto = inline(txt, so_texto=True)
            out.append(r'\%s[%s]{%s}' % (cmd, curto, inline(txt)))
            i += 1; continue

        # régua horizontal
        if re.match(r'^\s*---+\s*$', l):
            j = i + 1
            while j < n and linhas[j].strip() == '': j += 1
            if not (j < n and linhas[j].startswith('#')):
                out.append(r'\gwmregua')
            i += 1; continue

        # lista não ordenada
        if re.match(r'^\s*[-*]\s+', l):
            itens = []
            while i < n and re.match(r'^\s*[-*]\s+', linhas[i]):
                t = re.sub(r'^\s*[-*]\s+', '', linhas[i])
                i += 1
                while (i < n and linhas[i].strip() != ''
                       and re.match(r'^\s{2,}\S', linhas[i])
                       and not re.match(r'^\s*([-*]|\d+\.)\s+', linhas[i])):
                    t += ' ' + linhas[i].strip(); i += 1
                i -= 1
                mk = re.match(r'^\[( |x|X)\]\s*(.*)$', t)
                if mk:
                    marca = r'\gwmCaixaOk{}' if mk.group(1).lower() == 'x' else r'\gwmCaixa{}'
                    itens.append(r'\item[%s] %s' % (marca, inline(mk.group(2))))
                else:
                    itens.append(r'\item %s' % inline(t))
                i += 1
            amb = 'itemize' if not any(x.startswith(r'\item[') for x in itens) else 'itemize'
            out += [r'\begin{%s}' % amb] + itens + [r'\end{%s}' % amb]; continue

        # lista ordenada
        if re.match(r'^\s*\d+\.\s+', l):
            itens = []
            while i < n and re.match(r'^\s*\d+\.\s+', linhas[i]):
                t = re.sub(r'^\s*\d+\.\s+', '', linhas[i]); i += 1
                while (i < n and linhas[i].strip() != ''
                       and re.match(r'^\s{2,}\S', linhas[i])
                       and not re.match(r'^\s*([-*]|\d+\.)\s+', linhas[i])):
                    t += ' ' + linhas[i].strip(); i += 1
                itens.append(r'\item %s' % inline(t))
            out += [r'\begin{enumerate}'] + itens + [r'\end{enumerate}']; continue

        # linha em branco
        if l.strip() == '':
            if out and out[-1] != '': out.append('')
            i += 1; continue

        # parágrafo
        par = []
        while i < n and linhas[i].strip() != '' and not re.match(
                r'^(#{1,6}\s|>|\s*```|\s*[-*]\s|\s*\d+\.\s|\s*---+\s*$)', linhas[i]) \
                and not linhas[i].strip().startswith('|'):
            par.append(linhas[i].strip()); i += 1
        if par:
            out.append(inline(' '.join(par)))
        else:
            i += 1
    return out

# ------------------------------------------------------------------ documento
def converter(caminho, titulo_curto):
    txt = open(caminho, encoding='utf-8').read()
    linhas = txt.replace('\t', '    ').splitlines()
    titulo = limpar_titulo(re.sub(r'^#\s+', '', linhas[0]))
    resto = linhas[1:]
    # subtítulo: linha "## ..." imediatamente seguinte vira parte do título
    corpo = blocos(resto)
    tit_tex   = inline(titulo)
    tit_plano = inline(titulo, so_texto=True)
    return tit_tex, tit_plano, corpo

def escrever(dest, tit_tex, corpo, bloco, origem):
    """Escreve o .tex de um documento avulso, com capa e o estilo do jogo."""
    with open(dest, 'w', encoding='utf-8') as f:
        f.write('%% Gerado por docs/latex/md2tex.py a partir de ' + origem + ' — NÃO EDITAR À MÃO.\n')
        f.write(r'\providecommand{\VDraiz}{' + RAIZ + '/}' + '\n')
        f.write(r'\documentclass[11pt,a4paper]{article}' + '\n')
        f.write(r'\usepackage{gwmdoc}' + '\n')
        f.write(r'\hypersetup{pdftitle={%s},pdfauthor={Ronivaldo Domingues de Andrade},'
                r'pdfsubject={Vigilante Digital — GWM-2026.2}}' % inline(tit_tex, so_texto=True) + '\n')
        f.write(r'\begin{document}' + '\n')
        f.write(r'\gwmcapa{%s}{%s}{Gerado a partir de \texttt{%s}.}' % (tit_tex, bloco, escapar(origem)) + '\n')
        f.write(r'\gwmdocsolo{%s}' % tit_tex + '\n\n')
        f.write('\n'.join(corpo).replace('\n\n\n', '\n\n'))
        f.write('\n\n' + r'\end{document}' + '\n')

def listar():
    """Os .md da documentação, na ordem de leitura: índice e depois cada tema."""
    docs = [(os.path.join(DOCS, 'README.md'), 'Índice geral', os.path.join(DOCS, 'indice.pdf'))]
    for pasta, rotulo in TEMAS:
        for raiz, dirs, nomes in os.walk(os.path.join(DOCS, pasta)):
            dirs.sort()
            for nome in sorted(nomes):
                if nome.endswith('.md'):
                    p = os.path.join(raiz, nome)
                    docs.append((p, rotulo, p[:-3] + '.pdf'))
    return docs

def compilar(tex, pasta):
    """Roda o XeLaTeX duas vezes (marcadores e referências); devolve o PDF ou None."""
    env = dict(os.environ, TEXINPUTS=AQUI + '//:')
    for _ in range(2):
        r = subprocess.run(['xelatex', '-interaction=nonstopmode', '-halt-on-error',
                            '-output-directory', pasta, tex],
                           cwd=pasta, env=env, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    pdf = os.path.join(pasta, os.path.basename(tex)[:-4] + '.pdf')
    return pdf if r.returncode == 0 and os.path.exists(pdf) else None

def main(args):
    so_tex = None
    if args[:1] == ['--so-tex']:
        so_tex, args = os.path.abspath(args[1]), args[2:]
    alvos = {os.path.abspath(a) for a in args}
    docs = [d for d in listar() if not alvos or d[0] in alvos]
    if alvos and len(docs) != len(alvos):
        sys.exit('ERRO: arquivo fora da documentação: %s' % ', '.join(sorted(alvos - {d[0] for d in docs})))
    if so_tex is None and not shutil.which('xelatex'):
        sys.exit('ERRO: xelatex não encontrado (instale o TeX Live com XeLaTeX).')

    pasta = so_tex or tempfile.mkdtemp(prefix='vd-docs-')
    os.makedirs(pasta, exist_ok=True)
    falhas = []
    for md, bloco, pdf in docs:
        origem = os.path.relpath(md, RAIZ)
        tit_tex, _, corpo = converter(md, None)
        tex = os.path.join(pasta, re.sub(r'[^A-Za-z0-9]+', '-', origem[:-3]).strip('-') + '.tex')
        escrever(tex, tit_tex, corpo, bloco, origem)
        if so_tex:
            print('  tex  %s' % os.path.relpath(tex)); continue
        gerado = compilar(tex, pasta)
        if gerado:
            shutil.copyfile(gerado, pdf)
            print('  ok   %-60s' % os.path.relpath(pdf, RAIZ))
        else:
            falhas.append(origem)
            print('  ERRO %-60s (log em %s)' % (origem, tex[:-4] + '.log'))
    if nao_mapeados:
        print('\n  Símbolos descartados (sem mapeamento):')
        for c, q in nao_mapeados.most_common():
            print('    U+%04X %s  x%d' % (ord(c), unicodedata.name(c, '?'), q))
    print('\n  %d documento(s), %d falha(s)' % (len(docs), len(falhas)))
    if not so_tex and not falhas:
        shutil.rmtree(pasta, ignore_errors=True)
    return 1 if falhas else 0

if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
