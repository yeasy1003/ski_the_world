# ski_the_world

`ski_the_world` is the initial MVP scaffold for a ski product focused on:

- resort discovery
- trip planning
- ski logging
- Feishu Bitable import
- season review analytics

## MVP direction

The first release combines two product loops:

1. `Where should I ski?`
2. `What did I achieve this season?`

This repo starts with a lightweight single-app setup instead of a full monorepo so the product scope can be validated before introducing queues, workers, or heavier infra.

The current persistence layer uses local `node:sqlite`, which keeps the database real without introducing external infra during the MVP stage.

## Local development

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Feishu Bitable import

The MVP now supports a real one-way import from Feishu Bitable into the local logbook.

1. Copy `.env.example` to `.env.local`
2. Fill in `FEISHU_APP_ID` and `FEISHU_APP_SECRET`
3. Optionally set default Bitable target values:
   - `FEISHU_BITABLE_URL`
   - `FEISHU_BITABLE_APP_TOKEN`
   - `FEISHU_BITABLE_TABLE_ID`
   - `FEISHU_BITABLE_VIEW_ID`
4. Restart `pnpm dev`
5. Open `/records` and run the import form

The importer expects a stable Feishu field template that can resolve:

- `date`
- `resort_name`
- `start_time`
- `end_time`
- `duration_minutes`
- `distance_km`
- `effective_ski_minutes`
- `notes`

The parser also accepts common Chinese field labels such as `日期`, `雪场`, `开始时间`, `结束时间`, `运动时间`, `滑行里程`, `有效雪时`, and `备注`.

## Scripts

- `pnpm dev`
- `pnpm build`
- `pnpm start`
- `pnpm typecheck`

## Repo structure

- `app/`: Next.js App Router pages and route handlers
- `src/components/`: shared UI pieces for the prototype
- `src/lib/`: seeded product content and mock data
- `docs/`: MVP product definition and technical notes
