# Digest

## Week of 2026-11-23

- Committed the forgotten backend half of the persistent run logs with a 50-logs-per-service cap; the edit reloaded the live instance and stopped all 9 services, which were restarted. ([thread](threads/2026-11-23-commit-run-log-change.md))

## Week of 2026-11-02

- Traced iTerm battery drain through Terminal Manager's process trees to the ExoClick
  dashboard refresh, then fixed that refresh in its own repository (17 min instead of
  timing out). ([thread](threads/2026-11-08-battery-heavy-project.md))
