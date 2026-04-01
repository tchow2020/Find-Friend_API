# findFriend_api

API backend para cadastro de ONGs e pets usando Fastify, Prisma e PostgreSQL.

## Stack

- Node.js
- TypeScript
- Fastify
- Prisma
- PostgreSQL
- Zod
- JWT para autenticação
- Vitest para testes

## Setup:

1. Instale dependências:

```bash
pnpm install
```

2. Crie um arquivo `.env` com as variáveis necessárias:

```env
NODE_ENV=dev
PORT=6666
JWT_SECRET=seu_seguro_jwt_secret
```

3. Se for usar banco PostgreSQL, configure também o `DATABASE_URL` e ajuste `prisma/schema.prisma` se necessário:

```env
DATABASE_URL=postgresql://user:password@localhost:5432/dbname
```

> Observação: o `prisma/schema.prisma` deve conter a configuração de `datasource db` com `url = env("DATABASE_URL")` para que o Prisma consiga conectar.

4. Gere o cliente Prisma:

```bash
pnpm exec prisma generate
```

5. Inicie a aplicação em modo de desenvolvimento:

```bash
pnpm exec tsx watch src/server.ts
```

## Testes:

- Executar todos os testes:

```bash
pnpm exec vitest run
```

- Executar um arquivo específico:

```bash
pnpm exec vitest run src/services/searchPetByIdervice.spec.ts
```

## Estrutura:

- `src/app.ts` - configura o servidor, plugins e o handler de erro
- `src/server.ts` - inicia o servidor
- `src/env/index.ts` - valida variáveis de ambiente
- `src/lib/prisma.ts` - instancia o Prisma Client
- `src/http/controllers` - controladores HTTP para `org` e `pet`
- `src/http/middlewares` - middleware de validação do JWT
- `src/repositories` - interfaces e implementações de repositório
- `src/services` - regras de negócio
- `prisma/schema.prisma` - modelo do banco

## Rotas:

### ONG

- `POST /orgs`
  - cria uma ONG
  - body: `name`, `email`, `password`, `cep`, `address`, `whatsapp`, `city`

- `POST /orgs/authenticate`
  - autentica ONG e retorna JWT
  - body: `email`, `password`

### Pet

Todas as rotas de `pet` são protegidas por JWT via `verifyJwt`.

- `POST /pet/:org/create`
  - cria um pet para uma ONG
  - params: `org`
  - body: `name`, `about`, `age`, `size`, `energyLevel`, `independenceLevel`, `ambitent`, `images`

- `GET /pet/:city/search`
  - busca pets pela cidade da ONG
  - params: `city`

- `POST /pet/filter`
  - filtra pets por características
  - body: campos opcionais como `name`, `about`, `age`, `size`, `energyLevel`, `independenceLevel`, `ambitent`

- `GET /pet/:id`
  - busca detalhes de um pet específico
  - params: `id`

## Notas importantes

- A autenticação usa JWT e todas as rotas de `pet` exigem token válido.
- O projeto contém repositórios em memória para testes e implementação Prisma para uso real.
- Se quiser, ajuste `prisma/schema.prisma` para incluir a URL de conexão com PostgreSQL e aplique migrações.

## Melhorias futuras

- adicionar testes de integração para rotas HTTP
- tratar melhor os erros de validação e retornar mensagens mais precisas
- adicionar paginação na listagem de pets
- documentar o contrato completo de request/response com OpenAPI
