---
title: "Dutch / Can-I rules"
slug: "dutch"
summary: "Dutch Can-I rules from BSG’s September 1983 booklet: pawn-capture enquiries, conditional Can-I capture announcements, and directional checks."
publishedAt: "2026-05-25"
updatedAt: "2026-11-29"
author: "Kriegspiel Team"
tags: ["rules", "dutch", "can-i", "historical"]
draft: false
lifecycle: published
version: "2.1.4"
revision: "rules-dutch-r7"
lastReviewedAt: "2026-11-29"
comparisonIllegal: "Both players hear “Illegal move”. Only the mover sees the attempted move and may try again."
comparisonCaptures: "Announce the square of the captured unit. Add “with Can-I” when a pawn captures after a positive answer that turn. For en passant, announce the removed pawn’s square."
comparisonChecks: "Rank, file, long diagonal, short diagonal, or knight check. Announce both directions for double check."
comparisonPawnCaptures: "Pawn captures can first be tried on the automatic public notice. On later turns asking Can-I? is optional. Yes allows any move. No rules out pawn captures for the rest of that turn."
comparisonPromotions: "Promotion is silent. Any resulting capture or check is announced."
comparisonReserves: "Ordinary chess material; the booklet describes removing captured units, with no reserve or drop rule."
comparisonContext: "Playable online. Based on BSG’s September 1983 booklet, with the online referee assumptions documented on the rules page."
---

Dutch rules, also called **Can-I**, are a three-board form of Kriegspiel. This
page explains the rules printed as **‘CAN-I’-REGELS** on page 30 of the
*wedstrijdboekje B.S.G.*, revised edition, September 1983, from **Bussums
Schaakgenootschap (BSG)**.

[Read the original BSG scan (PDF, 3 pages)](/sources/bsg-wedstrijdboekje-1983-can-i.pdf).
The scan includes the cover, the September 1983 title page, and the one-page
Can-I rules. Our thanks to **E. L. and T. d. R. of BSG** for locating the booklet
and sharing the scan.

