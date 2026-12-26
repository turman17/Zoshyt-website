---
title: "Como acompanhar o que seu agente de código faz"
description: "Acompanhe um agente de código com a transcrição, git diff, modo plano, hooks e um painel lateral para notas e testes."
h1: "Acompanhe o que seu agente de código faz"
updated: 2026-12-26
---

Para acompanhar o que um agente de código faz, observe três coisas: o que ele planeja, o que ele muda e se as verificações passam. O modo plano e a transcrição cobrem a primeira, o git cobre a segunda e os resultados de testes cobrem a terceira. Um painel lateral pode mostrar notas, diagramas e resultados conforme chegam.

## Antes de começar: peça um plano

O Claude Code tem um modo plano. Aperte `Shift+Tab` para alternar entre os [modos de permissão](https://code.claude.com/docs/en/permission-modes) até chegar nele. Assim você lê a abordagem antes que arquivos mudem. Com outros agentes, pedir “liste os passos primeiro” é um jeito simples de obter o mesmo.

Combinem também onde ele deve parar e perguntar. Se um agente vai mudar como uma importação trata linhas ruins, você quer decidir isso antes de o código existir, não descobrir no diff.

![A line in three parts. Before the work: a plan. During it: the transcript and notes. After it: the diff and the tests.](/images/follow-what-your-coding-agent-does/plan-transcript-notes-diff-tests-while-an-agent-works.svg "What to look at before, during and after the work.")

## Enquanto ele trabalha: a transcrição

No Claude Code, `Ctrl+O` abre o [visualizador da transcrição](https://code.claude.com/docs/en/interactive-mode), com o uso detalhado das ferramentas. Use quando quiser saber exatamente qual comando rodou.

Ela é completa, mas longa. É boa para conferir um passo, menos para uma visão geral.

## O que mudou: git

O git mostra o que está no disco, não importa o que o agente diga.

```sh
git status --short
git diff --stat
git diff
```

Arquivos novos não aparecem no `git diff` até você adicioná-los, então leia também a lista de status. Faça um commit antes de uma tarefa grande, para o diff conter só o trabalho novo. Para trabalho em paralelo, o Claude Code pode usar um [git worktree](https://code.claude.com/docs/en/common-workflows) separado por sessão, para as edições não colidirem.

## Seja avisado quando ele precisar de você

Os [hooks](https://code.claude.com/docs/en/hooks-guide) do Claude Code executam os seus próprios comandos em certos eventos, como uma notificação quando ele espera uma resposta. Hooks também podem executar um comando depois de cada edição de arquivo. Isso ajuda quando você trabalha em outra janela.

## Um painel lateral para notas, diagramas e testes

O [zoshyt watch](/docs/watch/) é um painel ao lado do agente que reúne o que ele cria:

```sh
zoshyt watch
```

Imagens novas, arquivos Markdown e diagramas Mermaid aparecem sozinhos. O agente também pode enviar uma nota curta sobre o que está tentando e por quê:

```sh
zoshyt post <<'EOF'
Trying a **smaller** step: the loss jumps.
EOF
```

E ele pode transformar execuções de testes em cartões:

```sh
zoshyt test pytest -q
```

Um cartão mostra `✓ passed` ou `✗ failed`. Uma nova execução do mesmo comando o substitui. Dê ao seu agente o [texto de instruções](/docs/tell-your-agent/) para ele publicar notas e envolver os testes.

![The Zoshyt pane with a note, Trying a smaller step: the loss jumps, and a test card that says passed, 3 tests.](/images/follow-what-your-coding-agent-does/agent-note-and-test-card-in-a-side-pane.webp "A note and a test card from the two commands above.")

Saiba o que ele não faz. Ele mostra o que o agente publica e salva, não cada ação. Não é um visualizador de diff nem um log. As notas são escritas pelo agente, então confira afirmações importantes com git e testes. Roda no macOS e no Linux, não no Windows. Imagens precisam do protocolo Kitty graphics, e no Linux ainda não conferimos como elas aparecem no terminal.

## Diagramas para o design

Um diagrama de um fluxo pode ser mais rápido de conferir que três parágrafos. Peça um bloco Mermaid. O GitHub desenha esses blocos em Markdown, e o [guia de Mermaid](/guides/mermaid-in-the-terminal/) mostra como vê-los em um terminal.

## O que procurar

Observar só ajuda se você souber o que deve preocupar. Pare e pergunte quando vir uma destas coisas:

- um teste editado ou pulado para passar
- mudanças em arquivos de que a tarefa não precisa
- uma dependência nova que ninguém pediu
- o mesmo comando falhando várias vezes com pequenas mudanças
- uma alegação de sucesso sem nenhum teste executado depois da última edição

A lista é curta de propósito. Cada item é fácil de conferir com `git diff` ou um cartão de teste.

## Junte tudo

| Pergunta | Ferramenta |
|---|---|
| O que ele vai fazer? | modo plano |
| O que ele acabou de executar? | transcrição |
| O que mudou? | `git status`, `git diff` |
| Ainda funciona? | testes, no modo watch ou em um cartão |
| Por que escolheu isso? | notas e diagramas |
| Está esperando por mim? | hooks |

Você não precisa de tudo. Para uma correção pequena, um diff e uma rodada de testes bastam. Em uma tarefa longa, um plano, notas curtas e cartões de teste permitem pará-lo cedo quando algo dá errado.

## Perguntas

### Isso funciona com outros agentes além do Claude Code?

git e monitores de testes funcionam com qualquer agente. O `zoshyt` funciona ao lado de qualquer agente de terminal que execute comandos de shell. O modo plano, o visualizador da transcrição e os hooks, como descritos aqui, são recursos do Claude Code.

### Posso parar o agente quando vejo um erro?

Sim. No Claude Code, aperte `Esc` para interromper e explique o que está errado. Corrigir cedo custa menos que um longo caminho errado.

### Devo ler cada linha que ele escreve?

Leia o diff antes de fazer commit ou merge. Notas e cartões ajudam a decidir onde olhar. Eles não substituem a leitura.
