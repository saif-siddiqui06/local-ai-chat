# 🤖 Local AI Chat

**A private chat app for AI models that run on your own computer.** Open it and it finds your local models automatically: Ollama, LM Studio, llama.cpp, Jan, any OpenAI-compatible server, or Chrome's built-in Gemini Nano.

It's one HTML file with no account, no backend server, no build step and no tracking. Your conversations stay on your machine.

**[▶ Open the app](https://saif-siddiqui06.github.io/local-ai-chat/)** · **[⬇ Download ZIP](https://github.com/saif-siddiqui06/local-ai-chat/archive/refs/heads/main.zip)** · [MIT License](LICENSE)

![Local AI Chat screenshot](docs/screenshot.png)

---

## Features

- **Finds models automatically.** It scans the usual local ports when it opens and lists every chat model it finds, grouped by backend. Switch models at any time, even in the middle of a conversation.
- **Threads.** Keep separate conversations, each with its own thread ID. You can rename, delete and search them, and link to one with `#thread=<id>`.
- **Long-term memory.** Facts about you are shared with every thread. Auto-memory picks them up from what you say ("I'm learning Flask"), or you can add them with `/remember …`. Everything in memory can be viewed and deleted.
- **Chat history.** All threads are saved in your browser and still there after a restart. Long chats are trimmed automatically to fit the model's context window, but the full history stays saved.
- **A good chat experience.** Replies stream in as they're written. It renders Markdown, code blocks have a copy button, there's a Stop button, and reasoning models (DeepSeek-R1, Qwen3…) show their "thinking" in a collapsible block.
- **Backup and restore.** Export everything to a JSON file and import it on another browser or computer. API keys are never included in exports.
- **Zero dependencies.** One `index.html` file. Host it anywhere, or just open it.

## Quick start

### Step 1: Get a model (pick one)

| Option | What to do |
|---|---|
| **[Ollama](https://ollama.com/download)** (easiest) | Install it, then run `ollama pull llama3.2` in a terminal. Also good: `gemma3:4b`, `qwen3:4b`. |
| **[LM Studio](https://lmstudio.ai)** | Download a model in the app → **Developer** tab → **Start Server** → turn on **Enable CORS**. |
| **[llama.cpp](https://github.com/ggml-org/llama.cpp)** | `llama-server -m your-model.gguf --port 8080` |
| **[Jan](https://jan.ai)** | Settings → **Local API Server** → Start. |
| **Chrome's Gemini Nano** | Desktop Chrome only, nothing to install: open `chrome://flags`, enable **Prompt API for Gemini Nano**, relaunch. Small and fast, but much less capable. |

### Step 2: Open the app (pick one)

**A. Run it locally (recommended)**

1. [Download the ZIP](https://github.com/saif-siddiqui06/local-ai-chat/archive/refs/heads/main.zip) and extract it.
2. **Windows:** double-click `start.bat`. **macOS / Linux:** run `./start.sh` in a terminal.
3. Your browser opens `http://localhost:8765`, and the app connects to your model by itself.

This needs [Python 3](https://www.python.org/downloads/), which is used only as a tiny local web server. It works fully offline and needs no Ollama configuration.

**B. Use the online version**

Open **https://saif-siddiqui06.github.io/local-ai-chat/**. The page is served by GitHub, but your chats and the model still run on **your** computer.

Ollama only accepts requests from websites you allow, so allow this one **once**, then quit and restart Ollama:

| OS | Command |
|---|---|
| Windows | `setx OLLAMA_ORIGINS "https://saif-siddiqui06.github.io"` |
| macOS | `launchctl setenv OLLAMA_ORIGINS "https://saif-siddiqui06.github.io"` (repeat after a reboot) |
| Linux (systemd) | `sudo systemctl edit ollama` → add `Environment="OLLAMA_ORIGINS=https://saif-siddiqui06.github.io"` under `[Service]` → `sudo systemctl restart ollama` |

Chrome may ask whether this site can **access apps on your device**. Click **Allow**, because that's how the page reaches your local model.

**C. Open `index.html` directly**

This works with LM Studio, llama.cpp, Jan (with CORS on) and Gemini Nano. Ollama rejects pages opened as files, so use option A for Ollama.

## Supported backends

| Backend | Default address the app scans | API |
|---|---|---|
| Ollama | `http://localhost:11434` | Ollama native (`/api/chat`) |
| LM Studio | `http://localhost:1234/v1` | OpenAI-compatible |
| llama.cpp / LocalAI | `http://localhost:8080/v1` | OpenAI-compatible |
| Jan | `http://localhost:1337/v1` | OpenAI-compatible |
| Chrome Gemini Nano | built into the browser | Prompt API (`LanguageModel`) |
| Anything else | add it in **⚙ Settings → Backends** | OpenAI-compatible: vLLM, text-generation-webui, Groq, OpenRouter, OpenAI… (API key supported) |

Embedding, reranking and speech models are hidden from the model list automatically.

## How it works

```
 ┌─────────────── your browser ────────────────┐        ┌──── your computer ────┐
 │ index.html                                  │  HTTP  │ Ollama / LM Studio /  │
 │  • threads, history, memory → localStorage  │ ─────► │ llama.cpp / Jan …     │
 │  • builds prompt: system + memory + history │ ◄───── │ (the actual model)    │
 └─────────────────────────────────────────────┘ stream └───────────────────────┘
```

- **Each message** sends the system prompt, your long-term memory, as much recent thread history as fits (*History sent per message* in Settings, 20,000 characters by default), and your new message.
- **Ollama** gets `num_ctx` = 8192 by default, so longer chats aren't cut off silently. You can change this in Settings.
- **Gemini Nano** keeps a live session per thread. The header meter shows how much of its context window is used.
- **Auto-memory**: after each reply, the same model gets a short background prompt asking it to extract lasting facts about you as JSON. Small models sometimes save the wrong thing. Fix it in **🧠 Memory**, or turn auto-memory off in Settings.
- **Where data lives:** chats are stored in the browser's `localStorage` for the address you opened the app from. The online version, `localhost:8765` and the file version each keep **separate** chats. Use **Export / Import** to move them.

## Privacy & security

- No analytics, no cookies, no third-party scripts. The only network requests go to the backends you configure.
- Model output is HTML-escaped before rendering, so a model can't inject scripts into the page.
- API keys for cloud backends are stored in `localStorage` on your device. Don't save keys on a shared computer. Keys are never included in exports.
- `start.bat` / `start.sh` serve the folder only on `127.0.0.1`, so other devices on your network can't open it.

## Troubleshooting

| Problem | Fix |
|---|---|
| "No model found" | Make sure your backend is running and has at least one model downloaded, then press **↻**. Click **?** in the app for setup steps that match how you opened it. |
| Ollama is running but not detected | You opened the online version without setting `OLLAMA_ORIGINS` (see above), or opened `index.html` as a file. Use `start.bat` / `start.sh`. |
| LM Studio not detected | Turn on **Enable CORS** in the Developer tab and make sure the server is started. |
| Server on a different port or machine | Add or edit it in **⚙ Settings → Backends**. |
| Replies are slow | Try a smaller model (1–4B parameters), or close other heavy apps. Speed depends on your CPU, GPU and RAM. |
| Gemini Nano "not supported" | Chrome only offers it on desktop computers with enough RAM, GPU and free disk space. Details are at `chrome://on-device-internals`. |
| Chats disappeared | Chats belong to the address and browser you used, so open the app the same way as before. Clearing browsing data deletes them; export regularly. |

## Project structure

```
local-ai-chat/
├── index.html      # the whole app: UI, backend connectors, storage
├── start.bat       # Windows: local server + open browser
├── start.sh        # macOS/Linux: local server + open browser
├── docs/
│   └── screenshot.png
├── LICENSE
└── README.md
```

## Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md). Ideas: a light theme, a mobile sidebar, image input for vision models, model parameter presets, and translations.

## License

[MIT](LICENSE) © 2026 Saif Siddiqui
