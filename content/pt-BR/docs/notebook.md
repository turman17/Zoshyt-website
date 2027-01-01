---
title: "zoshyt open: notebook Jupyter ao vivo no terminal"
description: "Abra um .ipynb no terminal. Você e seu agente de código compartilham um kernel Python, com gráficos, teclas e comandos."
h1: "O notebook ao vivo"
updated: 2027-01-02
---

`zoshyt open notes.ipynb` mostra um notebook Jupyter ao vivo no seu terminal. Seu agente de código adiciona e executa células com comandos de shell, e você as vê aparecer. Vocês compartilham um kernel Python, então as variáveis permanecem entre as células. O arquivo continua sendo um `.ipynb` padrão.

```sh
zoshyt open notes.ipynb    # o arquivo ainda não precisa existir
```

## Antes de começar

Adicione `ipykernel` ao ambiente do seu projeto:

```sh
uv add --dev ipykernel
```

As células rodam no `.venv` mais próximo, na pasta do notebook ou acima. Sem nenhum, o Zoshyt usa o kernel Jupyter indicado no notebook. Só kernels Python funcionam. Gráficos precisam de um terminal com o protocolo Kitty graphics. Em outros terminais, como o Terminal do macOS, um gráfico vira uma única linha, e `z` ou um clique o abre no Pré-Visualização, ou no Linux no seu visualizador de imagens. Veja a [instalação](/docs/install/).

## Adicionar e executar células

As células são numeradas a partir de 1. O código é lido do stdin.

```sh
zoshyt add notes.ipynb --run --about "Prints a greeting." <<'EOF'
print("hello")
EOF
```

| Comando | Ação |
|---|---|
| `zoshyt add FILE [--run] [--about TEXT]` | acrescenta uma célula de código e imprime o número |
| `zoshyt add FILE --markdown` | acrescenta uma célula de texto |
| `zoshyt edit FILE N [--about TEXT] [--if-id=ID]` | substitui o código de uma célula e apaga a saída |
| `zoshyt run FILE N [--if-id=ID]` | executa uma célula, salva a saída e imprime o texto |
| `zoshyt run FILE --all` | executa todas as células em um kernel novo, até a primeira falha |
| `zoshyt show FILE [N]` | imprime o código e a saída, e salva os gráficos como arquivos PNG |
| `zoshyt show FILE --selected` | o mesmo para a célula selecionada no seu painel; um gráfico que você ampliou nele é marcado com `[selected plot: PATH]` |
| `zoshyt show FILE … --with-id` | imprime também o id de cada célula |
| `zoshyt stop FILE` | encerra o kernel |

Uma célula com erro faz o comando sair com status 1; uma interrompida, com 130.

Os números mudam quando uma célula é adicionada ou removida acima, mas os ids permanecem. Com `--if-id=ID`, `edit` e `run` não fazem nada se a célula N não tiver esse id, e o erro informa a célula que o tem.

Se o `run --all` para em uma célula com erro, as células seguintes mantêm os resultados antigos. Uma linha acima de cada um deles avisa: `Earlier output · run stopped at cell 2`. Ela some quando a célula é executada de novo ou o código dela é editado.

## Teclas

| Tecla | Ação |
|---|---|
| `↓` / `↑` | próxima célula ou anterior; uma célula mais alta que o painel é percorrida primeiro |
| `j` / `k` | próxima célula ou anterior, sempre na hora |
| `PgUp` `PgDn` | rolar |
| `g` / `G` | topo ou fim |
| `r` | executar a célula selecionada |
| `e` | editar a célula selecionada no seu próprio editor |
| `b` | adicionar uma célula de código abaixo da selecionada, no seu próprio editor |
| `i` | cancelar a primeira execução enfileirada com `r`; se a fila estiver vazia, interromper a célula em execução |
| `enter` | mostrar a explicação da célula selecionada, ou o código de novo |
| `c` | mostrar explicações no lugar de todo o código, e voltar |
| `z` | abrir um gráfico, diagrama, tabela longa ou texto longo no painel inteiro |
| `p` | em um gráfico ampliado: fixá-lo, para compará-lo com outro |
| `space` | em um gráfico ampliado: alternar entre o gráfico fixado e o atual |
| `q` ou `Ctrl+C` | sair; o kernel continua |

