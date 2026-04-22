# NLW

Projeto frontend desenvolvido durante um evento da [Rocketseat](https://www.rocketseat.com.br/), com foco em React, roteamento e consumo de API.

## Stack principal

- `React 19` + `TypeScript`
- `Vite` para build e ambiente de desenvolvimento
- `React Router DOM` para rotas
- `TanStack Query (React Query)` para busca e cache de dados
- `Tailwind CSS v4` + `shadcn/ui` + `Radix` para UI
- `Biome` + `Ultracite` para padronizacao de codigo

## Padroes e organizacao

- Estrutura por responsabilidade:
  - `src/pages`: paginas da aplicacao
  - `src/components`: componentes reutilizaveis
  - `src/lib`: utilitarios
- Composicao de providers no `App`:
  - `QueryClientProvider` para estado de servidor
  - `BrowserRouter` para navegacao
- Alias de importacao com `@` apontando para `src`

## Requisitos

- `Node.js` (versao LTS recomendada)
- `npm`
- API backend rodando em `http://localhost:3333` (endpoint usado: `GET /rooms`)

## Setup e execucao

```bash
npm install
npm run dev
```

Aplicacao local: `http://localhost:5173`

## Scripts disponiveis

- `npm run dev`: inicia ambiente local
- `npm run build`: gera build de producao
- `npm run preview`: visualiza build localmente
- `npm run check`: verifica padroes com Ultracite/Biome
- `npm run fix`: aplica correcoes automaticas de lint/format
