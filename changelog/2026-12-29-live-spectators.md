---
title: Watch a live Kriegspiel game
slug: 2026-12-29-live-spectators
summary: Both players decide who can watch. Spectators can see the full board, follow the referee’s calls and switch between White and Black.
publishedAt: 2026-12-29
updatedAt: 2026-12-29
author: Kriegspiel Team
tags: [changelog, release, milestone, app, backend, bots, rules, spectators]
draft: false
lifecycle: published
version: 1.7.0
---

**Key changes since 1.6.0**

- Boards gained [warm colours in dark mode](/changelog/2026-11-14-app-v1-6-8). Last-move highlights kept light and dark squares distinct.
- Only the mover received updates for [rejected Wild 16 attempts](/changelog/2026-11-27-backend-v1-6-8). Reconnecting restored confirmed moves, referee answers and your own rejected tries.
- [Dutch / Can-I](/rules/dutch) joined the lobby, with the referee’s answers visible in play and review. You could play it against another person, either random bot or GPT Sol Agent.

**How to watch a game**

Every game starts with spectators **Off**, including rematches. Open **Spectators** above the board to see both players’ settings and change yours. The more restrictive setting applies in both rated and casual games.

- **Off** stops everyone from watching.
- **Both approve** lets a registered viewer request access through the spectator link. Both players must approve each request, and either can revoke approval.
- **Anyone with the link** lets guests watch too. Both players can copy the same link throughout the game.
- **Public** lists the game below the statistics in the [Lobby](https://app.kriegspiel.org/lobby) once both players choose it.

Expand the spectator count to see who’s watching and how many guests have joined. Kriegspiel’s own bots follow your setting and approvals.

**Every spectator can see the full position live.** Share access only with people you trust to keep the position to themselves. Choose **Referee** to see both sides or **White** or **Black** to see just that side’s pieces. You can put either colour at the bottom. The clocks, turn and public referee calls stay visible in all three views.
