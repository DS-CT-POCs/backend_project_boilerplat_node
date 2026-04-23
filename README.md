# Backend Boilerplate

Template backend repository using Node.js, Express, TypeScript, Prisma (PostgreSQL), and MVC architecture.

## Stack

- Node.js
- Express
- TypeScript
- Prisma ORM
- PostgreSQL
- pnpm
- Zod validation

## Project Structure

```text
src/
  app.ts
  server.ts
  config/
    env.ts
    db.ts
  routes/
    index.ts
    reference.routes.ts
  controllers/
    reference.controller.ts
  services/
    reference.service.ts
  models/
    reference.model.ts
  validations/
    reference.validation.ts
  middlewares/
    validate.ts
    not-found.ts
    error-handler.ts
  utils/
    api-error.ts
    async-handler.ts
prisma/
  schema.prisma
```

## Setup

1. Install dependencies:

   ```bash
   pnpm install
   ```

2. Create environment file:

   ```bash
   cp .env.example .env
   ```

3. Generate Prisma client:

   ```bash
   pnpm prisma:generate
   ```

4. Run migrations:

   ```bash
   pnpm prisma:migrate --name init
   ```

5. Start development server:

   ```bash
   pnpm dev
   ```

## Scripts

- `pnpm dev` - start in watch mode
- `pnpm build` - compile TypeScript to `dist`
- `pnpm start` - run compiled server
- `pnpm prisma:generate` - generate Prisma client
- `pnpm prisma:migrate` - run Prisma migrate dev
- `pnpm prisma:studio` - open Prisma Studio

## Reference Endpoints

Base path: `/api/v1/reference`

### GET `/api/v1/reference`

Returns list of references.

### POST `/api/v1/reference`

Creates a reference.

Sample request body:

```json
{
  "title": "First entry"
}
```

## Error Handling

- Validation failures return `400`
- Unknown routes return `404`
- Unexpected errors return `500`
