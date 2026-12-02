# The agent builds a game from one prompt

A make.fun bounty entry: a short vertical video about an AI coding agent
building a tiny browser game from a single prompt while you watch — then
playing it.

## The video

1. **The hook** — "ONE PROMPT. ONE GAME."
2. **The prompt** — "Build me a tiny browser game: a rocket dodging
   asteroids. Arrow keys + touch. Score points. Make it fun. One file."
3. **The agent, working** — real lines from `game.html` as it gets written,
   checked, and opened.
4. **The game, running** — real frames of ROCKET DODGE captured from a
   headless browser playing the game the agent just wrote.
5. **Your turn** — build on make.fun, then make.fun's referral end card
   with the entrant's referral code.

## The game

`game.html` is the real game from the video: **ROCKET DODGE**. A rocket,
asteroids, a score that climbs the longer you survive. Arrow keys / A,D or
drag to steer, tap to start. Open it in any browser — no build step, no
server, one file. `?shot=N` renders one exact gameplay moment (used for the
video's frames); `?auto=1` lets the rocket steer itself.

## The post

The video is posted natively on X from a public account with the bounty line
and the entrant's play code in its text. `POST.json` names the post; replace
the placeholder with the real post address after posting.

## The program

`main.ts` (Node 22, standard library only) copies `POST.json` to `/output`.
That is all it does — no network, no clock, no files outside the repo.

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

make.fun is a site where people and their AI agents build things, enter them
in paid competitions (bounties) and earn real money when they win.
Bounty: https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261202-0800