A página mostra as primeiras 20 linhas de uma tabela. Um texto longo mostra as 10 primeiras e as 10 últimas linhas. Os tracebacks aparecem sempre inteiros.

Uma marca gira ao lado de uma célula que você executa com `r`. `*` fica ao lado das células que esperam, e `✓` ou `✗` mostra como a última terminou.

## Comparar dois gráficos

Abra um gráfico com `z` e aperte `p` para fixá-lo. Depois execute a célula de novo, ou feche o gráfico e abra outro. `space` alterna entre os dois, e a linha de status começa com `pinned` ou `current`. O gráfico continua fixado até você fixar outro ou sair do painel.

A linha de status também diz qual gráfico você abriu, como `plot 2 of 3`. Seu agente pode encontrar o mesmo com `zoshyt show FILE --selected`. Enquanto o gráfico fixado é exibido, nenhum gráfico fica marcado para o agente.

## Editar uma célula à mão

Aperte `e` para abrir a célula selecionada no seu próprio editor de terminal. O Zoshyt usa `$VISUAL`, depois `$EDITOR`, depois nano ou vi. Salve e feche, e a célula fica com o seu texto e sem a saída antiga. Aperte `r` para executá-la.

Seu agente pode continuar enquanto o editor está aberto. Se a mesma célula mudou nesse meio-tempo, a nova versão fica, o seu texto é guardado em um arquivo e a linha de status diz onde.

Um editor com janela própria precisa esperar até você fechar o arquivo, por exemplo `EDITOR="code --wait"`. Caso contrário, sua mudança não é salva no notebook.

Para colar código, aperte `e` e cole no editor. O painel em si ignora o que é colado.

## Adicionar uma célula à mão

Aperte `b`, escreva o código no editor, depois salve e feche. Uma nova célula de código aparece logo abaixo da selecionada. Nada é executado até você apertar `r`. Se fechar o arquivo vazio, nada é adicionado.

As células abaixo recebem novos números. Um agente que usa `--if-id` recebe então um erro, em vez de alterar ou executar a célula errada.

## Explicações em palavras simples

Aperte `c` para ler em poucas frases o que cada célula faz. Uma IA as escreve, e detalhes como contagens podem estar errados, então confira o código antes de confiar em uma.

Pedir explicações exige o comando `claude`, instalado e com login feito. Ele usa o Haiku, ou o provedor que você configurou para o `claude`. Na primeira vez que o painel precisa de uma explicação, ele pergunta se pode enviar código à Anthropic ou a esse provedor. Aperte `y` para permitir ou `n` para recusar. A resposta vale até você fechar o painel. Se você permitir, o código das células sem explicação é enviado, assim como o de uma célula nova ou alterada enquanto o código dela estiver oculto. O código vai como está, incluindo chaves escritas nele, até os primeiros 8.000 caracteres de cada célula. As saídas nunca são enviadas. `zoshyt open FILE --no-ai` desliga os pedidos e a pergunta.

## Limites

- O JupyterLab não conhece o bloqueio de arquivo do Zoshyt. Se o mesmo notebook estiver aberto nos dois, um pode sobrescrever as mudanças do outro.
- Não dá para digitar no próprio painel. Ele não adiciona células de texto, nem apaga ou move células.
- Não há widgets nem saída HTML ou LaTeX.
- Uma execução por vez. Uma célula iniciada durante outra execução espera.
- O kernel vive até `zoshyt stop`, ou até o próprio código encerrá-lo.

Para comparar com outras ferramentas, veja [Jupyter no terminal](/guides/jupyter-in-the-terminal/).
