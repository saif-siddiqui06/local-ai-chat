<div align="center">

# 🤖 Local AI Chat

**A private AI chat app that runs entirely on your own computer or phone, offline, free, and without installing anything.**

[![Live demo](https://img.shields.io/badge/Live_demo-open_in_browser-5b7cf0)](https://saif-siddiqui06.github.io/local-ai-chat/)
[![Download](https://img.shields.io/badge/Download-ZIP-2ea043)](https://github.com/saif-siddiqui06/local-ai-chat/archive/refs/heads/main.zip)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
![No install](https://img.shields.io/badge/install-none-brightgreen)
![Works offline](https://img.shields.io/badge/works-offline-blue)

![Local AI Chat screenshot](docs/screenshot.png)

</div>

## Table of contents

- [About the project](#about-the-project)
- [Features](#features)
- [Quick start (2 minutes)](#quick-start-2-minutes)
- [Requirements](#requirements)
- [Using it on a phone](#using-it-on-a-phone)
- [User guide](#user-guide)
  - [The screen at a glance](#the-screen-at-a-glance)
  - [Downloading and managing models](#downloading-and-managing-models)
  - [Chatting](#chatting)
  - [Threads (separate chats)](#threads-separate-chats)
  - [Long-term memory](#long-term-memory)
  - [Where your chats are saved](#where-your-chats-are-saved)
  - [Automatic backup to a folder](#automatic-backup-to-a-folder)
  - [Export and import](#export-and-import)
  - [Settings](#settings)
- [Choosing a model](#choosing-a-model)
- [Using Ollama, LM Studio and other AI apps](#using-ollama-lm-studio-and-other-ai-apps)
- [Privacy](#privacy)
- [FAQ](#faq)
- [Troubleshooting](#troubleshooting)
- [For developers](#for-developers)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [Credits and license](#credits-and-license)

---

## About the project

Most AI chat apps send everything you type to a company's servers. That needs an internet connection, often an account or a subscription, and it means trusting someone else with your conversations.

**Local AI Chat takes a different approach: the AI model runs on your own computer.**

1. You open the app in your web browser (Chrome or Edge).
2. You download a model once, from inside the app.
3. From then on you can chat with **no internet at all**. Your messages never leave your computer.

There's nothing to install and no account to create. The whole app is a single web page you can download, keep in a folder, and open whenever you like, even on a plane or somewhere without Wi-Fi.

**Who is it for?**

- **Students and learners** who want a free AI helper that works anywhere.
- **Privacy-minded people** who don't want their conversations stored on someone else's servers.
- **Developers** who already run local models (Ollama, LM Studio, llama.cpp, Jan) and want a clean, lightweight chat interface for them.

**How is that possible?** Modern browsers can use your computer's graphics chip through a technology called **WebGPU**. The app uses the open-source [WebLLM](https://github.com/mlc-ai/web-llm) engine to run compact AI models (Llama, Qwen, Gemma, Phi and others) directly inside the browser tab.

---

## Features

| | |
|---|---|
| 📦 **Download models in the app** | Pick from a curated list or 100+ models, with progress, storage usage and one-click delete. |
| ✈️ **Works offline** | After the one-time download, no internet is needed. |
| 🔒 **Private** | No accounts, no servers, no tracking. Everything stays on your computer. |
| 🧵 **Threads** | Keep separate conversations, each with its own ID. Rename, delete and search them. |
| 🧠 **Long-term memory** | The AI remembers facts about you ("I'm learning Python") across all chats. |
| 💬 **Saved chat history** | Chats are kept after closing the tab, restarting the computer or going offline. |
| 📁 **Automatic backup** | Optionally saves all chats to a file in a folder you choose, after every message. |
| 🔌 **Connects to local AI apps** | Automatically detects Ollama, LM Studio, llama.cpp, Jan, any OpenAI-compatible server, and Chrome's built-in Gemini Nano. |
| ✨ **Nice to use** | Answers stream in as they're written. Markdown and code blocks with a copy button, a Stop button, and a collapsible "thinking" view for reasoning models. |
| 💾 **Export / import** | Move all chats and memory between browsers or computers with one file. |
| 📱 **Phone-friendly and installable** | Works on phones with a slide-out menu, and recommends models small enough for your phone. Install it as an app that opens with no internet. |
| 🪶 **Lightweight** | One HTML file plus the engine. No build step, no frameworks, easy to read and modify. |

---

## Quick start (2 minutes)

### Option A: download and use offline (recommended)

1. **[Download the ZIP](https://github.com/saif-siddiqui06/local-ai-chat/archive/refs/heads/main.zip)** and extract (unzip) it to any folder, for example *Documents*.
2. Open the extracted folder and **double-click `index.html`**. It opens in your browser. If it opens in a different browser, right-click → *Open with* → **Google Chrome** or **Microsoft Edge**.
3. On the welcome screen, click **⬇ Download Llama 3.2 1B**. It's about 0.7 GB and downloads only once.
4. When it says the model is ready, type a message and press **Enter**. 🎉

Next time, just double-click `index.html` again. Your model and chats are already there, **with or without internet**.

> 💡 **Tip:** bookmark the page (Ctrl+D) so you can reopen it quickly.

### Option B: use it online

Open **https://saif-siddiqui06.github.io/local-ai-chat/** and follow steps 3–4 above. The page loads from GitHub, but the AI still runs on **your** computer.

To use the online version with no internet, **install it as an app**: click **📲 Install app** at the bottom of the sidebar, or the install icon in Chrome's address bar. The app then opens from your Start menu, Dock or home screen, even offline.

![The Models section: download a model once, then chat offline](docs/models.png)

---

## Requirements

| What | Needed |
|---|---|
| **Browser** | **Google Chrome** or **Microsoft Edge**, version 113 or newer, on a laptop or desktop. On phones, see [Using it on a phone](#using-it-on-a-phone). |
| **Graphics** | A graphics chip with WebGPU support. Almost every computer from the last ~6 years has one: Intel Iris/UHD, AMD Radeon, NVIDIA GeForce, Apple M1/M2/M3/M4. |
| **Memory** | Small models need about 1 GB of graphics memory; larger ones need 2–4 GB. The app shows the requirement for each model. |
| **Disk space** | 0.3–2.2 GB per downloaded model. |
| **Internet** | Only to download a model the first time. |

Firefox and Safari have limited WebGPU support so far. On those browsers the app tells you, and you can still use it with [Ollama](#using-ollama-lm-studio-and-other-ai-apps).

---

## Using it on a phone

The app works on phones too. The AI runs on the phone itself, so it's private and works offline after the download, just like on a computer.

**What you need**

- **Android:** Chrome 121 or newer, on a phone from roughly the last 4 years.
- **iPhone / iPad:** iOS 26 or newer (Safari). Older iOS versions can't run in-browser models.
- About **4 GB of memory (RAM) or more** works best, plus 0.3–1 GB of free storage for a model.

**Set it up**

1. On your phone, open **https://saif-siddiqui06.github.io/local-ai-chat/**.
2. **Install it as an app** so it opens from your home screen and works without internet:
   - **Android (Chrome):** tap **☰ → 📲 Install app**, or the browser menu **⋮ → Install app / Add to Home screen**.
   - **iPhone (Safari):** tap **Share → Add to Home Screen**.
3. Open the app, then tap **⬇ Download …** on the welcome screen. Use Wi-Fi: models are 0.3–0.7 GB.
4. Type a message and tap **Send**. On phones, the Enter key adds a new line.

**Which model?** The app detects that it's on a phone and recommends one based on its memory:

| Phone memory | Recommended model |
|---|---|
| 8 GB or more | Llama 3.2 1B |
| 4–6 GB, or unknown (iPhone) | Qwen 2.5 0.5B |
| Less than 4 GB | SmolLM2 360M |

In **📦 Models**, the smallest models are listed first. Models above ~2 GB are marked **May be too big for a phone**, and the app asks before downloading one. Models your phone's graphics chip can't run at all are marked **Not supported on this device**.

**Good to know**

- Tap **☰** (top left) to open your chats, Models, Memory and Settings.
- Phone models are small: answers are simpler than on a computer, and the phone may get warm during long replies.
- Ollama, LM Studio and similar apps run on computers. On a phone, use the in-browser models.
- Chats and models stay in the phone's browser. Uninstalling the app or clearing the browser's data deletes them, so use **⬇ Export** to keep a copy.

---

## User guide

### The screen at a glance

The **sidebar** on the left holds your chats and tools. On a phone it's hidden: tap **☰** to slide it in. The **top bar** shows the current chat and model. You type at the **bottom**.

| Part | What it does |
|---|---|
| **＋ New chat** | Starts a new, separate conversation (a *thread*). |
| **Search chats** | Finds chats by title or by anything said in them. |
| **Chat list** | Your saved chats, grouped by date. Hover over one to rename ✎ or delete 🗑 it. |
| **💾 Backup status** | Shows whether automatic folder backup is on. Click it to set it up. |
| **📦 Models** | Download, use and delete models. |
| **🧠 Memory** | See and edit what the AI remembers about you. |
| **⚙ Settings** | Behaviour, backup, connected apps and data. |
| **⬇ Export / ⬆ Import** | Save all chats to a file, or load them back. |
| **📲 Install app** | Appears when the browser can install the app. Installed, it opens in its own window and works offline. |
| **thread: …** | The current chat's ID. Click to copy it. |
| **Model menu ▾** | Switch between your downloaded models and any detected AI apps. |
| **↻** | Look for models again, for example after starting Ollama. |
| **?** | Setup help. |

### Downloading and managing models

1. Click **📦 Models** in the sidebar.
2. The green line at the top confirms your browser can run models offline.
3. Click **⬇ Download** next to a model. A progress bar shows the download. You can keep using the app meanwhile.
4. When it finishes, the model is marked **✓ On this computer** and is selected automatically.

In the same window you can:

- Click **Use** to switch to a downloaded model.
- Click **🗑** to delete a model and free disk space. You can download it again any time.
- Tick **Show all available models** to see 100+ more models.
- Check **Browser storage used** at the bottom.

If a download is interrupted, click **Download** again. Parts that already finished are kept.

### Chatting

- Type in the box at the bottom and press **Enter** to send. Press **Shift + Enter** for a new line. On phones and tablets, Enter adds a new line and you tap **Send**.
- Answers appear word by word. Click **Stop** to end an answer early.
- Code blocks have a **Copy** button.
- Some models ("Thinking" models such as Qwen 3) show their reasoning in a collapsible **Thought process** section above the answer.
- Each answer shows which model wrote it and when.
- The first message after opening the app can take a few extra seconds while the model loads into memory.

### Threads (separate chats)

Every conversation is a **thread** with its own history and a unique ID.

- **＋ New chat** starts a fresh thread. The model doesn't see other threads' messages.
- **Rename:** double-click the chat in the sidebar, or the title at the top.
- **Delete:** hover over a chat in the sidebar and click 🗑.
- **Link to a chat:** the address bar ends with `#thread=<id>`. Opening that link reopens the same chat.

### Long-term memory

Memory is a short list of facts about **you** that the AI sees in **every** chat, so you don't have to repeat yourself.

- **Automatic:** when you mention something about yourself ("I'm a student learning Flask"), the AI may save it. A small popup shows *🧠 Remembered: …*.
- **Manual:** type `/remember I prefer short answers` in any chat, or add it in the **🧠 Memory** window.
- **Edit:** open **🧠 Memory** to delete any fact, or click **Clear all**.
- To stop automatic memory, untick **Auto-memory** in **⚙ Settings**.

### Where your chats are saved

Your chats, memory and settings are **saved automatically on your computer** inside the browser. There's no cloud and no account.

| If you… | Your chats |
|---|---|
| Close the tab and open the app again | ✅ Still there |
| Close the browser or restart the computer | ✅ Still there |
| Turn off Wi-Fi | ✅ Still there, and the app keeps working |
| Clear the browser's "cookies and site data" | ❌ Deleted, unless you use [folder backup](#automatic-backup-to-a-folder) |
| Use an Incognito / private window | ❌ Deleted when the window closes |

> ⚠️ Each browser, and each way of opening the app, keeps its own separate chats and models. That means the downloaded `index.html`, the online version, Chrome and Edge are all separate. Always open the app the same way, or use [Export / Import](#export-and-import) to move chats.

### Automatic backup to a folder

For an extra copy of your chats as a real file on your disk:

1. Open **⚙ Settings → Backup to a folder**.
2. Click **📁 Choose backup folder…** and pick a folder, for example *Documents*.
3. Click **Allow** when the browser asks for permission.

From now on, after every message the app saves everything to **`local-ai-chat-backup.json`** in that folder. The sidebar shows *💾 Backed up to "Documents" · 10:42*.

- **Restore:** *Settings → Restore chats from this folder*. If you ever clear your browser data, choose the same folder again and the app offers to restore your chats.
- **After restarting the browser**, it may need your permission again. The sidebar will say **⚠ Backup paused — click to resume**. Click it and choose **Allow on every visit** so it doesn't ask again.
- The app never silently replaces a backup that has chats with an empty one.
- Folder backup works in Chrome and Edge. In other browsers, use Export instead.

### Export and import

- **⬇ Export** downloads a file `local-ai-chat-backup-YYYY-MM-DD.json` with all your chats, memory and settings. API keys are never included.
- **⬆ Import** loads such a file. Chats with the same thread ID are replaced; everything else is kept.

Use these to move your chats to another computer or browser, or to keep extra backups.

### Settings

| Setting | What it does |
|---|---|
| **System prompt** | Instructions for how the AI should behave, e.g. "Always answer in simple English". **Reset to default** restores the original. |
| **Auto-memory** | Lets the AI save facts about you automatically. |
| **Temperature** | Leave blank for the model's default. Lower (0.2) means more focused, higher (1.0) means more creative. |
| **History sent per message** | How much of the conversation is sent to the model each time (default 20,000 characters). In-browser models automatically use less, to fit their memory. |
| **Ollama context window** | How much text Ollama models can consider at once (default 8192 tokens). |
| **Backup to a folder** | See [above](#automatic-backup-to-a-folder). |
| **Backends** | The AI apps the app looks for. Add, edit or turn them off. See [below](#using-ollama-lm-studio-and-other-ai-apps). |
| **Delete all chats & memory** | Removes all chats and memory from this browser. Downloaded models are kept. |

---

## Choosing a model

| Model | Download | Best for |
|---|---|---|
| **Llama 3.2 1B** ⭐ recommended | ≈0.7 GB | The best place to start: fast, with good everyday answers |
| Qwen 2.5 0.5B | ≈0.3 GB | Older or low-memory computers |
| SmolLM2 360M | ≈0.3 GB | Very old computers; basic answers only |
| Gemma 3 1B | ≈0.7 GB | Writing and wording |
| Qwen 2.5 1.5B | ≈0.9 GB | Better reasoning, many languages |
| Qwen 2.5 Coder 1.5B | ≈0.9 GB | Programming help |
| Qwen 3 1.7B | ≈1.0 GB | Shows its step-by-step thinking |
| Llama 3.2 3B / Qwen 2.5 3B | ≈1.8 GB | Noticeably smarter; needs a decent graphics chip |
| Phi 3.5 mini | ≈2.2 GB | Best quality in the list; needs a good graphics chip |

**Good to know:**

- Bigger models give better answers but are slower and need more memory. If replies are slow or you see a memory error, pick a smaller one.
- These compact models are impressive but **not as knowledgeable as ChatGPT, Claude or Gemini**. They can make mistakes, so double-check important facts.
- For much larger models (7B parameters and up) on a powerful computer, use [Ollama](#using-ollama-lm-studio-and-other-ai-apps).

---

## Using Ollama, LM Studio and other AI apps

This part is optional. If you already run AI models with another app, Local AI Chat finds them automatically and lists them in the model menu.

| App | How to set it up | Address the app checks |
|---|---|---|
| **[Ollama](https://ollama.com/download)** | Install it. Download models from **📦 Models → Ollama models**, or run `ollama pull llama3.2` | `http://localhost:11434` |
| **[LM Studio](https://lmstudio.ai)** | Download a model → **Developer** tab → **Start Server** → turn on **Enable CORS** | `http://localhost:1234/v1` |
| **[llama.cpp](https://github.com/ggml-org/llama.cpp)** | `llama-server -m model.gguf --port 8080` | `http://localhost:8080/v1` |
| **[Jan](https://jan.ai)** | Settings → **Local API Server** → Start | `http://localhost:1337/v1` |
| **Chrome Gemini Nano** | Open `chrome://flags` → enable **Prompt API for Gemini Nano** → relaunch Chrome | built into Chrome |
| **Any other server** | **⚙ Settings → Backends → ＋ Add backend**. It works with any OpenAI-compatible URL (vLLM, LocalAI, OpenRouter, Groq, OpenAI…) and supports API keys | — |

After starting one of these apps, click **↻** next to the model menu.

### Ollama needs one extra step

For security, Ollama only accepts requests from pages it trusts. Pick **one** of these:

- **Easiest:** start the app with the included script instead of double-clicking `index.html`. It needs [Python 3](https://www.python.org/downloads/) and opens the app at `http://localhost:8765`, which Ollama trusts.
  - **Windows:** double-click **`start.bat`**.
  - **macOS / Linux:** open a terminal in the folder and run **`./start.sh`**.
- **Online version:** allow the website once, then quit and restart Ollama:

  | OS | Command |
  |---|---|
  | Windows | `setx OLLAMA_ORIGINS "https://saif-siddiqui06.github.io"` |
  | macOS | `launchctl setenv OLLAMA_ORIGINS "https://saif-siddiqui06.github.io"` |
  | Linux | `sudo systemctl edit ollama` → add `Environment="OLLAMA_ORIGINS=https://saif-siddiqui06.github.io"` → `sudo systemctl restart ollama` |

  Chrome may also ask whether the site can **access apps on your device**. Click **Allow**.

---

## Privacy

- **Your conversations never leave your computer** when you use in-browser models or local apps. There are no servers, analytics, cookies or tracking.
- The only internet traffic is **downloading a model**: model files come from Hugging Face and the WebLLM project on GitHub. After that, the app works with the network switched off.
- Chats are stored in your browser's local storage and, if you turn it on, in a backup file in a folder **you** choose.
- API keys (only needed if you connect a cloud service yourself) are stored only in your browser and are never exported.
- Anything the AI writes is shown as plain text, so it can't run code on the page.

---

## FAQ

**Is it really free?**
Yes. The app and the models are free, and there are no limits or subscriptions.

**Does it work without internet?**
Yes. Once a model is downloaded, the downloaded `index.html` works fully offline. The online version needs internet only to load the page.

**Will my chats disappear when I close the tab?**
No. They're saved automatically on your computer. See [Where your chats are saved](#where-your-chats-are-saved).

**How good are the answers?**
Good for everyday questions, explanations, writing help, summaries and simple code. They're less knowledgeable than big cloud AIs and can be wrong, so double-check important facts.

**Why is the first answer slow?**
The model is being loaded into your graphics memory. Later answers are faster.

**Can I use it on my phone?**
Yes, on recent Android phones (Chrome) and on iPhones with iOS 26 or newer. The app recommends a small model that fits your phone, and you can install it to your home screen. See [Using it on a phone](#using-it-on-a-phone).

**Can I install it like a normal app?**
Yes. Open the online version and click **📲 Install app** (or use the browser's install option). It gets its own icon and window, and it opens with no internet.

**Where exactly are the models stored?**
Inside the browser's storage on your disk. Use **📦 Models → 🗑** to delete them. Clearing the browser's site data also removes them.

**Can several people use it on one computer?**
Each browser profile has its own chats and models. Use separate profiles, or separate browsers, for separate people.

---

## Troubleshooting

| Problem | Solution |
|---|---|
| "This browser doesn't support WebGPU" | Use the latest Chrome or Edge on a laptop or desktop, and update your graphics driver. |
| No download button / "no compatible graphics card" | Update your graphics driver. On laptops with two graphics chips, try plugging in the charger. You can still use Ollama instead. |
| Download stopped or failed | Check your internet connection and click **Download** again. Finished parts are kept. |
| "Graphics card ran out of memory" | Choose a smaller model and close other heavy tabs or games. |
| Replies are very slow | Try a smaller model (Llama 3.2 1B or Qwen 2.5 0.5B). Plugging a laptop into power helps too. |
| My chats or models are missing | Open the app the same way and in the same browser as before. If you cleared browser data, restore from your backup folder or an exported file. |
| Sidebar says "Backup paused" | Click it and choose **Allow**. This is normal after restarting the browser. |
| Ollama or LM Studio not found | See [Using Ollama, LM Studio…](#using-ollama-lm-studio-and-other-ai-apps): use `start.bat` / `start.sh` for Ollama, turn on CORS in LM Studio, then click **↻**. |
| On a phone: the page reloads or crashes while loading a model | The model is too big for the phone's memory. Close other apps and pick the recommended or a **Tiny** model. |
| Something else | Press **F12 → Console**, copy any red errors, and [open an issue](https://github.com/saif-siddiqui06/local-ai-chat/issues). |

---

## For developers

### Project structure

```
local-ai-chat/
├── index.html                      # the entire app: UI, storage, backends, model engine glue
├── vendor/
│   ├── web-llm.js                  # WebLLM 0.2.89 bundled as a classic script (works on file://)
│   ├── THIRD_PARTY_LICENSES.txt
│   └── README.md                   # how to rebuild/update the bundle
├── start.bat / start.sh            # serve on http://localhost:8765 (needed for Ollama)
├── manifest.webmanifest            # makes the app installable (PWA)
├── sw.js                           # service worker: keeps the app's files for offline use
├── icons/                          # app icons (SVG + PNG)
├── docs/                           # screenshots
├── CONTRIBUTING.md
└── LICENSE
```

### How it works

```
index.html (in your browser)
 ├─ threads, messages, memory, settings ──► localStorage (+ optional folder backup)
 ├─ each turn: system prompt + app facts + memory + recent history
 ├─ sw.js (http/https only) ──► caches the app's own files so it opens offline
 │
 ├─► WebLLM + WebGPU ──► model weights in IndexedDB / Cache Storage     (offline)
 ├─► Chrome Gemini Nano (Prompt API)                                    (offline)
 └─► fetch http://localhost:… ──► Ollama / LM Studio / llama.cpp / Jan  (offline)
```

- **No build step.** All app code is plain JavaScript in `index.html`. The only dependency is the WebLLM bundle in `vendor/`, loaded as a classic `<script>` because browsers block ES modules on `file://`.
- **Model discovery:** on start-up the app checks the in-browser model registry, every enabled backend (`/api/tags` for Ollama, `/v1/models` for OpenAI-compatible servers) and Chrome's `LanguageModel` API.
- **Context handling:** each request sends as much recent history as fits a character budget, which is tightened automatically for in-browser models with a 4K-token context.
- **Installable app (PWA):** `sw.js` keeps a copy of `index.html`, the WebLLM bundle and the icons. The page is loaded network-first, so updates appear on the next visit; everything else is cache-first. It never touches the models' own caches. It isn't used when opening `index.html` from disk.
- **Phones:** the layout switches below 760 px wide. The app detects phones (`navigator.userAgentData.mobile` or the user agent) and uses `navigator.deviceMemory` to pick the recommended model. Models whose largest GPU buffer exceeds the device's `maxStorageBufferBindingSize` are marked unsupported.
- **Storage keys** start with `lac.` in `localStorage`. The backup folder handle is kept in IndexedDB (`lac-kv`).

### Run locally

```sh
./start.sh            # macOS / Linux
start.bat             # Windows
# or: python -m http.server 8765 --bind 127.0.0.1
```

Then open <http://localhost:8765>, or simply open `index.html` directly. See [CONTRIBUTING.md](CONTRIBUTING.md) for the manual test checklist.

---

## Roadmap

Ideas for future versions. Contributions are welcome!

- [x] Mobile-friendly layout (slide-out sidebar, bottom-sheet dialogs)
- [ ] Light theme
- [ ] Attach images for vision models
- [ ] Attach documents (PDF/TXT) and ask questions about them
- [ ] Voice input and read-aloud
- [x] Installable app (PWA) so the online version also works offline
- [ ] Translations of the interface

---

## Contributing

Bug reports, ideas and pull requests are all welcome.

- Found a problem? [Open an issue](https://github.com/saif-siddiqui06/local-ai-chat/issues) with your browser, computer and the steps to reproduce it.
- Want to help with code? Read [CONTRIBUTING.md](CONTRIBUTING.md) first. The main rule is that the app must keep working by opening `index.html` directly, offline, with no build step.

If you find the project useful, please give it a ⭐. It helps others discover it.

---

## Credits and license

- **[WebLLM](https://github.com/mlc-ai/web-llm)** by the MLC team (Apache-2.0) runs the models inside the browser. Its license is in [`vendor/THIRD_PARTY_LICENSES.txt`](vendor/THIRD_PARTY_LICENSES.txt).
- The **models** are created by Meta (Llama), Alibaba (Qwen), Google (Gemma), Microsoft (Phi) and Hugging Face (SmolLM), and are provided under their own licenses.
- **Local AI Chat** is released under the [MIT License](LICENSE) © 2026 Saif Siddiqui.
