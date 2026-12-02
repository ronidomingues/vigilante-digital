# Publicação do jogo — explicação do código

Para quem vai manter os dois workflows. Os passos são citados pelo nome (`name:`).

## 1. `publicar-jogo.yml` (neste repositório)

### Gatilhos (`on`)

| Gatilho | Por quê |
|---|---|
| `push` na `main`, com `paths` | Só roda quando muda algo do jogo ou dos testes (`index.html`, `css/**`, `js/**`, `assets/**`, `testes/**`, `LICENSE`, `ATTRIBUTIONS.md`) ou o próprio workflow. Mudar só a documentação não publica nada |
| `workflow_dispatch` | Permite rodar à mão (`gh workflow run`) |

`permissions: contents: read` deixa o `GITHUB_TOKEN` só com leitura: o envio usa a deploy
key, nunca o token. `concurrency` com `cancel-in-progress: false` faz os envios esperarem um
pelo outro, na ordem; nenhum é descartado no meio.

### Passos

| Passo | Faz | Decisão |
|---|---|---|
| **Baixar o projeto** | `actions/checkout@v7` | — |
| **Testar as regras do jogo antes de publicar** | `node --test testes/regras.test.js` | Regra quebrada não chega ao público. O teste de navegador não roda aqui: ele precisa de um Chromium com o protocolo DevTools e é coberto na validação antes do merge |
| **Conferir o conteúdo educativo** | `ferramentas/validar_conteudo.py` | As restrições do DDL e o jargão proibido valem também na publicação |
| **Montar a pasta só com o que o jogo precisa** | Copia a lista fechada de arquivos para `$RUNNER_TEMP/jogo` e confere se todo `src="js/..."` do `index.html` veio junto | Lista **fechada** (e não "tudo menos X"): arquivo novo fora da lista não vaza para o público por acidente. Script novo em `js/` vem sempre, porque a pasta inteira é copiada; o `grep` pega o caso de um script fora de `js/` |
| **Preparar a chave de envio** | Grava a chave do secret em `~/.ssh/vg_digital` (permissão 600) e fixa a chave pública do `github.com` em `known_hosts` | Falha com mensagem clara se o secret estiver vazio. A chave do servidor é fixada (`StrictHostKeyChecking=yes`) para o envio não aceitar outro servidor |
| **Enviar para o vg-digital** | Clona o destino, espelha a pasta com `rsync -a --delete`, comita e envia | `--exclude .git .github README.md`: o destino guarda o seu histórico, o seu workflow e o seu README. Sem diferença, sai sem commit. A mensagem segue a convenção do projeto e cita o commit de origem (`${GITHUB_SHA::7}`) |

`GIT_SSH_COMMAND` usa `-o IdentitiesOnly=yes` para o `ssh` oferecer só a deploy key, e não
outras chaves do runner.

## 2. `pages.yml` (no `andradasdev/vg-digital`)

| Parte | Faz | Decisão |
|---|---|---|
| `on` | `push` na `main` e `workflow_dispatch` | Todo push no `vg-digital` vem da sincronização, então publica sempre |
| `permissions` | `contents: read`, `pages: write`, `id-token: write` | O mínimo que o `deploy-pages` exige |
| `concurrency: pages` | Uma publicação por vez | — |
| **Conferir se o jogo está completo** | Testa a presença de arquivos essenciais e de todo script citado no `index.html` | Página quebrada não vai ao ar |
| **Montar o site só com o jogo** | Copia o jogo para `_site/` | O `README.md` e o `.github/` não são publicados |
| **Preparar**, **Empacotar**, **Publicar** | `configure-pages@v6`, `upload-pages-artifact@v5` (pasta `_site`), `deploy-pages@v5` | As Actions oficiais; sem Jekyll, os arquivos são servidos como estão |

O `environment: github-pages` liga a execução ao ambiente do Pages e mostra o endereço
publicado na página da execução.

## 3. Armadilhas

- **`node --test testes/` falha no Node 24 do runner** (ele tenta carregar a pasta como módulo,
  `MODULE_NOT_FOUND`), embora funcione no Node 26. O workflow passa o arquivo,
  `testes/regras.test.js`.
- **O contexto `runner` não existe no `env` do job.** Por isso o caminho da pasta é escrito
  como `$RUNNER_TEMP/jogo` dentro dos scripts, e não numa variável `env` do job.
- **Push feito com o `GITHUB_TOKEN` não dispara outros workflows.** O envio usa a deploy key,
  e por isso o push no `vg-digital` dispara o `pages.yml`.
- **`rsync --delete` sem os `--exclude`** apagaria o workflow e o README do destino.
- **Pages ativado depois do primeiro push:** a primeira publicação precisa ser disparada à mão
  (`gh workflow run pages.yml -R andradasdev/vg-digital`).

## 4. Como testar

O passo de montagem pode ser simulado localmente, sem enviar nada:

```bash
export RUNNER_TEMP=$(mktemp -d)
python3 -c "import yaml;d=yaml.safe_load(open('.github/workflows/publicar-jogo.yml'));print([s for s in d['jobs']['publicar']['steps'] if s['name'].startswith('Montar')][0]['run'])" > /tmp/montar.sh
bash /tmp/montar.sh                              # lista os arquivos montados
gh repo clone andradasdev/vg-digital "$RUNNER_TEMP/destino"
rsync -a --delete --exclude .git --exclude .github --exclude README.md "$RUNNER_TEMP/jogo/" "$RUNNER_TEMP/destino/"
git -C "$RUNNER_TEMP/destino" status --short     # o que a sincronização mudaria
```

## 5. Como estender

| Para | Mexa em |
|---|---|
| Publicar um arquivo novo fora de `js/`, `css/`, `assets/sprites/` e `assets/audio/` | Passo **Montar a pasta** (um `cp`) e, se o arquivo for essencial, a lista do passo **Conferir** do `pages.yml` |
| Trocar o repositório de destino | `DESTINO` no `env` do job e uma deploy key nova |
| Publicar em domínio próprio | Configure o domínio no Pages do `vg-digital` (**Settings → Pages**) |
