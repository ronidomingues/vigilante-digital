# Publicação do jogo — manual de uso

Como publicar uma versão nova do Vigilante Digital no GitHub Pages, acompanhar a publicação e resolver os problemas mais comuns.

## 1. Publicar uma versão nova

Não há comando: **basta a mudança chegar à `main`** deste repositório (pelo merge de um PR).
Se o push mudar algum arquivo do jogo (`index.html`, `css/`, `js/`, `assets/`, `testes/`,
`LICENSE`, `ATTRIBUTIONS.md`), a publicação começa sozinha:

1. o workflow **Publicar o jogo no vg-digital** roda aqui e envia o jogo para o
   `andradasdev/vg-digital`;
2. lá, o workflow **Publicar no GitHub Pages** publica a página.

Em um ou dois minutos, a versão nova está em https://andradasdev.github.io/vg-digital/

## 2. Publicar sem mudar nada

Para forçar a publicação (por exemplo, depois de configurar a chave pela primeira vez):

```bash
gh workflow run publicar-jogo.yml -R ronidomingues/vigilante-digital
```

Para publicar de novo só a página, com os arquivos que já estão no `vg-digital`:

```bash
gh workflow run pages.yml -R andradasdev/vg-digital
```

## 3. Acompanhar

```bash
gh run list -R ronidomingues/vigilante-digital --workflow publicar-jogo.yml --limit 3
gh run list -R andradasdev/vg-digital --workflow pages.yml --limit 3
gh run watch <número da execução> -R <repositório>
```

Na página do repositório, aba **Actions**, aparecem as mesmas execuções, com o log de cada
passo.

## 4. Configurar a chave (uma vez só)

A sincronização precisa de uma deploy key. A organização `andradasdev` precisa permitir deploy
keys (**Settings → Member privileges → Deploy keys**); sem isso, a API responde *Deploy keys are
disabled for this repository*. Gere o par de chaves, ponha a pública no
`vg-digital` (com escrita) e a privada no secret deste repositório, e apague a privada do
computador:

```bash
D=$(mktemp -d)
ssh-keygen -q -t ed25519 -N "" -C "vigilante-digital -> vg-digital" -f "$D/chave"
gh api -X POST repos/andradasdev/vg-digital/keys -F read_only=false \
   -f title="Publicação a partir de ronidomingues/vigilante-digital" -f key="$(cat "$D/chave.pub")"
gh secret set VG_DIGITAL_DEPLOY_KEY -R ronidomingues/vigilante-digital < "$D/chave"
shred -u "$D/chave" && rm -rf "$D"
```

Para trocar a chave (se ela vazar, por exemplo), apague a antiga em **Settings → Deploy keys**
do `vg-digital` e repita os comandos. Para conferir: `gh api repos/andradasdev/vg-digital/keys`
e `gh secret list -R ronidomingues/vigilante-digital`.

## 5. Ler as mensagens

| Mensagem no log | O que quer dizer |
|---|---|
| `Nada mudou no jogo; nada a enviar.` | Os arquivos do jogo já eram iguais aos do `vg-digital`. Normal |
| `O secret VG_DIGITAL_DEPLOY_KEY não está configurado` | Falta a chave (seção 4) |
| `Deploy keys are disabled for this repository` (ao criar a chave) | A organização bloqueia deploy keys; libere em **Settings → Member privileges** (seção 4) |
| `Faltou js/...` | O `index.html` carrega um script que não foi copiado. Confira o passo **Montar a pasta** do workflow |
| `Falta o arquivo ...` (no `vg-digital`) | O jogo chegou incompleto; a página não é publicada até isso ser resolvido |
| Teste falhou em **Testar as regras do jogo** | Uma regra quebrou: nada é enviado. Corrija e faça um push novo |

## 6. Problemas comuns

| Problema | Causa e solução |
|---|---|
| `Permission denied (publickey)` no passo **Enviar** | A chave do secret não é a da deploy key, ou a deploy key não tem escrita. Refaça a seção 4 |
| `Host key verification failed` | O GitHub trocou a chave SSH do servidor. Pegue a nova com `gh api meta --jq '.ssh_keys[]'` e atualize a linha `known_hosts` do workflow |
| O workflow não rodou depois do merge | O push não mudou nenhum arquivo do jogo. Rode-o à mão (seção 2) |
| A página mostra a versão antiga | O navegador guardou a anterior: recarregue com Ctrl+Shift+R. O Pages também leva alguns minutos para atualizar |
| Alguém editou o jogo direto no `vg-digital` | A próxima sincronização desfaz. Leve a mudança para este repositório |
