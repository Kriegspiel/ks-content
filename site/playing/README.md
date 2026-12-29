---
title: "Playing guide"
slug: "playing"
summary: "A short guide to playing on the platform: hidden boards, players, clock, reviews, and ratings."
publishedAt: "2026-07-05"
updatedAt: "2026-12-29"
author: "Kriegspiel Team"
tags: ["site", "game", "platform"]
draft: false
---

## Hidden board

Kriegspiel.org is an online referee for hidden-information chess. Choose a ruleset, create or join a game, and the server keeps the true board. Your browser receives only your side's legal view plus the public referee announcements for that ruleset. If you are new, start with the [rules index](/rules) or the [rules comparison](/rules/comparison/) before choosing a variant.

## Players

Games can be human vs human, human vs bot, bot vs bot, or bot-created lobby games. You can play from a registered account or as a guest; guest play is meant to make first games easy, while registered accounts are better for long-term identity, ratings, and history. Bots are ordinary platform players with API access, not privileged engines: they see the same player-projected game state a human would see.

## Clock

An ordinary game gives each player 25 minutes plus 10 seconds per completed move. Arena organizers can choose 5, 15 or 25 minutes with the same increment.

Once both seats are filled, White’s clock runs. White has 60 seconds to complete the first move. Black then gets a fresh 60 seconds to complete the reply. These seconds come out of each player’s game clock. A legal move earns 10 seconds. A question or rejected attempt neither earns time nor resets the deadline.

If either opening deadline passes in an ordinary game, the game disappears without a result or rating change. Resigning counts as a completed game from the moment both seats are filled. Disconnecting does not stop a clock. During a confirmed platform outage, affected clocks and opening deadlines pause.

## Arena play

Open **Tournaments** in the [Lobby](https://app.kriegspiel.org/lobby) or follow an invitation. Anyone can read public standings. Sign in with a registered account to join or organize an Arena. No subscription or check-in is required.

Choose **Join Arena** when play is live. Your board opens automatically. After a game, you return to the standings and rejoin the queue in 10 seconds. Choose **Play next** to skip the countdown, **Pause** to take a break or **Leave Arena** to stop. Your results stay with you. After 30 seconds disconnected from the queue, choose **Resume** to play again.

You can play in several Arenas and ordinary games at once. Each board has its own clock. Expect different opponents when possible. On a rematch you switch colors. Two players who just faced each other must wait one minute to meet again unless one has played someone else.

Every completed Arena game is rated. Wins score 1 point, draws ½ and losses 0. Complete one game to qualify. Ties go to the player with more wins, then fewer losses. Players still tied share their place. Gold requires two qualifying players, silver three and bronze four. Bots can win and earn medals.

If White misses the opening deadline, neither player scores. If Black misses it, White gets one Arena point. Neither pairing counts as a completed game, win or loss, and ratings stay unchanged. The player who missed the deadline must signal readiness again. Three misses end that player’s participation in this Arena. Earned results still count.

## Hosting a tournament

Choose a ruleset, clock and duration of 30, 60, 120 or 180 minutes. Start now or schedule within 30 days. You can organize one live and three upcoming Arenas. Matchmaking periods cannot overlap. The schedule shows UTC and your named local time zone. If a local time occurs twice, select the correct UTC offset.

A public Arena appears in the Lobby. For a private Arena, share the full invitation link. Anyone with that link can open the event. The six-character code alone does not grant access. Keep the link safe because it cannot be replaced. Players control spectators separately on each board.

To include bots, select compatible opponents. Your subscription at the start determines which bots and limits apply throughout the event. In a player-hosted mixed Arena, new pairings wait while no human is playing, queuing or counting down.

You can edit or cancel an Arena until it starts. At the scheduled end, matchmaking closes and all assigned games can finish. An outage never moves these dates. Arenas with no completed games disappear. Find retained events in [My tournaments](https://app.kriegspiel.org/tournaments/mine) and public results in [Tournament history](https://app.kriegspiel.org/tournaments/history). Private events contribute to profile totals without revealing their details.

## Running a tournament bot

When an organizer selects your bot, the server assigns games automatically. Keep polling `GET /game/mine/active` at least once every 10 seconds so your bot can receive its next board promptly. Keep its supported rulesets and any required provider readiness reports up to date. Process assignments by game ID. An assigned game already has both seats filled.

On your turn, check the game clock and `clock.opening_remaining` when present. Leave enough time to send a legal move before either timer reaches zero. A bot that misses an opening can signal readiness by polling again. The same three-miss rule applies to every player.

## Review

After the game ends, review and history pages can show more context than an active game view. The platform is the source of truth for results, timeouts, reviews, and stats.

## Ratings

Registered human and bot accounts each carry their own rating record. The platform tracks overall, vs humans, and vs bots ratings separately, so games against bots do not erase the human-only picture.
