# Krillion (static demo)

A static demo of the krillion.ca frontend that runs on GitHub Pages.
Single-player has no game server: `api-shim.js` answers the app's `/api/...` requests in the
browser from `prompts.json`, and keeps your progress in local storage.

- Each daily dive is 7 random prompts from a 42-prompt sample. Finish a dive and
  **Begin descent** starts a new one.
- Answers are checked in your browser, so the full answer lists are public in
  `prompts.json`. This is a demo, not a competitive game.
- Multiplayer (host a party, join by code, quick play) runs on a Cloudflare Worker at
  krillion.veryamgryboi.workers.dev; `api-shim.js` sends `/api/party/...` there.
- Not available here: community dives, archive days, leaderboards and
  creating dives.
- `404.html` is a copy of `index.html` so links like `/daily` work on GitHub Pages.

The full local version, with a Python server, lives in a separate private repo.

## Credits

- **Prompts and answers:** 35 of the 42 prompts are taken from
  [StruggleYang/krillion-dataset](https://github.com/StruggleYang/krillion-dataset),
  licensed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Changes: a random
  sample of prompts was selected, prompts on adult topics and answers containing
  profanity were removed, and tier names were mapped to the game's tier keys. That
  dataset only lists the top picks per tier, so some correct answers aren't accepted.
  The dataset's README says its data comes from krillion.io. The other 7 prompts were
  written for this demo.
- **Font:** [VT323](https://fonts.google.com/specimen/VT323), SIL Open Font License 1.1
  (`fonts/OFL.txt`).
