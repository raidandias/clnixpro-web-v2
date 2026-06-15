# Xpulse - Multipurpose Next.js Admin and Webapp UI Kit

[![cssninja-discord](https://img.shields.io/discord/785473098069311510?label=join%20us%20on%20discord&color=6944EC)](https://go.cssninja.io/discord)

## ▶️ Getting started

First of all, Thank you so much for purchasing this template and for being our loyal customer. You are awesome! You are entitled to get free lifetime updates to this product and support from the cssninjaStudio team directly. **Xpulse** is a product built by [cssninjaStudio](https://cssninja.io/) and [Digisquad](https://digisquad.io/).

### Prerequisites

1. A recent web browser (Chrome, Edge, Firefox, ...)
2. [Node.js LTS](https://nodejs.org/en/) _(> 18 with pnpm > 8)_ installed
3. Knowledge with [Typescript](https://github.com/microsoft/typescript) _(should not be installed globally)_
4. Knowledge with [Tailwind CSS](https://tailwindcss.com/)
5. (recommended) [VSCode](https://code.visualstudio.com/)

#### Install Node.js

1. Check if you already have Node.js installed. Run this command in your terminal:

```bash
node -v
```

If node is not installed on your machine, you can go to the official nodejs.org website, and choose the version depending on your operating system:

- <a href="https://nodejs.org/en/download/" target="_blank">Install Node.js and npm on Windows, Linux or Mac OSX</a>
- <a href="https://github.com/nvm-sh/nvm" target="_blank">Or, install Node Version Manager to quickly install and use different versions of Node.js</a>

2. Enable pnpm with corepack

```bash
corepack enable
corepack prepare pnpm@latest --activate
```

> _corepack is installed with node from **v16.13.x**, if your version is below, install it with: `npm install -g corepack`_

To setup the template and start installing project dependencies, run:

```bash
pnpm install
```

> **Note:** This will install depenencies form all packages that matches with `pnpm-workspace.yaml`. If you need to clear all `node_modules`, you can use `pnpm clear:all` command.

## 🔃 Run a development server

To start the development server, run:

```bash
pnpm dev
```

This will run the `dev` script from the `package.json` file.

> Access the Xpulse frontend in your browser at [http://localhost:3000/](http://localhost:3000/)

## 💡 What to do next ?

Our online documentation is a great place to learn how to use Xpulse.
We try to keep it mostly up to date, so you can always find the latest information.

- [Access Online Documentation](https://docs.cssninja.io/xpulse)

> We also have a great [discord community](https://go.cssninja.io/discord) where you can ask questions and show your work.

## 💡 Skeleton

https://pagedone.io/docs/skeleton

## 💡 Account Local

User: 01
raidandias.ti+738@gmail.com
1234567

## SDK — Geração de tipos TypeScript

O SDK é gerado automaticamente a partir do Swagger do back-end.
**Pré-requisito:** back-end rodando em `http://localhost:3000`.

### Gerar tudo de uma vez (recomendado)

```bash
./scripts/generate-sdk.sh
```

### Gerar módulo individual

```bash
# Via script shell
./scripts/generate-sdk.sh auth
./scripts/generate-sdk.sh items
./scripts/generate-sdk.sh professionals

# Via pnpm
pnpm generate-sdk:auth
pnpm generate-sdk:items
pnpm generate-sdk:professionals
pnpm generate-sdk:all          # todos os módulos
```

### Módulos disponíveis e suas pastas de saída

| Script                         | Swagger endpoint                    | Pasta SDK                  |
|-------------------------------|-------------------------------------|----------------------------|
| `generate-sdk:auth`           | `/docs/api/auth-json`               | `src/sdk/auth`             |
| `generate-sdk:users`          | `/docs/api/users-json`              | `src/sdk/users`            |
| `generate-sdk:accounts`       | `/docs/api/accounts-json`           | `src/sdk/accounts`         |
| `generate-sdk:items`          | `/docs/api/items-json`              | `src/sdk/health-items`     |
| `generate-sdk:health-insurances` | `/docs/api/health-insurances-json` | `src/sdk/health-insurances` |
| `generate-sdk:health-patient` | `/docs/api/health-patient-json`     | `src/sdk/health-patient`   |
| `generate-sdk:professionals`  | `/docs/api/professionals-json`      | `src/sdk/professionals`    |
| `generate-sdk:files`          | `/docs/api/files-json`              | `src/sdk/files`            |
| `generate-sdk:schedule`       | `/docs/api/schedule-json`           | `src/sdk/schedule`         |
| `generate-sdk:medical-care`   | `/docs/api/medical-care-json`       | `src/sdk/medical-care`     |
| `generate-sdk:orders`         | `/docs/api/orders-json`             | `src/sdk/orders`           |
| `generate-sdk:financial`      | `/docs/api/financial-json`          | `src/sdk/financial`        |

> Os módulos `schedule`, `medical-care`, `orders` e `financial` serão gerados quando o back-end implementar esses endpoints (Sprints 1–5).

### Após gerar um novo módulo

1. Importe as classes em `src/sdk/api.ts`
2. Instancie passando `undefined, apiUrl, apiInterceptorInstance`
3. Exporte a instância para uso nos hooks e serviços
