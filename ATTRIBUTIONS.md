# Créditos e licenças — Vigilante Digital

Projeto GWM-2026.2 · Projeto de Extensão UNISUAM 2026.2

Este arquivo cumpre a regra operacional do Plano de Aquisições §3:
**nenhum arquivo entra em `assets/` sem uma linha aqui.**

---

## 1. Arte e áudio

| Ativo | Arquivos | Autoria | Licença | Origem |
|---|---|---|---|---|
| Sprites do jogo | `assets/sprites/*.png` | Equipe do projeto GWM-2026.2 | **CC0 1.0 (domínio público)** | Autoral — gerado por `ferramentas/gerar_sprites.py` |
| Efeitos sonoros | `assets/audio/*.wav` | Equipe do projeto GWM-2026.2 | **CC0 1.0 (domínio público)** | Autoral — sintetizado por `ferramentas/gerar_audio.py` |
| Identidade visual | `assets/marca/*` | Equipe do projeto GWM-2026.2 | **CC BY 4.0** | Autoral — gerado por `ferramentas/gerar_marca.py` |
| Fonte de bitmap da marca | embutida em `gerar_marca.py` | Equipe do projeto GWM-2026.2 | **CC0 1.0** | Autoral |
| Cenários das 3 fases | `assets/sprites/cenario-fase*.png` | Equipe do projeto GWM-2026.2 | **CC0 1.0** | Autoral — gerado por `ferramentas/gerar_sprites.py` |
| Banco de conteúdo educativo | `js/dominio/*.js` | Equipe do projeto GWM-2026.2 | **CC0 1.0** | Autoral — 24 mensagens, 5 sinais, 3 fases |

> A identidade visual sai como **CC BY** e não CC0 de propósito: a marca identifica
> este projeto. Liberá-la em domínio público permitiria que qualquer pessoa se
> apresentasse como "Vigilante Digital", inclusive para fins que o projeto não endossa.
> **Escolher licença é decisão de produto, não formalidade jurídica.**

## 2. Tipografia da interface

| Ativo | Licença | Observação |
|---|---|---|
| Atkinson Hyperlegible — Regular e Bold | **SIL Open Font License 1.1** | ✅ Baixada em 14/09/2026 de `github.com/googlefonts/atkinson-hyperlegible`. Copyright 2020 Braille Institute of America, Inc. Arquivos em `assets/fontes/` (`.woff2` para a web, `.ttf` de reserva), com o **`OFL.txt` ao lado** — a licença exige que o aviso acompanhe o software, e citar não basta. Embutida localmente, nunca carregada do Google Fonts (RNF-23, Plano B do R-09). |

## 3. Ativos de terceiros

**Um:** a família tipográfica Atkinson Hyperlegible (§2), sob SIL OFL 1.1.
Todo o restante de `assets/` e de `js/dominio/` é autoral.

Se algum asset de terceiro for incorporado, acrescente aqui: arquivo, autor, URL de
origem, licença exata, data do download — e registre também na tabela do §3 do
Plano de Aquisições.

> ⚠️ Conteúdo **sem licença declarada não é livre**. Por padrão, tudo é protegido por
> direito autoral. "Estava na internet" não é autorização.

## 4. Conteúdo educativo

As mensagens do banco de conteúdo são **autorais**, redigidas a partir de padrões de
golpe descritos em fontes públicas (cartilhas Febraban, gov.br, CERT.br).

Nenhuma mensagem reproduz nome, marca, logotipo ou identidade visual de instituição
real — restrição **RE-12**, registrada por risco jurídico e pelo risco de o material
ser confundido com comunicação oficial de um banco.
