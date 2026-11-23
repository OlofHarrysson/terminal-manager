Updated: 2026-11-21

## TL;DR

- Terminal Manager is the shared local runtime agents use to run project services.
- Every service run writes a durable log file; each service keeps its newest 50.
- Watch out: service load shows up as iTerm in Activity Monitor.

## Needs Olof

- Nothing waiting on Olof.

## Now

- Register project roots, configure named services, start/stop/restart them, view
  lifecycle history and terminal logs, open a verified app URL (see `README.md`).
- Agents drive it through the API; the UI groups recent projects in cards with
  running-service cleanup.

## In progress

- No unsettled T3 threads.
- Untracked `docs/research/` (2026-09-20 market research).

## Recent decisions

- 2026-11-23: Committed the durable run log backend. Its UI, docs and tests landed in
  `4f01460` (2026-09-28) without it; added a 50-logs-per-service cap.
- 2026-11-08: Attribute CPU per service by walking its process tree.
  ([thread](threads/2026-11-08-battery-heavy-project.md))
- 2026-10-21 (from git): managed apps open in the system default browser (`93d6bae`).
- 2026-09-28 (from git): renamed to Terminal Manager; workspace redesigned around
  service output and agent-led setup.

## Known problems

- The live instance runs under `tsx watch`, so editing `src/backend/` reloads it and stops
  every managed service. Restart the services you need afterwards.
- No built-in per-service CPU or memory view (inferred from the battery investigation).
