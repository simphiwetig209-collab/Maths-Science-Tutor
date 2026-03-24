# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Contains a full-stack Maths & Science learning app for South African high school students in Grades 10, 11, and 12 (CAPS curriculum).

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **Frontend**: React + Vite (wouter routing, React Query, Tailwind CSS, shadcn/ui, framer-motion)

## Structure

```text
artifacts-monorepo/
├── artifacts/
│   ├── api-server/         # Express API server
│   └── maths-science-app/  # React + Vite frontend
├── lib/                    # Shared libraries
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/                # Utility scripts
│   └── src/seed.ts         # Database seeder (run with: pnpm --filter @workspace/scripts run seed)
└── ...
```

## App Features

### Maths & Science App
- **Grades**: 10, 11, 12
- **Subjects**: Mathematics and Physical Sciences for each grade
- **Terms**: 4 terms per grade/subject (CAPS aligned)
- **Topics per term**: 3 fully content-rich topics per term
- **Classwork mode**: Topic summaries, key formulas, tips, step-by-step worked examples, practice questions with hints and explanations
- **Exam mode**: Timed 60-minute exam per term with random question selection, auto-marking, and result breakdown
- **Progress tracking**: Completion badges on topics, exam scores stored by session

## Database Schema (lib/db/src/schema/curriculum.ts)
- `grades` — Grade records (10, 11, 12)
- `subjects` — Mathematics and Physical Sciences per grade
- `terms` — 4 terms per subject/grade
- `topics` — 3 topics per term with JSONB fields: keyFormulas, tips, workedExamples
- `questions` — Multiple choice, short answer, and calculation questions
- `progress` — User progress by session key
- `exam_scores` — Exam results by session key

## Seed Data
Run: `pnpm --filter @workspace/scripts run seed`
Resets and re-populates all 3 grades × 2 subjects × 4 terms × 3 topics = 72 topics + 77+ questions.

## API Endpoints (all under /api)
- GET /grades
- GET /subjects?gradeId=
- GET /terms?gradeId=&subjectId=
- GET /topics?termId=
- GET /topics/:topicId
- GET /questions?topicId=&type=classwork|exam
- POST /exam/start { termId, sessionId }
- POST /exam/submit { sessionId, termId, answers, timeTakenSeconds }
- GET /progress?gradeId=&subjectId=
- POST /progress { gradeId, subjectId, topicId, completed }

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json` which sets `composite: true`. The root `tsconfig.json` lists all packages as project references.

## Root Scripts

- `pnpm run build` — runs `typecheck` first, then recursively runs `build` in all packages
- `pnpm run typecheck` — runs `tsc --build --emitDeclarationOnly` using project references

## Packages

### `artifacts/api-server` (`@workspace/api-server`)
Express 5 API server. Routes: curriculum.ts, exam.ts, progress.ts, health.ts.

### `artifacts/maths-science-app` (`@workspace/maths-science-app`)
React + Vite frontend. Pages: home, grade-subjects, subject-terms, classwork, exam.

### `lib/db` (`@workspace/db`)
PostgreSQL + Drizzle ORM. Schema in `src/schema/curriculum.ts`.

Production migrations: `pnpm --filter @workspace/db run push`.
Development: `pnpm --filter @workspace/db run push-force`.
