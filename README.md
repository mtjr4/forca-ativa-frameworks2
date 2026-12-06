# Força Ativa — Trabalho Final de Frameworks 2

Esta é uma atualização do projeto original. O cabeçalho, a apresentação, os serviços existentes, os benefícios, o contato, o rodapé, as imagens e o estilo preto e laranja foram mantidos.

## Como executar

1. Abra esta pasta `trabalho` no VS Code.
2. No terminal, execute `npm install`.
3. Execute `npm run dev`.
4. Abra no navegador o endereço local informado pelo Vite.

No PowerShell do Windows, se `npm` for bloqueado pela política de execução, use `npm.cmd install` e depois `npm.cmd run dev`.

## O que foi atualizado

A seção **Nossos Serviços** passou a carregar os três serviços de `public/treinos.json` com `fetch()` dentro de `useEffect()`. O texto da busca e os dados são armazenados com `useState()`. A lista é pesquisada com `filter()` e apresentada com `map()`.

Ao clicar em um serviço, a aplicação mostra seus detalhes e um botão permite voltar à lista. Essa interação segue o mesmo tipo de funcionamento do projeto de referência: selecionar um item e trocar a listagem pela visualização completa, sem abrir outra aba do navegador.

## Onde estão os recursos pedidos

- `public/treinos.json`: arquivo JSON separado que contém os dados dos serviços.
- `src/components/Treinos.jsx`: `fetch()`, `useEffect()`, `useState()`, `filter()` e `map()`, além do controle do serviço selecionado.
- `src/components/BuscaTreinos.jsx`: campo de pesquisa.
- `src/components/CardTreino.jsx`: card clicável de cada serviço.
- `src/components/TreinoCompleto.jsx`: visualização dos detalhes do serviço selecionado.
- `src/components/`: componentes originais do projeto foram mantidos e os novos foram adicionados apenas para a funcionalidade da seção de serviços.
