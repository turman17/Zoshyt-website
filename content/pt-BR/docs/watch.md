---
title: "zoshyt watch: o trabalho do seu agente ao vivo"
description: "O zoshyt watch mostra imagens novas, diagramas, notas em Markdown e resultados de testes em um painel do terminal."
h1: "Observar um projeto"
updated: 2027-01-02
---

`zoshyt watch` é um painel de terminal que mostra o que o seu agente de código cria em um projeto. Imagens, diagramas, documentos, notas curtas e resultados de testes aparecem ali, os mais novos embaixo. Você o deixa aberto ao lado do agente e não precisa abrir arquivos um por um.

```sh
zoshyt watch             # a pasta atual
zoshyt watch ~/my-app    # outra pasta
```

## O que aparece sozinho

Imagens (PNG, JPEG, GIF, WebP, SVG), arquivos Markdown e arquivos Mermaid (`.mmd`, `.mermaid`) aparecem quando são criados ou alterados com o painel aberto. Estes não:

- arquivos e pastas que o git ignora, e os ocultos
- arquivos em submódulos e em outros repositórios dentro do projeto
- mais de 10 arquivos de uma vez, como depois de trocar de branch. Eles viram uma só linha, por exemplo `34 files changed`.

## Publicar um arquivo ou uma nota

`zoshyt post` mostra qualquer imagem, diagrama ou arquivo Markdown, mesmo um que o git ignore. Funciona também com o painel fechado.

```sh
zoshyt post build/plot.png
echo 'Trying a **smaller** step: the loss jumps.' | zoshyt post
```

Arquivos de fora do projeto só são mostrados se você os publicou neste computador.

Uma fórmula sozinha em uma linha, entre `$$` ou `$`, é desenhada. Dentro de uma frase ela vira um texto legível como `x²`, ou fica como foi escrita.

## Diagramas

Um bloco de código `mermaid` em uma nota ou em um arquivo Markdown é desenhado como imagem nas cores do seu terminal. Estes tipos foram verificados: fluxograma, sequência, classes, estados, ER, Gantt e mapa mental. Outros podem funcionar.

Um diagrama quebrado ou grande demais continua como código, com uma linha que diz o motivo. No Linux, os diagramas também continuam como código se não houver uma fonte comum como DejaVu Sans, Liberation Sans ou Noto Sans. Em um terminal sem imagens, todos os diagramas continuam como código.

## Resultados de testes

Coloque `zoshyt test` na frente de um comando, e o resultado vira um cartão:

```sh
zoshyt test pytest -q
```

O comando roda como sempre, com a mesma saída e o mesmo código de saída. O cartão diz `✓ passed` ou `✗ failed`, ou `interrupted` depois de `Ctrl+C`. A próxima execução do mesmo comando na mesma pasta substitui o cartão.

Para `&&` ou um pipe, envolva a linha:

```sh
zoshyt test bash -c 'ruff check . && pytest -q'
```

Mais no guia sobre [resultados de testes ao lado do agente](/guides/test-results-beside-your-agent/).

## Teclas e mouse

| Tecla | Ação |
|---|---|
| `↓` / `↑` | próximo cartão ou anterior; um cartão mais alto que o painel é percorrido primeiro |
| `j` / `k` | próximo cartão ou anterior, sempre na hora |
| `PgUp` `PgDn` | rolar |
| `g` / `G` | topo ou fim |
| `z` | abrir uma imagem, tabela ou texto longo no painel inteiro |
| `p` | em uma imagem ampliada: fixá-la, para compará-la com outra |
| `space` | em uma imagem ampliada: alternar entre a fixada e a atual |
| `q` ou `Ctrl+C` | sair |

Um clique seleciona um cartão e a roda rola. Como o painel usa o mouse, selecionar texto exige a tecla de desvio do seu terminal, muitas vezes `Shift`.

## Perguntar ao agente sobre um cartão

Selecione um cartão e diga ao agente “essa nota” ou “essa falha”. O agente pode executar este comando para lê-lo:

```sh
zoshyt show --selected .
```

Adicione essa regra às instruções do projeto; veja [conte ao seu agente](/docs/tell-your-agent/).

## O que é guardado e o que é enviado

Os últimos 200 cartões ficam em `.zoshyt/` no projeto. O git ignora essa pasta sem mudar o seu `.gitignore`. A observação não usa IA. O único uso de rede é procurar uma versão nova, e você pode desligar com `ZOSHYT_NO_UPDATE_CHECK=1`.

A saída dos testes é salva como está, incluindo senhas ou chaves que o comando imprimir. Uma saída ocupa até cerca de 1 MB, e todas juntas até 50 MB.
