# Devrun market research

Research date: 2026-09-20. Decision memo, not an implementation plan.

## Recommendation

**Moderate case for a small validation experiment; weak evidence for a paid business so far.** People independently report the problem and have repeatedly built solutions. Devrun's cross-session service discovery is useful, but it is not a unique capability. Native Claude features and inexpensive packaged competitors make comparative testing essential. Willingness to pay for this specific outcome remains unverified.

The proposed customer promise is: **Start your app once. Every AI coding session finds the same running services and their logs.** This is a positioning hypothesis, not an exclusive feature claim.

The next useful experiment is outside-user installation, repeated use, and an actual purchase decision. Building more orchestration features would not resolve the main commercial uncertainty.

## Scope and evidence quality

Investigated six lanes: direct pain, DIY workarounds, competitors, costly/frequent use cases, willingness to pay, and counterevidence/platform risk. Began with Reddit, then checked primary GitHub issues, repository documentation, product pages, and official documentation. Duplicate promotional comments were excluded as independent demand.

The evidence ledger below retains ten distinct user-report discussions, with exact, component-level, and adjacent needs labeled. It is a qualitative sample, not a representative survey or ten demonstrated customers. The comparison retains fourteen relevant products/substitutes, followed by current native-platform capabilities. Competitor features are documentation claims; none was installed or runtime-tested in this research. Prices are advertised offers, not verified transactions. Repository stars measure attention, not customers.

Reddit JSON extraction encountered HTTP403; researchers used rendered primary posts/comments instead. The visible comments are not an exhaustive corpus. Several reports describe 2025 versions and do not establish current bugs. No keyword-volume, market-size, revenue, customer interviews, or conversion study was performed.

## User evidence

