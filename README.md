# Lumber Jack

A rewritten, responsive version of the original `LumberJack-main` prototype.

The gameplay rules are unchanged: on every input the bottom branch is chopped,
then the character moves, then the death condition is checked.

## Stack

- [Vite](https://vitejs.dev/) as build tool / dev server (bundling + minify).
- Plain ES modules (no runtime framework needed for a game this small).
- CSS with a fixed logical stage that is uniformly scaled to the viewport, so
  the exact same layout fits phones, tablets and desktops.

## Run

```bash
npm install
npm run dev      # local dev server with hot reload
```

## Build

```bash
npm run build    # outputs a single portable dist/index.html
npm run preview  # serve the build locally
```

The build inlines all JS, CSS and images into one `dist/index.html`, so the
finished game can be opened directly from disk or dropped on any static host.

## Controls

- Keyboard: `ArrowLeft` / `A` and `ArrowRight` / `D`.
- Touch / mouse: tap (or click) the left or right half of the play area.

## Structure

```
index.html                  Markup for the lobby, game screen, HUD and game-over
src/
  main.js                   Wires everything together and switches screens
  game/
    config.js               All tuning values in one place
    Game.js                 Core loop, input, scoring, game-over
    Tree.js                 Log stack (add top / chop bottom)
    Player.js               Jack's side
    Audio.js                Sound effects
  ui/
    Hud.js                  Score / best / tokens / time bar
    GameOverPanel.js        End-of-run overlay
    fitStage.js             Responsive scaling
  styles/                   base / lobby / game CSS
  assets/                   images and audio (from the original project)
```

## Notes

- Menu buttons that were non-functional in the original (multiplayer, shop,
  account, options, in-game menu) are intentionally left without behaviour.
- Score logic, timings and token intervals match the original prototype.
