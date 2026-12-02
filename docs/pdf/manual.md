# gerar-pdf.py — manual de uso

Como gerar o PDF de um manual, ou de todos, e o que fazer quando algo falha. Para entender como o gerador funciona, veja a documentação (README.md).

## 1. Gerar o PDF de um manual

Na raiz do `roniandrade`:

```bash
python3 docs/pdf/gerar-pdf.py docs/manifesto/manual.md
```

O PDF sai ao lado do `.md`, como `manual.pdf`, e o comando mostra o caminho e o tamanho:

```
docs/manifesto/manual.pdf  (61 KB)
```

Para gravar em outro lugar, passe o destino:

```bash
python3 docs/pdf/gerar-pdf.py docs/manifesto/manual.md /tmp/teste.pdf
```

## 2. Gerar todos

```bash
python3 docs/pdf/gerar-pdf.py --todos
```

Gera o PDF de cada `docs/*/manual.md`. Use depois de mudar o `estilo.css`, para todos os
manuais ficarem com o visual novo.

## 3. Quando gerar

Sempre que um `manual.md` mudar, **na mesma alteração**: o PDF desatualizado engana o
leitor. Commite o `.md` e o `.pdf` juntos.

## 4. Escrever um manual que fique bom no PDF

| Faça | Por quê |
|---|---|
| Comece com `# <Ferramenta> — manual de uso` | Vira o título da capa |
| Escreva logo abaixo um parágrafo curto, sem links, dizendo para que serve o manual | Vira o subtítulo da capa |
| Organize em `##` (seções) e `###` (subseções) | Viram o sumário |
| Use tabelas para listas de opções, comandos e mensagens | Ficam legíveis no papel |
| Use `>` para avisos importantes | Viram caixas amarelas |
| Use blocos de código com três crases | Viram blocos escuros |

## 5. Conferir o resultado

```bash
pdfinfo docs/manifesto/manual.pdf          # número de páginas e título
xdg-open docs/manifesto/manual.pdf         # abre no leitor de PDF (Linux)
```

## 6. Problemas comuns

| Mensagem | O que fazer |
|---|---|
| `Arquivo não encontrado: …` | Confira o caminho do `.md` (relativo à pasta em que o comando é rodado) |
| `O programa weasyprint não está no PATH` | `pip install --user weasyprint` e confira se `~/.local/bin` está no `PATH`. No Windows: baixe o `weasyprint-windows-onefile.zip` da página de *releases* do WeasyPrint no GitHub, extraia (por exemplo, em `%LOCALAPPDATA%\Programs\weasyprint`), ponha a pasta do `weasyprint.exe` no `PATH` do usuário e abra um terminal novo |
| `Failed to build installable wheels` (`brotli`, `zopfli`) no `pip` | O Python é novo demais para as dependências do WeasyPrint; no Windows, use o `weasyprint.exe` da linha acima |
| `No module named 'markdown'` | `sudo apt install python3-markdown` ou `pip install --user markdown` |
| `O weasyprint falhou com …` | Leia o erro mostrado; costuma ser uma fonte ou biblioteca do sistema faltando (Pango) |
| A capa mostra o subtítulo errado | O primeiro parágrafo depois do título é o subtítulo: ajuste-o no `.md` |
| Uma seção não aparece no sumário | Só entram `##` e `###`; títulos `####` ficam de fora |