| Date | Source | What it establishes | Boundary |
| --- | --- | --- | --- |
| 2025-06-26 | [Cursor: existing terminal across tasks](https://www.reddit.com/r/cursor/comments/1lkuv7n/is_this_a_claude_thing_or_a_cursor_config_for/) | User complains about duplicate startup; another explicitly wants one terminal the agent keeps reading instead of forgetting it on the next task. | Closest independent report to Olof's original need; not purchase intent. |
| 2026-04-02 | [Codex issue16580](https://github.com/openai/codex/issues/16580) | A roughly30-minute background job becomes inaccessible after compaction loses its session handle; requests listing/querying background jobs. | Persistent discovery demand, but same-session compaction and a general job rather than a shared webserver. |
| 2025-03-15 | [Cursor: Run the development server](https://www.reddit.com/r/cursor/comments/1jc43p4/run_the_development_server/) | Multiple users report unnecessary duplicate servers/ports. One uses a startup script that checks for an existing process. | Recurring pain plus an implemented workaround; historical product behavior. |
| 2025-04-15 | [Cursor: agent keeps starting server](https://www.reddit.com/r/cursor/comments/1jzwn7s/agent_keeps_trying_to_run_th_dev_server/) | An existing terminal and explicit rule still require manual reminders that the server runs. | Rule adherence and reuse friction, not proof a new manager would automatically be used. |
| 2025-06-11 | [Claude: run and view devservers](https://www.reddit.com/r/ClaudeAI/comments/1l8ve55/is_there_a_way_to_get_claude_code_to_run_view_my/) | Nuxt frontend and Node backend user manually copies logs into the agent. | Direct log-access need; cross-chat registry not explicit. |
| 2026, exact day unverified | [Expo: Claude Code setup](https://www.reddit.com/r/expo/comments/1u5hc65/claude_code_setup/) | Multiple agent tabs, devserver and simulator; user routes errors into the relevant agent manually. | Strong multi-session workflow fit; no quantified savings. |
| 2025-06-12 | [Claude: server without stalled conversation](https://www.reddit.com/r/ClaudeAI/comments/1l9bd2x/how_to_handle_dev_servers_in_claude_code_without/) | Wants a server running independently while agent reads logs/status and chat continues. | Old blocking behavior; modern native background execution addresses part of it. |
| 2026-02-12 | [Claude issue25188](https://github.com/anthropics/claude-code/issues/25188) | Requests persistent/detached services because cleanup kills long-lived workers/supervisors. | Adjacent service-lifetime need; closed as duplicate, not verified current bug. |
| 2026-03-22 | [Cursor: parallel local isolation](https://www.reddit.com/r/cursor/comments/1s0k46x/cursor_is_fighting_the_wrong_war_we_need_local/) | Port ranges, temporary directories and log tagging are manual coordination work. | Isolating different worktrees is distinct from sharing one checkout's server; mixed promotional replies. |
| 2026-09-13 | [Codex Cloud issue45264](https://github.com/openai/codex/issues/45264) | Report asks for durable process handles, logs and status after losing a background command. | Fresh adjacent demand; local Devrun would not directly fix cloud execution. |

Useful workarounds reinforce the need but also reduce pricing power:

- [tmux-dev, June12 2025](https://www.reddit.com/r/ClaudeAI/comments/1l9f0jm/how_i_run_dev_servers_in_claude_code_without/): named sessions, session discovery, captured output and lifecycle commands. A reply says putting the instructions in Claude's rules worked. This responds to the preceding June12 request and is not counted as a fully independent demand event.
- [Tips: /fix:logs, November2025](https://www.reddit.com/r/ClaudeCode/comments/1p72w9g/tips_fixlogs/): users pipe output to a file or use PM2 logs/restarts. Direct evidence that reducing manual log transfer is valuable; also evidence that a few commands can suffice.
- [Testing with a devserver, July6 2025](https://www.reddit.com/r/ClaudeAI/comments/1lt9r13/how_to_get_claude_code_to_test_using_a_dev_server/): user wants agent-managed startup instead of another manually operated terminal. Replies suggest backgrounding, logs and PM2.

## Competitors and substitutes

Read as documented capability, not a reliability benchmark. All pricing checked on the research date.

| Product | Relevant overlap | Commercial significance |
| --- | --- | --- |
| [Command Book](https://commandbookapp.com/) | Mac GUI and CLI share a registry; named services, duplicate-start refusal, readiness waits, discovery and retained run logs. [Agent reference](https://commandbookapp.com/docs/ai-guide.md). | Very direct, inexpensive alternative: free agent lifecycle with limits; **$14.99 once** increases limits. Buyer counts/revenue unverified. |
| [Pier](https://trypier.app/) | Native Mac app, CLI and MCP share a persistent runtime; projects/processes, logs, worktree awareness and ports. Adds VMs/containers. | Very direct paid analogue: advertised$99 current-major license, optional$49/year updates/support. Beta/request-access; sales not verified. |
| [DevWebUI](https://github.com/LunarWerxs/DevWebUI) | GUI and agents operate the same daemon; project services, logs, lifecycle and status. Packaged Windows app; source workflow for other systems. | MIT;31stars in live API lookup. Very direct free alternative. |
| [thought-process](https://github.com/rohanprabhu/thought-process) | Explicitly addresses processes left by earlier conversations, discovery before duplication, persistent metadata/logs, and a dashboard. | README saysMIT;0stars in live lookup. Independent invention evidence, not adoption proof. |
| [Devloop](https://github.com/vincentvella/devloop#daemon-mode-shared-httpsse) | Shared mode connects multiple sessions to one daemon/devserver/browser/log timeline. Auto-discovers or launches the daemon; desktop cockpit available. | MIT. Direct cross-chat competitor, with a broader browser/debugging scope. |
| [Devservers Manager](https://github.com/atimmer/devservers) | Mac UI/CLI, tmux-backed services and logs, plus skills for Codex/Claude/Cursor. | MIT;3stars. Close to Devrun's skill-driven workflow. |
| [servherd](https://github.com/apowers313/servherd) | PM2-backed global registry, MCP lifecycle/logs, port allocation, cross-project discovery. | MIT;0stars. Strong technical substitute without a documented human GUI. |
| [BloopAI dev-manager-mcp](https://github.com/BloopAI/dev-manager-mcp) | Clients share a daemon and can find each other's sessions; start/stop/status/log tails and ports. | README saysMIT;140stars. Default idle cleanup makes its lifetime different from persistent service ownership. |
| [Stackdeck](https://github.com/beingmechon/stackdeck) | Daemon, dashboard/TUI/MCP, projects, services, logs/readiness/ports. | MIT;0stars. Some worktree/database features explicitly experimental. |
| [runportless/portless](https://github.com/runportless/portless) | Daemon/dashboard/CLI/MCP, services and logs, project environments, URLs and dependencies. | Apache2.0;1star;alpha without stable release. A separate project from Vercel's similarly named Portless. |
| [Windows background process manager](https://github.com/AndrewKirkovski/claude-code-bg-process-manager-windows) | Shared SQLite registry/logs, web UI and MCP process lifecycle independent of agent sessions. | MIT;0stars. Direct Windows-focused alternative. |
| [Vercel Labs d3k/dev3000](https://github.com/vercel-labs/dev3000) | Agents discover and reuse a project runtime via status/manifest; server/browser/network evidence, stable URL, managed browser profile. | MIT;1,578stars and99forks in live API lookup. Strong distribution threat; focused on a managed web-debugging runtime. |
| [HiveTerm](https://hiveterm.com/) | Broader workspace for agents and dev processes, output visibility, MCP orchestration and crash recovery. | Free tier;Pro$99/year with other features. Bundled price does not establish willingness to pay for Devrun alone. |
| [Process Compose](https://github.com/F1bonacc1/process-compose/releases/tag/v1.110.0) | Existing process manager exposes opt-in MCP control tools; local service orchestration and logs. | Free substitute. Built-in control tools documented in v1.110.0; distinct from its earlier commands-as-MCP-tools feature. |

Also relevant: [third-party PM2 MCP adapter](https://github.com/promptexecution/pm2-mcp) can attach to an existing PM2 daemon and expose process control/logs. This does not mean upstream PM2 itself ships MCP. Plain tmux or PM2 plus agent instructions is a credible zero-price alternative.

## Native platforms already address part of the gap

**Claude Code is a material counterexample to a broad claim that native agents cannot share background jobs.** Its current [agent-view documentation](https://code.claude.com/docs/en/agent-view#run-a-shell-command), marked research preview, supports shell jobs through `claude --bg --exec`, discovery through `claude agents --json`, logs, attachment and stopping from the shell. Another session can query that state. Shell output remains in memory and is removed roughly five minutes after exit. The documentation does not establish Devrun-style durable log archives, automatic service reuse or stable URLs. This was documentation-verified, not tested on Olof's installed Claude version.

[Cursor's January 6, 2026 announcement](https://cursor.com/blog/dynamic-context-discovery#5-treating-all-integrated-terminal-sessions-as-files) says integrated terminal output is synchronized to local files for agent discovery/search. This partly supersedes historical complaints about manual log pasting. It does not establish a shared cross-window service registry.

[Codex local actions](https://learn.chatgpt.com/docs/environments/local-environment#actions) and its [per-task integrated terminal](https://learn.chatgpt.com/docs/integrated-terminal) provide launching and output inspection. The documentation/tools inspected in this conversation did not establish an equivalent global application-service registry. That is a bounded finding, not a guarantee about future versions or every internal capability.

Therefore, a cross-tool workflow, durable history and better defaults are candidate advantages to test. Basic startup/log access alone is already covered.

## Additional segment and payment evidence

A [professional's frontend plus seven-service workflow](https://www.reddit.com/r/ClaudeCode/comments/1oivs81/claude_code_is_a_beast_tips_from_6_months_of/) describes PM2 resolving repeated manual log retrieval. The author also appears in the `/fix:logs` discussion, so these are not separate people. This supports frequent operational pain and the strength of substitutes.

[Codex issue16483](https://github.com/openai/codex/issues/16483), April 1, 2026, describes concurrent projects colliding on ports and interrupting each other. It strengthens coordination demand, but the solution requires isolation rather than sharing one server. A [2026 monitor workflow](https://www.reddit.com/r/ClaudeAI/comments/1sz1iib/claude_codes_monitor_tool_turns_your_dev_server/) describes a long testing pipeline benefiting from native background log monitoring, another substitute rather than proof of a new utility need.

A [February 2025 Cursor feature request](https://forum.cursor.com/t/please-let-me-terminal/47843) includes a commenter saying they pay for Lovable for browser-console visibility. This is adjacent spending evidence only: a different product/outcome, historical, and not a Devrun purchase. No credible public buyer count, revenue figure, or independent paid-customer statement for this exact shared-service job was found in the bounded search. That does not prove nobody pays.

## Where Devrun might win

The best initial segment is a hypothesis: individual developers repeatedly switching AI coding sessions/tools across a few local projects, who want to keep their existing editor and browser. They have more repeated coordination work than someone running one server in one session, while avoiding enterprise purchasing and collaboration complexity.

Potential differentiation must be demonstrated, not assumed:

1. Installation and agent connection are easier than configuring tmux/PM2/MCP individually.
2. A fresh chat discovers the correct existing project/service without a reminder.
3. Human and agent see the same run identity, readiness, actual URL and relevant logs.
4. Starting an existing service is reliably safe and does not duplicate it.
5. Users retain their preferred coding tools and browser.

Several competitors claim these benefits already. Current Devrun documentation shows a real functional baseline: registry, named services, lifecycle API, history, durable run logs and verified URLs. Its README still describes source installation and includes personal default paths. A public install/onboarding path would need work; that is not evidence to build an entire new product now.

Do not promise that all different branches should share one runtime. Reuse by project/checkout/service and intentional isolation for different code versions are separate jobs. Selling the latter would expand the product and competitive set.

## Commercial confidence and risks

- Problem existence: high confidence in this narrow developer population; prevalence unknown.
- Exact cross-chat reuse demand: moderate qualitative evidence.
- Competitor existence: high confidence from primary documentation.
- Devrun differentiation: unproven until comparative onboarding/use tests.
- Willingness to pay and retention: unproven. Offered prices are not sales.
- Distribution: relevant conversations occur in Cursor/Claude/Expo communities and GitHub issues; this is a channel hypothesis, not acquisition-volume evidence. No SEO-volume estimate was made.

Main risks are capable free substitutes, vendors bundling the workflow, easy DIY replication, and support work across frameworks/operating systems. Multiple independently built tiny tools can mean a useful niche, or a problem whose users prefer to build rather than buy. Repeated promotional comments from one founder must not be counted as separate customers.

## Proposed validation, before feature expansion

This is a recommendation only; no outreach, listing, payment setup or publishing was performed.

Recruit five developers who currently encounter the problem, preferably across at least two AI coding tools. Demonstrate one sequence: taskA starts the app; taskB finds the same run and reads an error; the user sees the same logs and URL. Observe installation on their own project, return use over a week, and whether prompting/reminders are still required.

First compare the exact taskA/taskB scenario against Command Book, Devloop and Claude's native shell-job flow. If Devrun offers a clear improvement, test a concrete founding license such as **$29 once** when the beta can be delivered. That is a proposed experiment, not a market-derived optimum; Command Book's $14.99 offer means the premium requires a demonstrated benefit. A perpetual current-version license is a reasonable first hypothesis for a local utility; avoid promising lifetime maintenance. Ask for an actual purchase decision after use, not hypothetical willingness alone.

A directional checkpoint: at least three of five independently return to it and at least two buy or make a firm paid-pilot commitment. These are practical small-sample stop/go criteria, not statistically validated conversion targets. If uptake needs repeated founder intervention or users prefer the free alternatives, keep Devrun as a valuable internal tool rather than increasing scope.
