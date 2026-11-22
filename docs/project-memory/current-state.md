Updated: 2026-11-21

## TL;DR

- Terminal Manager is the shared local runtime agents use to start, stop and inspect
  project services, with a UI Olof mainly uses for cleanup.
- Latest committed work (2026-10-21) opens managed apps in the default browser;
  uncommitted backend changes add persistent run log files.
- Watch out: service load shows up in Activity Monitor as iTerm; check per-service
  process trees to find the real consumer.

## Needs Olof

- [40] Finish or drop the uncommitted persistent run log change. Why: Three backend files of unknown origin sit uncommitted in the tool every agent uses to run services.

## Now

- Register project roots, configure named services, start/stop/restart them, view
  lifecycle history and terminal logs, open a verified app URL (see `README.md`).
- Agents drive it through the API; the UI groups recent projects in cards with
  running-service cleanup.

## In progress

- No unsettled T3 threads.
- Uncommitted: `src/backend/processManager.ts`, `server.ts`, `types.ts` write each
  run's log to `.devrun/runtime/logs` and read log tails from it (origin not
  recorded in a settled chat). Untracked `docs/research/` (2026-09-20 market research).

## Recent decisions

- 2026-11-08: Attribute CPU per service by walking its process tree.
  ([thread](threads/2026-11-08-battery-heavy-project.md))
- 2026-10-21 (from git): managed apps open in the system default browser (`93d6bae`).
- 2026-09-28 (from git): renamed to Terminal Manager; workspace redesigned around
  service output and agent-led setup.

## Known problems

- No built-in per-service CPU or memory view (inferred from the battery investigation).

## Likely next steps

- Finish or drop the uncommitted persistent run log change.
