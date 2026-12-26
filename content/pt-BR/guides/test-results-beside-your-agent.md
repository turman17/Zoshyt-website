---
title: "Resultados de testes ao lado do agente de código"
description: "Mantenha à vista os testes que falham enquanto o agente trabalha, com monitores de arquivos, modo watch ou um cartão."
h1: "Resultados de testes ao lado do agente"
updated: 2026-12-26
---

Para manter os resultados de testes ao lado do agente de código, execute-os em um segundo painel. O modo watch da ferramenta de testes ou um monitor de arquivos roda os testes de novo quando os arquivos mudam. Já o `zoshyt test` mostra cada execução do agente como um cartão, para você ver quais testes falharam e por quê sem rolar o chat para cima.

## O problema

Um agente roda testes na própria saída. O resultado sobe na tela enquanto ele continua trabalhando. Uma falha de um tempo atrás fica muitas linhas acima, e você pode não notar que nunca houve uma execução depois.

![Duas janelas de terminal. Na primeira, uma linha com um X vermelho subiu e saiu da vista. Na segunda, um cartão com o X vermelho continua à vista.](/images/test-results-beside-your-agent/failed-test-scrolls-away-card-stays.svg "Na saída do agente, uma falha rola para fora da vista. Um cartão em um segundo painel permanece.")

Há duas abordagens. Rodar você mesmo os testes a cada mudança, ou observar as execuções que o agente faz.

## Rodar os testes a cada mudança

Muitos executores de testes têm um modo watch:

```sh
vitest          # observa em um terminal de desenvolvimento
jest --watch    # roda de novo os testes dos arquivos alterados
```

Veja a documentação de linha de comando do [Vitest](https://vitest.dev/guide/cli.html) e do [Jest](https://jestjs.io/docs/cli).

Para Python, o [pytest-watcher](https://github.com/olzhasar/pytest-watcher) roda o pytest de novo quando o código muda:

```sh
ptw .
```

Para qualquer linguagem, o [watchexec](https://github.com/watchexec/watchexec) observa arquivos e executa um comando:

```sh
watchexec -e py -- pytest -q
```

O [entr](https://eradman.com/entrproject/) faz algo parecido com uma lista de arquivos no stdin:

```sh
ls *.py | entr pytest -q
```

Funciona sem mudar nada no agente. O custo: os testes podem rodar no meio de uma edição, e rodam duas vezes se o agente também os executar.

## Mostrar as execuções do seu agente

O `zoshyt test` envolve um comando. O comando roda como sempre, com a mesma saída e o mesmo código de saída, e o resultado vira um cartão no painel do `zoshyt watch`.

```sh
zoshyt watch                # em um segundo painel
zoshyt test pytest -q       # o que o agente executa
```

O cartão diz `✓ passed` quando o código de saída é 0 e `✗ failed` quando não é. Então serve para testes, linters e builds. Depois de `Ctrl+C` ele diz `interrupted`. A próxima execução do mesmo comando na mesma pasta substitui o cartão, no fim do feed.

Para pytest, cargo test, go test, vitest e jest, o cartão de uma execução que falhou mostra os nomes de até 10 testes que falharam e até 60 linhas sobre a primeira falha. Ele também conta os testes, a menos que a saída deixe dúvida. O `go test` só diz quantos passaram com `-v`. Para outros comandos, o cartão mostra até 60 linhas.

![Um cartão de teste que diz failed, 2 of 4 tests, com os nomes dos dois testes e o assert que falhou. Abaixo, o cartão após a execução seguinte: passed, 4 tests.](/images/test-results-beside-your-agent/pytest-result-card-failed-then-passed.webp "O cartão de `pytest -q` com dois testes que falharam e o cartão que o substituiu depois da correção.")

Aperte `z` para abrir a saída inteira. Se uma saída passar de 1 MB, só o começo e o fim são guardados, e o cartão não tem contagens.

## Faça o agente usar

Adicione uma regra ao `AGENTS.md` ou `CLAUDE.md`:

```markdown
Put `zoshyt test` in front of every command that runs tests, a linter or a build,
such as `zoshyt test pytest -q`.
```

Para uma linha com `&&` ou um pipe:

```sh
zoshyt test bash -c 'ruff check . && pytest -q'
```

O [texto completo para o seu agente](/docs/tell-your-agent/) também permite apontar para um cartão e dizer “essa falha”.

Um agente pode esquecer uma regra. Se nenhum cartão aparecer, lembre-o.

## O que vale saber

- As saídas são salvas como estão em `.zoshyt/`, com senhas ou chaves que o comando imprimir. Elas ficam no seu computador, e o git ignora a pasta. Se o git pudesse vê-las, porque o arquivo ignore dela foi alterado ou o feed já está rastreado, o `zoshyt test` não salva nenhum cartão e mostra um aviso.
- Uma saída ocupa até cerca de 1 MB, todas juntas até 50 MB.
- Algumas ferramentas tiram as cores quando você roda `zoshyt test` à mão, porque a saída passa pelo Zoshyt.
- O Zoshyt roda no macOS e no Linux, não no Windows.

## Qual escolher

| Você quer | Use |
|---|---|
| testes a cada salvamento | o modo watch do seu executor |
| qualquer comando quando arquivos mudam | watchexec ou entr |
| o resultado do que o agente executou | `zoshyt test` |
| um relatório que outra ferramenta leia | o relatório do seu executor, como o [JUnit XML do pytest](https://docs.pytest.org/en/stable/how-to/output.html#creating-junitxml-format-files) |

Um cartão guarda só a última execução de um comando. Para comparar várias execuções, salve relatórios. Dá para combinar esses caminhos: um monitor de arquivos para as suas edições, cartões para o agente.

## Perguntas

### O zoshyt test muda como meus testes rodam?

A saída e o código de saída continuam iguais. Ele registra o resultado. Aceita um comando, não uma linha para o shell.

### Preciso do painel aberto?

Não. O `zoshyt test` funciona com o painel fechado, e o cartão está lá quando você o abrir. Se faltar um cartão, procure um aviso na saída do comando.

### Isso envia meu código para algum lugar?

Cartões de teste não usam IA e não são enviados a lugar nenhum. O painel pergunta ao GitHub qual é o número da versão mais recente, o que você pode desligar com `ZOSHYT_NO_UPDATE_CHECK=1`.
