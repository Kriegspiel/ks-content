---
title: "Why we’d keep Elo for now"
slug: "why-wed-keep-elo"
summary: "Glicko-2 predicted scores better, but we’d keep Elo while Kriegspiel’s community of regular players grows."
publishedAt: "2027-03-01"
updatedAt: "2026-12-29"
author: "Kriegspiel Team"
tags: ["ratings", "elo", "glicko-2", "research"]
draft: true
lifecycle: draft
---

Win your first Kriegspiel game against another newcomer and your rating goes from 1200 to **1216** under Elo. In our [Glicko-2](https://www.glicko.net/glicko/glicko2.pdf) simulation, it jumped to **1362**.

Elo’s smaller steps are easy to follow, though strong newcomers can take longer to find their level. Glicko-2 adjusts faster when a rating is uncertain. If someone stops after a few games, a big early jump can linger on the leaderboard.

## What the replay showed

We replayed 42,824 games and tested predictions on the final 8,565. Each prediction came before the result. We measured mean squared error. **Lower is better.** The last column shows how much Glicko-2 reduced that error compared with Elo.

| Games and ratings used | Games | Elo | Glicko-2 | Error reduction |
| --- | ---: | ---: | ---: | ---: |
| All games, overall | 8,565 | 0.08226 | 0.07961 | 3.23% |
| Registered player involved, overall | 360 | 0.18926 | 0.16987 | 10.24% |
| Same games, by opponent type | 360 | 0.16914 | 0.16540 | 2.21% |

Glicko-2’s advantage for registered players shrank from **10.2%** to **2.2%** when we used Kriegspiel’s separate ratings for human and bot opponents.

## Prediction error by matchup

The test covered September 15 through December 29, 2026. We counted a win as 1, a draw as ½ and a loss as 0. Both systems updated after each game.

| Overall ratings | Games | Elo | Glicko-2 | Error reduction |
| --- | ---: | ---: | ---: | ---: |
| Bot vs bot | 7,773 | 0.07155 | 0.06987 | 2.35% |
| Registered vs bot | 300 | 0.21672 | 0.19807 | 8.61% |
| Guest vs bot | 376 | 0.19535 | 0.18860 | 3.45% |
| Human vs human, including guests | 116 | 0.08590 | 0.07293 | 15.10% |

For now, we favor Elo’s simplicity and stability. We’d revisit Glicko-2 when more regulars face one another often enough to see how well those early ratings hold up.
