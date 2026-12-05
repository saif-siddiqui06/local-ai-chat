# 🤖 Local AI Chat

**Chat with an AI that runs entirely on your own laptop, with no internet, no account and no install.**

Open the app in your browser, download a model once from the built-in **📦 Models** section, and from then on everything runs offline on your computer. Nothing you type ever leaves your device.

Already use **Ollama, LM Studio, llama.cpp or Jan**? The app finds those automatically too.

**[▶ Try it online](https://saif-siddiqui06.github.io/local-ai-chat/)** · **[⬇ Download ZIP (for offline use)](https://github.com/saif-siddiqui06/local-ai-chat/archive/refs/heads/main.zip)** · [MIT License](LICENSE)

![Local AI Chat screenshot](docs/screenshot.png)

---

## Get started in 3 steps

1. **[Download the ZIP](https://github.com/saif-siddiqui06/local-ai-chat/archive/refs/heads/main.zip)** and extract it anywhere.
2. **Open `index.html`** in **Chrome or Edge**: just double-click it.
3. Click **⬇ Download Llama 3.2 1B** (about 0.7 GB, one time) and start chatting.

That's it. Next time you open `index.html`, the model is already there, **even with Wi-Fi turned off**.

![The Models section: download a model once, then chat offline](docs/models.png)

> **Requirements:** Chrome or Edge 113+ on a laptop or desktop with a graphics chip that supports WebGPU. Almost every computer from the last ~6 years qualifies, including Intel, AMD, NVIDIA and Apple Silicon. About 1–3 GB of free disk space per model.

## Features

- **📦 Built-in model downloads.** Pick from a curated list (Llama 3.2, Qwen 2.5/3, Gemma 3, Phi 3.5, SmolLM2…) or 100+ more. You see download progress and storage used, and can delete a model with one click. Models run on your GPU with [WebLLM](https://github.com/mlc-ai/web-llm) and WebGPU.
- **✈ Works offline.** After a model is downloaded, the app needs no internet at all.
- **🔌 Also connects to local AI apps.** It automatically detects Ollama, LM Studio, llama.cpp, Jan, any OpenAI-compatible server, and Chrome's built-in Gemini Nano. You can download and delete Ollama models from the same Models section.
- **🧵 Threads.** Separate conversations, each with its own ID. Rename, delete, search, and link to a chat with `#thread=<id>`.
- **🧠 Long-term memory.** Facts about you ("I'm learning Flask") are remembered across all threads, either picked up automatically or saved with `/remember …`. You can view and delete everything in memory.
- **💬 Chat history.** Saved automatically on your computer and still there after closing the tab, restarting or going offline. Long chats are trimmed automatically to fit the model.
- **📁 Automatic backup to a folder.** Pick a folder once (e.g. *Documents*), and all chats and memory are saved to `local-ai-chat-backup.json` there after every message. No cloud, and it survives even clearing browser data. Restore with one click. *(Chrome / Edge)*
- **🙋 The AI knows the app.** It's told how the app stores and backs up your chats, so it answers questions about the app correctly instead of guessing.
- **✨ A good chat experience.** Replies stream in as they're written. It renders Markdown, code blocks have a copy button, there's a Stop button, and reasoning models show their "thinking" in a collapsible block.
- **💾 Backup.** Export and import all chats and memory as one JSON file.
- **No build step.** Plain HTML and JavaScript you can read and change.

## Which model should I pick?

| Model | Download | Good for |
|---|---|---|
| **Llama 3.2 1B** ⭐ | ≈0.7 GB | Best starting point: fast, decent answers |
| Qwen 2.5 0.5B / SmolLM2 360M | ≈0.3 GB | Older or low-memory computers |
| Qwen 2.5 Coder 1.5B | ≈0.9 GB | Programming questions |
| Qwen 3 1.7B | ≈1.0 GB | Shows step-by-step reasoning |
| Llama 3.2 3B / Qwen 2.5 3B | ≈1.8 GB | Better quality, needs a stronger GPU |
| Phi 3.5 mini | ≈2.2 GB | Best quality in the list, needs a good GPU |

Small models are fast and private but less knowledgeable than ChatGPT-class models. For bigger models (7B+), use [Ollama](https://ollama.com) (see below).

## Other ways to run models (optional)

The app scans these on startup and lists their models in the dropdown:

| App | Setup | Default address |
|---|---|---|
| **[Ollama](https://ollama.com/download)** | Install, then download models from **📦 Models** or with `ollama pull llama3.2` | `http://localhost:11434` |
| **[LM Studio](https://lmstudio.ai)** | Developer tab → **Start Server** → turn on **Enable CORS** | `http://localhost:1234/v1` |
| **[llama.cpp](https://github.com/ggml-org/llama.cpp)** | `llama-server -m model.gguf --port 8080` | `http://localhost:8080/v1` |
| **[Jan](https://jan.ai)** | Settings → **Local API Server** → Start | `http://localhost:1337/v1` |
| **Chrome Gemini Nano** | `chrome://flags` → enable **Prompt API for Gemini Nano** → relaunch | built into Chrome |
| **Anything else** | **⚙ Settings → Backends** → add any OpenAI-compatible URL (API keys supported) | — |

**Using Ollama?** Ollama refuses requests from pages opened as a file. Start the app with **`start.bat`** (Windows) or **`./start.sh`** (macOS/Linux) instead. These open it at `http://localhost:8765` using Python, and work offline too.

To use Ollama with the online version, allow the site once and then restart Ollama:

| OS | Command |
|---|---|
| Windows | `setx OLLAMA_ORIGINS "https://saif-siddiqui06.github.io"` |
| macOS | `launchctl setenv OLLAMA_ORIGINS "https://saif-siddiqui06.github.io"` |
| Linux | `sudo systemctl edit ollama` → `Environment="OLLAMA_ORIGINS=https://saif-siddiqui06.github.io"` → restart |

## How it works

```
┌──────────────────────── your browser ────────────────────────┐
│ index.html — threads, memory, history (localStorage)         │
│      │                                                       │
│      ├─► WebLLM + WebGPU ─► model saved in browser storage   │  ← offline
│      ├─► Chrome Gemini Nano (built in)                       │  ← offline
│      └─► http://localhost ─► Ollama / LM Studio / llama.cpp  │  ← offline, separate app
└──────────────────────────────────────────────────────────────┘
```

- Each message sends the system prompt, your long-term memory, as much recent history as fits the model's context window, and your new message.
- In-browser models are stored in the browser's own storage: IndexedDB when you open the file, the Cache API on a website. The app asks the browser to keep them permanently, so they aren't cleaned up automatically.
- **Where are my chats?** They're saved automatically in the browser's local storage on your computer, and stay there after closing the tab or browser, restarting or going offline. They're only removed if you clear the browser's site data or use an incognito window. For a copy on disk, turn on **⚙ Settings → Backup to a folder**. After Chrome restarts, it may ask you once to allow writing to the folder again; click **Backup paused → resume** in the sidebar.
- **Your data belongs to the browser and the address you used.** The downloaded `index.html`, `localhost:8765` and the online version each keep their own chats and models. Use **Export / Import** to move chats between them.

## Privacy

- No analytics, cookies or tracking. With in-browser models the app makes **no network requests at all** after the model download.
- Model downloads come straight from Hugging Face and GitHub (the WebLLM model files) and are saved locally.
- Model output is HTML-escaped before display, so a model can't inject code into the page.
- API keys (only needed for cloud backends) stay in your browser's storage and are never exported.

## Troubleshooting

| Problem | Fix |
|---|---|
| "This browser doesn't support WebGPU" | Use Chrome or Edge 113+ on a desktop or laptop and update your graphics driver. Firefox and Safari support is still limited. You can still use Ollama. |
| Download stopped or failed | Check your connection and click Download again. Finished parts are kept. |
| "Graphics card ran out of memory" | Pick a smaller model (Llama 3.2 1B, Qwen 2.5 0.5B). Close other GPU-heavy tabs and apps. |
| Replies are slow | Smaller models are faster. The first reply after opening the app also includes loading the model into memory. |
| Ollama / LM Studio not detected | See [Other ways to run models](#other-ways-to-run-models-optional): use `start.bat` / `start.sh` for Ollama, and turn on CORS in LM Studio. Then press **↻**. |
| My chats or models are gone | Open the app the same way as before (same file or address, same browser). If you cleared browsing data, choose your backup folder again in **⚙ Settings → Backup to a folder**, and the app offers to restore your chats. |
| Sidebar says "Backup paused" | The browser needs permission again to write to your folder (normal after a restart). Click it and choose **Allow**; Chrome's *Allow on every visit* avoids asking again. |

## Project structure

```
local-ai-chat/
├── index.html                 # the whole app (UI, model engines, storage)
├── vendor/web-llm.js          # WebLLM engine bundle (Apache-2.0), runs models in the browser
├── vendor/THIRD_PARTY_LICENSES.txt
├── start.bat / start.sh       # optional: serve on localhost (needed for Ollama)
├── docs/screenshot.png
├── LICENSE
└── README.md
```

## Contributing

Issues and pull requests are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Credits & license

- [WebLLM](https://github.com/mlc-ai/web-llm) by the MLC team (Apache-2.0) runs the in-browser models. The model weights are published by their creators (Meta, Alibaba Qwen, Google, Microsoft, Hugging Face) under their own licenses.
- Local AI Chat is [MIT](LICENSE) © 2026 Saif Siddiqui.
