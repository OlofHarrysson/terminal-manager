Updated: 2026-11-24

## TL;DR

- Terminal Manager is the shared local runtime agents use to run project services.
- Every service run writes a durable log file; each service keeps its newest 50.
- Watch out: editing the backend reloads the live instance and stops every service.

## Now

- Register project roots, configure named services, start/stop/restart them, view
  lifecycle history and terminal logs, open a verified app URL (see `README.md`).
- Agents drive it through the API; the UI groups recent projects in cards with
  running-service cleanup.
- Each run's output goes to `.devrun/runtime/logs/<projectId>/<service>/<runId>.log`;
  stopped runs stay readable by run id, and `POST /api/logs/open` opens the file
  ([thread](threads/2026-11-23-commit-run-log-change.md)).
- The live instance runs on :4317 under `tsx watch`.

## In progress

- Nothing open; the working tree is clean and in sync with origin.

## Recent decisions

- 2026-11-23: Committed the durable run log backend (`16b01de`). Its UI, docs and tests
  landed in `4f01460` (2026-09-28) without it; added a 50-logs-per-service cap. Olof's
  call was to commit it, assuming it was made for a reason
  ([thread](threads/2026-11-23-commit-run-log-change.md)).
- 2026-11-23: The 2026-09-20 shared AI dev runtime market research is committed
  (`3cb7a4d`) ([thread](threads/2026-11-23-commit-run-log-change.md)).
- 2026-11-08: Attribute CPU per service by walking its process tree.
  ([thread](threads/2026-11-08-battery-heavy-project.md))
- 2026-10-21 (from git): managed apps open in the system default browser (`93d6bae`).
- 2026-09-28 (from git): renamed to Terminal Manager; workspace redesigned around
  service output and agent-led setup.

## Known problems

- The live instance runs under `tsx watch`, so editing `src/backend/` reloads it and stops
  every managed service. On 23 Nov this took down 9 services, including Control Tower,
  until they were restarted. Restart the services you need afterwards.
- Service load shows up as iTerm in Activity Monitor.
- No built-in per-service CPU or memory view (inferred from the battery investigation).

## Likely next steps

- Make backend edits safe for running services, for example by running the live
  instance without watch mode or keeping services alive across a reload.
