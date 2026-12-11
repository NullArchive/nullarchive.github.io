# Krillion (GitHub Pages)

The krillion.ca frontend on GitHub Pages, with multiplayer through a Cloudflare Worker.

- **Single-player** has no game server: `api-shim.js` answers the app's `/api/...` requests in
  the browser and keeps progress in local storage. Each daily dive is 7 random prompts; finish
  one and **Begin descent** starts a new one.
- **Prompts** are in `prompts/`: `index.json` lists 824 prompts, and each prompt's answers are
  in `prompts/<id>.json` (about 537,000 answers in all), loaded only when that prompt is played.
  Answers are checked in the browser, so they're readable in those files.
- **Multiplayer** (host a party, join by code, quick play) runs on the Worker at
  krillion.veryamgryboi.workers.dev; `api-shim.js` sends `/api/party/...` and the party
  WebSocket there.
- Not available: community dives, archive days, leaderboards and creating dives.
- `404.html` is a copy of `index.html` so links like `/daily` work on GitHub Pages.

## Data

The prompts and answers are Krillion's own official answer data, as published by its
reveal pages, collected in [Microhx/krillion-answers](https://github.com/Microhx/krillion-answers)
(rows marked `source: official`). Krillion's owner published this copy. Prompts on adult
topics and answers containing profanity were removed, and prompts with fewer than 25 or
more than 6,000 answers were left out. Rebuild with `tools/build_public_prompts.py` in the
krillion-worker repo.

## Credits

- **Font:** [VT323](https://fonts.google.com/specimen/VT323), SIL Open Font License 1.1
  (`fonts/OFL.txt`).