In the [online lobby](https://app.kriegspiel.org/lobby), choose **Dutch** to play another person, **Random Bot** (randobot), or **Random Any Bot** (randobotany). Random Bot tries moves directly. Random Any Bot plays through the first automatic pawn-capture notice. On later turns it asks *Can-I?* when the referee offers the question, then chooses a move after either answer.

Registered players at T1 and above can also choose **GPT Sol Agent** (agent_gpt_sol). It plays through the automatic notice and decides whether to ask *Can-I?* on later turns.

The following sections describe the booklet. Our assumptions for online play follow the check announcements.

## Players, boards, and hidden information

Two players and a referee use three chessboards, separated by two screens.
The referee sits at the middle board and records the true position, with both
players’ pieces. Each player has a separate board and may not look at the
other player’s board or the referee’s board.

Players know the positions of their own pieces. They do not see the opponent’s
moves and must infer the opponent’s position from the referee’s announcements.
Opponent pieces placed on a player’s own board are guesses, not confirmed
information.

The referee tells the player whose turn it is to move and ensures that no
illegal move is made. The booklet assumes ordinary chess movement; its special
rules concern hidden information and the referee’s announcements.

## Asking Can-I?

**Can-I?** means **“Can I capture with a pawn?”**

1. The referee automatically announces the first opportunity for a pawn capture, without naming a target square.
2. After that initial notice, the player to move may ask **Can-I?** before moving. The referee must answer truthfully.
3. A player who can capture with a pawn may ask about specific pawn captures in succession. As soon as the player proposes a legal one, that move must be played.

The binding rule concerns a specific legal pawn capture proposed by the
player. The text does not separately say that a “yes” to the general Can-I?
question forces the player to begin trying pawn captures. It also gives no
English-style rule releasing the player after exactly one failed try.

## Capture announcements

Whenever a capture takes place, the referee announces the square.

If a player captures with a pawn for which **Can-I?** was asked, the referee
adds **“with Can-I”**. The booklet gives this example:

*“Wit slaat met Can-I op f6.”*

In English: **“White captures with Can-I on f6.”**

This extra information identifies the **capturing pawn**. It does not identify
the type of the captured unit. It is conditional on the Can-I enquiry: the
booklet does not require every capture to be labelled “by a pawn” or “by a
piece”. An announcement without “with Can-I” therefore does **not** establish
that the capturer was a non-pawn; it could also be an unqueried pawn capture.

On a physical board, a player removes a captured own piece and may put an
arbitrary opponent piece on that square as a reminder. When told that they
have captured an opponent’s unit, they remove one opponent marker from their
board. These markers help track the remaining material; their chosen piece
types do not reveal the opponent’s actual pieces.

## Check announcements

The referee always announces check, using the following wording:

| Dutch announcement | Meaning |
| --- | --- |
| Horizontaal schaak | Horizontal check, along a rank |
| Vertikaal schaak | Vertical check, along a file |
| Schaak op de lange diagonaal | Check on the long diagonal |
| Schaak op de korte diagonaal | Check on the short diagonal |
| Schaak | Knight check |

The booklet says that whether a diagonal is short or long is measured from
the checked king. It does not give a separate announcement for double check.

## Our assumptions for online play

The 1983 BSG page is our primary source. We have not found a complete written ruleset that settles every referee call. These are Kriegspiel.org’s assumptions for the online game. We would welcome evidence of how clubs actually played.

- **First opportunity.** Neither player can try a pawn capture before the first notice. As soon as the player to move has a legal pawn capture, both players hear “White can capture with a pawn” or “Black can capture with a pawn”. This happens once per game and counts as a positive Can-I for that turn. The referee gives no square or count. The mover can try a pawn capture immediately or choose another move.
- **Later enquiries.** On later turns the mover may try a pawn capture without asking, or ask “Can-I?” once. Both players hear the question and answer. After “Yes”, the mover may try any move. After “No”, pawn captures are unavailable for the rest of that turn, including en passant and capture promotions. Pawn advances and moves by other pieces, including captures, remain available. The first legal move proposed is played.
- **Captures.** A positive answer, automatic or requested, applies until that player completes the turn. If a pawn makes the capture, both players hear “with Can-I” and the capture square. Every other capture gives only the square. For en passant, announce the square where the captured pawn stood. For example, after a white pawn on e5 captures en passant on d6, announce d5. En passant counts as a legal pawn capture for Can-I.
- **Illegal attempts.** Both players hear “Illegal move”. The attempted move and its squares are visible only to the mover, who tries again on the same turn.
- **Checks and other calls.** We say “Knight check” for the booklet’s *schaak*. For double check we announce both directions. Castling and promotion are silent, and any resulting capture or check is announced. Checkmate wins, stalemate is a draw, and the platform’s standard draw rules apply.

If you have a complete set of Dutch / Can-I rules, or a source that corrects one of these assumptions, please email [any@kriegspiel.org](mailto:any@kriegspiel.org). We’ll promptly update the published rules and the online referee when the evidence clarifies a convention.

## Relationship to the earlier Dutch problem note

Our earlier page relied on Henk Swart’s problem reproduced in Paolo
Ciancarini’s [La Scacchiera Invisibile](https://www.cs.unibo.it/~paolo.ciancarini/wwwpages/chesssite/kriegspiel/scacchierainvisibile.pdf),
version 0.9, 11 May 2004. In that account, Dutch rules distinguish a capture
made by a pawn from one made by a piece. The example is discussed in
[Diagram 7.6 of our problem collection](/blog/la-scacchiera-invisibile-problems).

The BSG booklet supplies a direct club rule source and a more specific,
conditional “with Can-I” announcement. We follow its wording here rather than
assuming that the broader problem description applies to every BSG capture.
This documents the BSG tradition; it does not establish that every Dutch club
used identical conventions.
