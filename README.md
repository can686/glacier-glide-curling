# Glacier Glide — Curling

[![make.fun · best-curling-game-20261228-2125](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/can686/glacier-glide-curling/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/can686/glacier-glide-curling/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)


An original, top-down curling game that runs entirely offline in desktop and
mobile browsers from static files. No build step, no dependencies, no network
requests. All artwork is drawn in code on a canvas; all sound effects are
synthesized with WebAudio. Nothing is copied from any commercial game.

## Run it

Open `game/index.html` in any modern desktop or mobile browser — that's it.
The layout adapts to portrait and landscape phones, including safe-area
insets for in-app webviews.

Or verify the bundle from the command line (Node 22+):

```bash
node main.ts
```

## How to play

You are **Red**. The CPU plays Blue (press **M** for local 2-player instead).

| Action | Control |
| --- | --- |
| Aim | Mouse move, or ← / → |
| Charge power | Hold mouse button or **SPACE** (meter sweeps up and down) |
| Throw | Release |
| Set curl (spin) | **Q** / **E** before release |
| Sweep | Hold mouse button or **SPACE** while the stone slides |
| New game | **R** or the on-screen button |
| Pause | **P** or **Esc** |
| Help overlay | **H** |
| 2-player mode | **M** |

### Touch controls

| Action | Touch control |
| --- | --- |
| Aim | Drag on the ice |
| Charge power | Keep holding still after aiming (charging starts after a short pause) |
| Throw | Release |
| Set curl (spin) | Tap or hold **↺ Curl** / **Curl ↻** |
| Sweep | Press and hold the ice while the stone slides |
| Pause / help / restart | Use the large on-screen buttons |
| 2-player / sound | Use the on-screen mode and sound buttons |

Releasing before charging starts only locks in the aim, so you can drag again
to fine-tune it. Sound unlocks on the first touch, as required by mobile
browsers. Portrait mode focuses the camera on the sheet and moves score,
power, and controls into touch bars; landscape keeps the full arena view with
overlay controls.

A dotted line predicts the stone's path, including curl, first contact, and
the struck stone's deflection. The power meter is zoned by weight —
guard ≈30%, draw ≈50%, takeout 70%+. Sweeping warms the ice in front of
the stone (watch the ICE HEAT gauge): it travels farther and curls less —
use it to save a light throw or hold a line. The stone currently counting
is marked **SHOT**. The CPU plays tactically: it guards when sitting shot,
goes for takeouts when behind late in an end, and draws otherwise.

## Rules (simplified real curling)

- A match is **4 ends**. Each end, both sides throw **4 stones** (8 total),
  alternating. The team with the **hammer** throws last.
- Stones that stop short of the **hog line** without hitting anything are
  removed; stones knocked past the **back line** or out of the sheet are out.
- After all 8 stones, the team whose stone is **closest to the button**
  (center of the house) scores **1 point for every stone nearer than the
  opponent's best stone**. If no stone is in the house, it's a blank end.
- The team that was scored upon gets the hammer next end; on a blank end the
  hammer stays where it is.
- Highest total after 4 ends wins. Ties are a draw — hit **R** for a rematch.

Physics includes friction that grips harder as the stone slows, spin-driven
curl that bites late in the slide, elastic stone-on-stone collisions
(takeouts, guards, draws all work), and side-board bounces.

## Files

- `game/index.html` — the whole game (HTML/CSS/JS, single file)
- `main.ts` — Node entry that verifies the bundle and prints instructions
- `screenshots/` — real rendered screenshots of the game
- `LICENSE` — MIT

Demo staging for screenshots: append `?demo=aim`, `?demo=sweep`,
`?demo=house`, or `?demo=score` to the URL to jump into a staged scene.
