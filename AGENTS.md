# AGENTS.md

## Sobre o projeto

Clone do [TabNews](https://tabnews.com.br) desenvolvido para o [curso.dev](https://curso.dev), implementado com o auxílio de agentes de IA.

## Stack

- Next.js com App Router
- React
- JavaScript (sem TypeScript)
- PostgreSQL 19.0, rodando no Docker (`infra/compose.yaml`), com as credenciais locais em `.env.development`

## Comandos

- `npm run dev`: sobe o banco e o servidor de desenvolvimento
- `npm run build`: build de produção
- `npm run start`: roda o build de produção
- `npm run lint`: verifica o código com o ESLint
- `npm run format`: formata os arquivos com o Prettier
- `npm run format:check`: verifica se os arquivos estão formatados com o Prettier
- `npm run services:up`: sobe o banco de dados no Docker e espera ele ficar pronto
- `npm run services:down`: derruba o banco de dados
- `npm test`: sobe o banco, faz o build de produção e roda os testes com o Vitest

## Convenções

- Idioma do conteúdo e das mensagens de commit: português (pt-BR).

## Fluxo de trabalho (GitHub Flow)

- Nunca faça commit direto na `main`: todo trabalho acontece em uma branch e entra na `main` por pull request.
- Antes de criar a branch, atualize a `main` local (`git switch main && git pull`) e crie a branch a partir dela.
- Depois do merge do PR, apague a branch remota e a local, e volte para a `main` atualizada.

## Testes

- Toda rota (página ou API) precisa de um teste E2E em `tests/`, espelhando o caminho da rota (ex.: `/api/v1/status` → `tests/api/v1/status.test.js`).
- Os testes E2E acessam o servidor e o banco de verdade: fazem requisições HTTP ao build de produção (`next start`) e o servidor consulta o PostgreSQL do Docker. Nada de mocks do servidor ou do banco.
