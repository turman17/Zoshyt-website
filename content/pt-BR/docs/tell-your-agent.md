---
title: "Conte ao agente sobre o Zoshyt: texto para AGENTS.md"
description: "Instale o plugin do Claude Code ou copie um texto no AGENTS.md para o seu agente enviar notas e testes ao Zoshyt."
h1: "Conte ao seu agente"
updated: 2027-01-02
---

No Claude Code, instale o plugin do Zoshyt. Para qualquer outro agente, cole um texto curto no seu projeto, uma vez só.

## Claude Code: instale o plugin

O plugin ensina ao Claude os comandos do Zoshyt, então não há nada para colar. Execute isto uma vez só:

```sh
claude plugin marketplace add turman17/zoshyt
claude plugin install zoshyt@zoshyt
```

Depois digite `/zoshyt:watch` na primeira vez em um projeto. O Claude publica uma primeira nota e, a partir daí, conhece o painel sempre que uma sessão começa nesse projeto. Para um notebook, digite `/zoshyt:notebook`. O plugin é [texto e um pequeno script](https://github.com/turman17/zoshyt/tree/main/claude-plugin).

## Outros agentes: cole um texto

Cole um texto curto no `AGENTS.md` ou `CLAUDE.md` do seu projeto, uma vez só. Ele diz ao seu agente de código quais comandos do Zoshyt usar, para que notas, resultados de testes e células do notebook apareçam no seu painel. Imagens e arquivos Markdown que o git não ignora aparecem sem ele.

Qual arquivo usar:

- O **Codex** lê o [`AGENTS.md`](https://learn.chatgpt.com/docs/agent-configuration/agents-md).
- O **Claude Code** lê o `CLAUDE.md`, então esse é o lugar seguro. Versões recentes também leem o `AGENTS.md`, mas só se não houver `CLAUDE.md` nem `CLAUDE.local.md` nesta pasta ou acima dela. Para manter um só texto para vários agentes, escreva-o no `AGENTS.md` e coloque a linha `@AGENTS.md` no `CLAUDE.md` ([documentação do Claude Code](https://code.claude.com/docs/en/memory#agents-md)).
- **Outro agente**: use o arquivo que ele lê. O texto é Markdown comum.

Use a parte de que precisar: a primeira para o `zoshyt watch`, a segunda para um notebook.

## Para o painel de observação

Os blocos de texto abaixo ficam em inglês porque são lidos pelos agentes.

````markdown
## Watch pane
I watch this project in a zoshyt pane. New images, Markdown files and Mermaid files
(`.mmd`) appear there by themselves.
- Post a short note when you try something, and when you decide: what, why, and the result. Put a
  formula where it helps, between `$$` on lines of its own:
  ```sh
  zoshyt post <<'EOF'
  Trying ridge regression, because the features are correlated:

  $$\hat\beta = (X^T X + \lambda I)^{-1} X^T y$$
  EOF
  ```
- Where a picture explains better than words, such as a flow, a design or a plan, put a `mermaid`
  code block in the note.
- Show an image, a diagram or a Markdown file that git ignores: `zoshyt post build/plot.png`.
- Put `zoshyt test` in front of commands that run tests, a linter or a build, such as
  `zoshyt test pytest -q`. It passes on the output and the exit code, and I see the result. With
  `&&`, a pipe or a variable in front (`CI=1 …`): `zoshyt test bash -c '…'`.
- When I say "this image", "this card", "this note" or "this failure", run
  `zoshyt show --selected .` first: it prints the text of the note, the path of the file to open, or
  the result of the run with its failures and the path of the whole output.
````

## Para o notebook

````markdown
## Notebook
I watch `notes.ipynb` in a zoshyt pane. Use these commands and do not edit the file directly.
- Add and run a cell (prints its number, then its output):
  ```sh
  zoshyt add notes.ipynb --run --about "Prints a greeting." <<'EOF'
  print("hello")
  EOF
  ```
- Add text: `zoshyt add notes.ipynb --markdown`, with the text on stdin. Where a picture explains
  better, such as a flow or a design, put a `mermaid` code block in it.
- Fix cell 3: numbers shift when I add a cell, so get its id with
  `zoshyt show notes.ipynb 3 --with-id` and check that it is the cell you mean. Then
  `zoshyt edit notes.ipynb 3 --if-id=ID` with the new source on stdin, and
  `zoshyt run notes.ipynb 3 --if-id=ID`. An error that the cell does not have the id means that
  nothing was changed or run: it names the number to use now. Editing keeps the id. Leave
  `--if-id` out only for a cell with `no saved id`.
- Whenever you add or edit a code cell, pass `--about` with 1-3 plain sentences, without code, that
  say what it does.
- See cell 3 with its plots: `zoshyt show notes.ipynb 3` prints the paths of PNG files; open them.
- When I say "this cell", "this chart" or "this table", I mean the cell selected in my pane. Run
  `zoshyt show notes.ipynb --selected` first: it prints that cell with its number and plots. If I
  opened one plot over the pane, its line starts with `[selected plot:`, and I mean that one.
- Variables persist between cells. `zoshyt run notes.ipynb --all` starts afresh.
````

## Confira se funciona

Reinicie o agente para que ele leia as novas instruções. Depois peça que ele publique uma nota dizendo o que vai fazer em seguida. A nota deve aparecer no seu painel. Se não aparecer, confira:

- O painel executa `zoshyt watch` na mesma pasta do projeto.
- O agente tem permissão para executar comandos de shell.
- O texto está no arquivo de instruções que o seu agente lê. Com vários painéis abertos, `--selected` usa aquele em que você moveu a seleção por último.

## Por que o texto pede essas coisas

`--about` salva uma explicação simples junto de cada célula. Assim você pode apertar `c` e ler o que o código faz sem um pedido separado à IA. `zoshyt test` mantém a saída e o código de saída do comando, então o agente lê o mesmo resultado de antes. `--selected` permite apontar para algo na tela em vez de descrevê-lo. `--if-id` impede que o agente altere a célula errada depois que você adiciona uma com `b`.

Você colou o texto do notebook antes da versão 0.2.0? Substitua-o pelo texto acima, porque o antigo não usa ids. Os comandos antigos continuam funcionando.

Mude a redação para se ajustar ao seu projeto. Por exemplo, cite o seu próprio comando de teste, ou tire a regra das fórmulas se nunca precisar dela. As instruções são uma orientação para o agente, não uma trava, então às vezes ele pode esquecer uma regra. Lembre-o se faltar uma nota ou um cartão de teste.

Veja também: [observar um projeto](/docs/watch/) e [o notebook ao vivo](/docs/notebook/).
