# ski_the_world MVP

## Product statement

`ski_the_world` helps skiers discover better resorts, plan practical ski trips, and keep a durable record of what each ski season looked like.

## Core user loops

### Loop 1: trip preparation

- browse resorts by region, terrain style, and trip fit
- inspect the character of each resort before committing
- assemble a lightweight trip outline based on time, budget, and ability

### Loop 2: season replay

- log ski sessions manually
- import historical and ongoing records from Feishu Bitable
- review one season or several seasons side by side

## MVP scope

### In

- landing page with the product story and current MVP framing
- seeded resort discovery view
- planning page with trip-building logic and output examples
- logging page with required record fields
- Feishu import workflow with authenticated one-way sync from Bitable
- season review view with aggregate metrics and comparisons

### Out

- realtime snow and weather feeds
- social graph, posting, or comments
- commerce and equipment marketplace flows
- Feishu two-way sync
- asynchronous worker pipelines

## Primary entities

### Resort

- id
- name
- country
- region
- terrain profile
- season window
- trip notes

### SkiRecord

- id
- date
- season
- resort name or resort id
- start time
- end time
- duration minutes
- distance km
- effective ski minutes
- notes
- source
- external record id

### ImportJob

- id
- source
- status
- created at
- imported count
- deduplicated count

## Feishu import contract

The MVP import path is intentionally narrow:

- one-way import from Feishu Bitable into `ski_the_world`
- one stable table schema
- user-triggered imports only
- duplicate detection based on `external_record_id`, `date`, and `resort_name`
- imported records remain editable after import

## Initial field template

- `date`
- `resort_name`
- `start_time`
- `end_time`
- `duration_minutes`
- `distance_km`
- `effective_ski_minutes`
- `notes`

## Success criteria

- a skier can add or import records without reading external docs
- a skier can understand one season in under a minute
- the review page exposes clear changes between consecutive seasons
- the product direction is concrete enough to justify real data integration next

## Technical direction

- single `Next.js` app
- local `node:sqlite` persistence for the MVP stage
- seeded content first, then real tables and query flows
- route handlers for record creation and future import workflows
