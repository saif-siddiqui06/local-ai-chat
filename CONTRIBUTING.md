# Contributing to Local AI Chat

Thanks for helping out! The project keeps one rule above all: the app must work by **opening `index.html` straight from disk, offline, with no build step**. All app code lives in `index.html`; the only bundled dependency is the WebLLM engine in `vendor/` (see [vendor/README.md](vendor/README.md) for how to update it). Don't load anything from a CDN.

## Run it while developing

```sh
./start.sh          # macOS / Linux
start.bat           # Windows
# or: python -m http.server 8765 --bind 127.0.0.1
```

Then open <http://localhost:8765>. Reload the page after each change.

You'll need at least one backend to test against. The quickest is Ollama with a small model:

```sh
ollama pull llama3.2:1b
```

## Before opening a pull request

Please check by hand:

- [ ] Opening `index.html` directly (file://): **📦 Models** downloads a small model (e.g. SmolLM2 360M), chat works, and after turning Wi-Fi off and reloading it still works.
- [ ] Models are detected, and **↻** rescans after a backend starts or stops.
- [ ] Sending, streaming and **Stop** work on Ollama **and** an OpenAI-compatible server (LM Studio or llama.cpp).
- [ ] Threads: create, switch, rename, delete, search; the page reload keeps everything.
- [ ] Memory: `/remember …`, auto-memory, and deleting a fact.
- [ ] Export, then Import, restores chats.
- [ ] Phone layout: in DevTools device mode (or on a real phone), **☰** opens and closes the sidebar, dialogs fit the screen, and nothing scrolls sideways.
- [ ] Installed app: over http://localhost:8765, the service worker is active (DevTools → Application), and the page still opens after going offline and reloading.
- [ ] No errors in the browser console, apart from "connection refused" for backends that aren't running.

## Code style

- Plain modern JavaScript (ES2022) and CSS, with no frameworks or CDNs.
- Escape anything that comes from a user or a model before putting it into HTML (use `esc()` / `md()`).
- Keep new settings optional with sensible defaults, and don't break existing `localStorage` data (keys start with `lac.`).
- **When you change `index.html`, `vendor/web-llm.js`, the manifest or the icons, bump `VERSION` in `sw.js`.** Installed copies then pick up the new files. The page itself is loaded network-first, but the other files are served from the cache until the version changes.
- Check new UI at phone width (≤ 760 px) as well as on desktop.

## Reporting bugs

Open an issue with your browser and version, the backend and model you used, what you expected, what happened, and any console errors (F12 → Console).
