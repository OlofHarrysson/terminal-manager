---
thread_id: import:codex:01a1b55b-cca9-70e3-be7c-ac109b00443d
title: Find battery-heavy project
provider: codex
model: gpt-6-astra
created: 2026-11-07
settled: 2026-11-08T10:48:47.739Z
link: "[Find battery-heavy project](t3-thread://v2/071bdbdb-bba7-4e87-b692-3de2e92037b2/import:codex:01a1b55b-cca9-70e3-be7c-ac109b00443d)"
---

## Outcome

Activity Monitor blamed iTerm for battery drain; iTerm only runs Terminal Manager.
The agent mapped each Terminal Manager service and its child processes to CPU use
and found the ExoClick Analytics Brain dashboard's Python refresh at about 60% of a
core, while the other services sat near 0%. Most of the thread then fixed that
refresh in `exoclick-analytics-brain`: a full refresh went from timing out at 60
minutes to 17 minutes, with peak memory down from 18.3 GB to 13.3 GB.

## Decisions

- Attribute load per Terminal Manager service by walking its process tree; macOS
  attributes it to iTerm because services descend from it.
- Exoclick refresh (in that repository): remove whole-job retries and keep
  request-level retries, because restarting the whole report repeats minutes of
  work; reuse settled history per day while keeping late conversions correctable.
- No battery-dependent refresh behavior (Olof rejected deferring refreshes on battery).

## Changes

- None in this repository.
- In `exoclick-analytics-brain`: `f33f9cb` faster SQLite writes, `8d725fb` no
  whole-job retries plus stage timings, `ce5b720` less temporary memory, `8751f48`
  historical reuse for the Secrets AI landing inventory, then a validation fix that
  stopped eager history loading.

## Open ends

- Exoclick: make historical reuse standard for all ongoing experiments, stop
  rebuilding finished ones, and save a diagnostic record for every refresh.
- Terminal Manager has no built-in per-service CPU or memory view; the check was
  done by hand. (Inference: a candidate feature, not discussed.)
