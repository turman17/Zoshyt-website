---
title: "Análise de dados com Claude Code: exemplo prático"
description: "Analise dados com o Claude Code em um notebook ao vivo: um pequeno exemplo com tabela, correlação e gráfico."
h1: "Análise de dados com Claude Code"
updated: 2027-01-02
---

Para analisar dados com o Claude Code, dê ao agente um notebook compartilhado. Ele adiciona células, executa e mantém as variáveis, enquanto você confere tabelas e gráficos à medida que aparecem. Este exemplo usa dados de vendas inventados e o Zoshyt, mas os mesmos hábitos servem com qualquer ferramenta de notebook.

## Por que um notebook

Um script roda do começo toda vez, e o gráfico é um arquivo que você precisa abrir. Um notebook mantém na memória os dados carregados e coloca cada resultado embaixo do código que o gerou. Dá para conferir um passo antes que o próximo se apoie nele.

## Preparação

Você precisa de macOS ou Linux, um terminal com o protocolo Kitty graphics e o [Zoshyt](/docs/install/).

Comece em uma pasta nova e vazia:

```sh
uv init shop
cd shop
uv add --dev ipykernel pandas matplotlib
zoshyt open shop.ipynb
```

Execute o último comando em um painel ao lado do Claude Code, na mesma pasta. Depois adicione o [texto do notebook](/docs/tell-your-agent/) às instruções do projeto, com `shop.ipynb` como nome do arquivo.

## O exemplo

Os dados são inventados: uma semana de temperaturas e vendas de bebidas geladas em um café imaginário. Você poderia pedir: “Crie esses dados e me diga se as bebidas geladas acompanham a temperatura”.

### Célula 1: os dados

```sh
zoshyt add shop.ipynb --run --about "Makes a small table of made-up daily sales." <<'EOF'
import pandas as pd

sales = pd.DataFrame({
    "day": ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    "temperature": [12, 15, 19, 23, 18, 26, 21],
    "iced": [34, 61, 95, 128, 90, 160, 111],
})
sales
EOF
```

O comando imprime o número da célula e a tabela. No painel, você vê a mesma tabela.

### Célula 2: um número

```sh
zoshyt add shop.ipynb --run --about "Measures how closely iced drink sales follow the temperature." <<'EOF'
sales["temperature"].corr(sales["iced"]).round(3)
EOF
```

A correlação é 0.998, porque os dados foram inventados para parecer arrumados. Vendas reais têm mais ruído.

![Duas células de notebook no painel do Zoshyt: uma tabela com sete dias, temperaturas e vendas de bebidas geladas, e o número 0.998.](/images/data-analysis-with-claude-code/pandas-table-and-correlation-in-the-terminal.webp "As células 1 e 2 no painel. Depois de `c`, os textos de `--about` ficam no lugar do código.")

### Célula 3: um gráfico

```sh
zoshyt add shop.ipynb --run --about "Fits a straight line and plots it with the sales." <<'EOF'
import numpy as np
import matplotlib.pyplot as plt

slope, start = np.polyfit(sales["temperature"], sales["iced"], 1)
fig, ax = plt.subplots()
ax.scatter(sales["temperature"], sales["iced"])
ax.plot(sales["temperature"], start + slope * sales["temperature"])
ax.set_xlabel("temperature, °C")
ax.set_ylabel("iced drinks")
plt.show()
print(f"{slope:.1f} more iced drinks per degree")
EOF
```

Isto imprimiu `8.8 more iced drinks per degree`, e o gráfico aparece no painel. Aperte `z` para vê-lo grande. O agente também pode abrir a imagem:

![Uma célula de notebook com um gráfico de dispersão das bebidas geladas em função da temperatura. Uma linha reta passa perto dos sete pontos, de 34 bebidas a 12 °C até 160 a 26 °C.](/images/data-analysis-with-claude-code/matplotlib-plot-in-the-terminal.webp "A célula 3 no painel: os sete dias, a linha ajustada e o resultado impresso.")

```sh
zoshyt show shop.ipynb 3
```

Ele imprime o código, a saída e o caminho de um arquivo PNG. Assim o Claude pode olhar o gráfico em vez de adivinhar o que ele mostra.

## Confira o trabalho

- Leia o código por trás de um número surpreendente. Aperte `c` para explicações em palavras simples, mas confira o código, pois elas podem estar erradas.
- Selecione uma célula e diga “por que essa linha?”. O agente executa `zoshyt show shop.ipynb --selected` para lê-la. Se você abriu um gráfico com `z`, a saída marca esse gráfico.
- Compare duas versões de um gráfico: abra a primeira com `z`, fixe-a com `p`, execute a célula alterada e alterne entre elas com `space`.
- Corrija uma célula com `zoshyt edit` e execute de novo com `zoshyt run shop.ipynb 3`.
- Antes de confiar em um resultado, execute `zoshyt run shop.ipynb --all`. Isso inicia um kernel novo, então variáveis que sobraram não podem ajudar. Se uma célula falhar, os resultados depois dela são marcados com `Earlier output`.

Sete dias de um único café provam pouco. Uma correlação também não mostra que o calor causa as vendas. Pergunte ao agente o que mais poderia explicar isso.

## Privacidade

O notebook roda no seu computador. O Claude Code é um serviço de IA, então o que o agente lê, incluindo a saída das células, vai para o provedor que você usa. As explicações, que são ligadas com `c`, enviam o código das células, nunca as saídas, e só depois que você aperta `y` para permitir. Inicie com `--no-ai` para desligá-las. Não dê a um agente dados que você não pode compartilhar.

## Outras formas

O Claude Code também pode escrever scripts e salvar gráficos como arquivos; nesse caso, veja [imagens no Claude Code](/guides/images-in-claude-code/). Se você escreve as células principalmente à mão, o [euporie ou o netbook](/guides/jupyter-in-the-terminal/) podem servir melhor. O JupyterLab no navegador é a ferramenta certa para widgets interativos.

## Perguntas

### O Claude consegue ler o meu arquivo CSV?

Ele pode ler arquivos do seu projeto com as ferramentas dele, e o código de uma célula pode carregá-los com pandas. Nos dois casos o conteúdo pode ser enviado ao provedor do modelo.

### O notebook funciona depois no Jupyter?

Sim, é um `.ipynb` padrão. Não o deixe aberto no JupyterLab e no Zoshyt ao mesmo tempo, pois qualquer um pode sobrescrever o outro.

### O Zoshyt precisa de assinatura do Claude?

Não. Só as explicações precisam do comando `claude`. O notebook e o painel de observação funcionam sem ele.
