# Spawn Garage — Spawn 7
Official landing page and Garage TV companion for Spawn Garage by Goose Games.

- Public link: https://garage.goosegames.dev/
- GitHub Pages origin: https://nascarjake.github.io/spawn-garage-site/
- Game: https://www.spawn.co/@theflying314/spawn-garage
- Local preview: `python3 -m http.server 8000` in this directory.

GitHub Pages deploys from `main` at the repository root. Keep `.nojekyll` and relative local URLs. The hero trailer uses the same immutable MP4 URL as GooseGames' Spawn Garage catalog entry; click or tap anywhere on its poster to play inline rather than preloading a large file. Garage TV uses 20 official narrated MP4s matching the game’s catalog, including the Workshop reporting lesson in slot 04. Four topic tabs and questions appear inside the TV screen; selecting a question replaces the menu with that movie, which plays inline. Browse lessons returns to the TV menu. The menu loads no video and shareable lesson links open paused. One selected movie at a time. Lesson links use `#garage-tv-01` through `#garage-tv-20`. All 20 English WebVTT tracks (248 cues) were generated from the actual supplied MP4 narration, then text-checked and corrected against the pictured product terminology and verified for non-overlapping timings. A complete listening review has not been performed. Keep captions optional and accurately labeled; do not invent captions or substitute music.
