# JAM JARA BASSA Mobile

## Setup

```bash
npm install
```

## Run

```bash
npm run start
npm run android
```

## Quality

```bash
npm run lint
npm run typecheck
npm run format
```

## Build (EAS)

```bash
npm run build:android:preview
npm run build:android:prod
```

## Env

Set API base URL with `EXPO_PUBLIC_API_URL`.

## Backup & Restore (Windows)

1. Create local backup config:

```bash
copy .backup.env.example .backup.env
```

2. Run backup now:

```bash
npm run backup:create
```

3. Restore latest backup:

```bash
npm run backup:restore
```

4. Install daily scheduled backup task (default: 02:30):

```bash
npm run backup:schedule
```

Backups are stored in `backups/` and restore extractions in `restore-output/`.
