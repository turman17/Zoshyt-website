---
title: "Jupyter no terminal: ferramentas para arquivos .ipynb"
description: "Execute notebooks Jupyter em um terminal com euporie, netbook ou Zoshyt, ou apenas leia. Como escolher."
h1: "Notebooks Jupyter no terminal"
updated: 2027-01-02
---

Dá para usar o Jupyter no terminal, sem navegador. Use o euporie ou o netbook para editar notebooks à mão. Use o Zoshyt quando um agente de código escreve e executa células enquanto você observa. Use o nbconvert para transformar um notebook em script ou Markdown. Gráficos precisam de um terminal que desenhe imagens.

## A comparação rápida

| Ferramenta | Melhor para | Editar no app |
|---|---|---|
| [euporie](https://github.com/joouha/euporie) | um ambiente completo no terminal para Jupyter | sim |
| [netbook](https://github.com/lyovushka/netbook) | a sensação do notebook clássico | sim |
| [Zoshyt](https://github.com/turman17/zoshyt) | compartilhar um kernel com um agente de código | não |
| [nbtui](https://github.com/chentoast/nbtui) | ler notebooks salvos; arquivado, última mudança em 2021 | não |
| [nbconvert](https://github.com/jupyter/nbconvert) | converter um notebook | não |

## euporie

O euporie se descreve como um ambiente de computação interativa para Jupyter baseado em terminal. Tem um app de notebook, um console, uma ferramenta de pré-visualização e um hub. O [README](https://github.com/joouha/euporie) dele o sugere para servidores SSH e contêineres.

Escolha-o se você escreve e edita as células e quer mais que uma visão de notebook, como um console.

## netbook

O netbook quer funcionar como o Jupyter Notebook clássico. O [README](https://github.com/lyovushka/netbook) dele lista suporte a imagens no kitty, iTerm2, WezTerm, Ghostty e outros. Também mostra um jeito de testar sem instalar:

```sh
uvx --from netbook jupyter-netbook my_notebook.ipynb
```

Escolha-o se você conhece as teclas do notebook clássico e quer o mesmo no terminal.

## Zoshyt

O Zoshyt foi feito para outra tarefa. Você o deixa aberto em um painel, e o agente altera o notebook com comandos de shell:

```sh
zoshyt open notes.ipynb
```

```sh
zoshyt add notes.ipynb --run <<'EOF'
print("hello")
EOF
```

![Uma célula de notebook no painel do Zoshyt: código Python que cria uma tabela com pandas e, abaixo, a tabela com sete linhas.](/images/jupyter-in-the-terminal/jupyter-notebook-in-the-terminal.webp "Uma célula e sua saída no painel, do exemplo de análise de dados.")

Você e o agente compartilham um kernel Python. Dá para executar uma célula com `r`, `e` a abre no seu próprio editor e `b` adiciona uma célula de código abaixo dela. Não dá para digitar no próprio painel, nem apagar ou mover células ali. Ele só roda kernels Python, no macOS e no Linux. Desenha gráficos em terminais com o protocolo Kitty graphics. Não tem widgets nem saída HTML ou LaTeX.

![O agente e o painel do Zoshyt apontam para o mesmo kernel, e o kernel aponta para o arquivo notes.ipynb.](/images/jupyter-in-the-terminal/agent-and-notebook-share-one-python-kernel.svg "Você e o agente usam o mesmo kernel, então veem as mesmas variáveis. As saídas são salvas no arquivo do notebook.")

Escolha-o se você quer ver o que um agente faz em um notebook. Todas as teclas estão em [o notebook ao vivo](/docs/notebook/).

## Só ler um notebook

Para uma olhada rápida, talvez você não precise de app nenhum. O [nbconvert](https://github.com/jupyter/nbconvert) transforma um notebook em Markdown ou em script:

```sh
jupyter nbconvert --to markdown my_notebook.ipynb
jupyter nbconvert --to script my_notebook.ipynb
```

O nbtui é um visualizador que desenha gráficos no kitty. O repositório está arquivado e a última mudança foi em 2021, então não espere correções.

## Jupyter por SSH

Se o seu código está em um servidor, uma ferramenta de terminal poupa o redirecionamento de porta que um navegador exige. Instale a ferramenta no servidor, junto do seu ambiente Python. As imagens viajam como gráficos de terminal, então é o seu terminal local que precisa aceitá-los.

![Um servidor guarda o notebook e o kernel. Os dados vão por SSH até um terminal, que mostra um gráfico.](/images/jupyter-in-the-terminal/jupyter-over-ssh-terminal-draws-the-plot.svg "O notebook e o kernel ficam no servidor. O seu próprio terminal desenha o gráfico.")

Dentro do tmux, o suporte a imagens depende da ferramenta e da sua configuração do tmux. O README do netbook lista o tmux como funcionando com configuração.

## Git e arquivos de notebook

Um fluxo de trabalho no terminal costuma andar com o git. Um arquivo `.ipynb` é JSON e pode guardar saídas como gráficos, então os diffs ficam longos. Olhe o que você vai commitar. Se quiser uma versão legível para revisão, converta o notebook em script com o nbconvert e compare isso. Verifique se as saídas não têm chaves ou dados privados antes do push, porque elas ficam salvas no arquivo.

## Antes de escolher

- Você escreve as células principalmente à mão? Escolha o euporie ou o netbook.
- Um agente escreve a maior parte? Escolha o Zoshyt.
- Precisa de R ou Julia? O Zoshyt só roda Python, então use outra ferramenta.
- Precisa de widgets interativos? Fique no JupyterLab no navegador.

Um aviso sobre arquivos compartilhados: o JupyterLab não conhece o bloqueio de arquivo do Zoshyt. Com o mesmo notebook aberto nos dois, qualquer um pode sobrescrever as mudanças do outro.

## Perguntas

### Posso usar um arquivo .ipynb existente?

Sim. Essas ferramentas leem arquivos de notebook padrão. O Zoshyt mantém o arquivo como um `.ipynb` normal, então você pode abri-lo depois no Jupyter.

### Gráficos funcionam em qualquer terminal?

Não. Você precisa de um terminal que desenhe imagens. Para o Zoshyt, isso significa o protocolo Kitty graphics. Sem ele, um gráfico vira uma única linha, e `z` ou um clique o abre na Pré-Visualização, ou no Linux no seu visualizador de imagens. Veja [quais terminais mostram imagens](/articles/terminals-that-show-images/).

### Ainda preciso do Jupyter instalado?

Para o Zoshyt você precisa de `ipykernel` no projeto, não do app web JupyterLab:

```sh
uv add --dev ipykernel
```
