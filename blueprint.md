# Blueprint

## Visão Geral

Este é um projeto de um Painel de Monitoramento de Consumo de Energia em Nuvem, desenvolvido no Firebase Studio. O objetivo é criar uma aplicação web performática, acessível e visualmente atraente, utilizando padrões web modernos para visualizar dados de consumo de energia em tempo real.

## Design e Funcionalidades

*   **Estrutura do Projeto**: `index.html`, `style.css`, `main.js`.
*   **Estilo**: Design moderno e "bold", com texturas sutis, sombras profundas e uma paleta de cores vibrante.
*   **Componentes da Interface**:
    *   **Cabeçalho**: Título do painel.
    *   **Grid de Cartões**: Exibição de métricas chave com dados simulados em tempo real.
    *   **Gráfico Principal**: Visualização do consumo de energia ao longo do tempo em um gráfico de linhas dinâmico.

## Plano de Mudanças Atuais

### Refinar Comportamento do Gráfico

*   **Objetivo**: Melhorar a estabilidade do layout do gráfico e tornar a mudança de escala mais evidente.
*   **Passos**:
    1.  **Conter o Gráfico (CSS)**: Modificar o `style.css` para que o container do gráfico tenha uma altura definida e `position: relative`, prevenindo que ele expanda o layout da página.
    2.  **Simular Picos de Consumo (JS)**: Atualizar o `main.js` para que a geração de dados aleatórios inclua, esporadicamente, valores muito mais altos (picos de consumo). Isso forçará o gráfico a reajustar sua escala do eixo Y dinamicamente, tornando o comportamento mais visível.
