# senja-cermin-01

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/dikafebrianyanto-a11y/senja-cermin-01/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/dikafebrianyanto-a11y/senja-cermin-01/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

**Senja Cermin** — a campaign spot-the-difference voyage across eight dusk
scenes of an Indonesian archipelago: a lantern market, a boat harbor, a lamp
garden, a little station, a coffee stall, a lighthouse, rice terraces, and a
kite festival. Each scene is a pair of near-identical hand-painted canvas
pictures with 6–9 differences to find before the light runs out.

## How it plays

- **Campaign progression** — eight stops unlock one by one on the voyage map,
  each graded 1–3 stars (S/A/B-style grades) with a persistent save.
- **Economy** — every find pays coins (more on a combo streak); scene clears
  pay a reward plus star and time bonuses.
- **Travel shop** — four upgrade tracks, three levels each: extra time,
  mistake shields, cheaper hints, and a wider marking radius / magnifier.
- **Tools** — paid hint pulses, a magnifying lens that follows the mouse,
  found-difference chips naming each change, a travel log, and chime sounds.
- **Controls** — click either picture to mark; arrow keys move a reticle and
  Enter marks; `H` hint, `Z` magnifier, `M` map, `1`–`8` jump to a scene.
- Wrong clicks cost 8 seconds and break the combo, unless a shield absorbs
  them. 56 differences in total, all painted from code — no image assets,
  no network, static files only.

## Run it

```sh
node serve.ts        # then open http://localhost:8080
```

Or open `game/index.html` in any desktop browser. The hand-in program is
`main.ts`: it copies `game/` and `screenshots/` to the output directory and
writes `dossier.json` with the kit's `buildDossier`.

## Layout

- `game/index.html` + `game/style.css` — the page and dusk interface
- `game/src/art.js` — the painter's toolbox (sky, stalls, boats, lanterns…)
- `game/src/scenes.js` — the eight scenes and their named differences
- `game/src/game.js` — campaign engine, shop, timer, markers, overlays
- `screenshots/` — four renders of the game itself
- `vendor/makefun-game.ts` — the kit library, unchanged

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
