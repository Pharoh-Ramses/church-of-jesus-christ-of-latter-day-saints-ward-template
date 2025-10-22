# Agent Guide

## Commands

- `npm install` - install dependencies
- `npm run dev` - start dev server (localhost:3000)
- `npm run build` - production build
- `npm run lint` - run ESLint
- `npm test` - run all tests (integration + e2e)
- `npm run test:int` - run integration tests with Vitest
- `npm run test:e2e` - run e2e tests with Playwright
- `npm run generate:types` - generate TypeScript types from Payload collections
- `npx vitest run tests/int/specific.int.spec.ts` - run single integration test
- `npx playwright test tests/e2e/specific.e2e.spec.ts` - run single e2e test

## Code Style

- **Imports**: Type imports first (`import type { X } from 'y'`), then library imports, then local imports with `@/` alias
- **Formatting**: Prettier with single quotes, no semicolons, 100 char width, trailing commas
- **Types**: Strict TypeScript enabled, use proper types (no `any`), prefer interfaces from Payload
- **Naming**: PascalCase for collections/components, camelCase for variables/functions
- **Error Handling**: Unused vars prefixed with `_`, caught errors with `_` or `ignore`
- **Files**: Collections in `src/collections/`, API routes in `src/app/api/`, tests in `tests/{int|e2e}/`
- **Testing**: Vitest for integration (`.int.spec.ts`), Playwright for e2e (`.e2e.spec.ts`)
- **Components**: Server components by default, use `'use client'` only when needed (forms, interactivity)

## Form Builder

- **Plugin**: Uses `@payloadcms/plugin-form-builder` for dynamic forms
- **Admin**: Create forms at `/admin/collections/forms` with drag-and-drop fields
- **Frontend**: Forms display at `/forms` (list) and `/forms/[id]` (individual form)
- **Submissions**: Stored in `form-submissions` collection, viewable only by admins
- **Components**: `CustomFormField` maps Payload field types to shadcn/ui components
- **Validation**: Uses Zod schemas built dynamically from form field configuration
- **Supported Fields**: text, textarea, email, number, checkbox, select, radio, date, country, state, message
