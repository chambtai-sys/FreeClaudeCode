# ⌘ FreeClaudeCode

**A free Claude-Code-style coding agent OS app — using genuinely free routes.**

![FreeClaudeCode running](docs/screenshots/freeclaudecode.png)

> **Honest scope, upfront:** FreeClaudeCode is **not affiliated with Anthropic** and does **not** bypass Claude Code's paywall, steal access, or provide Claude models for free. "Free" here means the agent runs on free routes you control:
>
> - 🖥️ **Ollama** — local models on your machine, free and private
> - 🌐 **OpenRouter free models** — with your own free API key
> - ✨ **Gemini free tier** — with your own free API key
> - 📴 **Demo mode** — offline, no key, works immediately

## Features

- 💬 Chat coding agent with **Plan** (explain only) and **Build** modes
- 📁 File explorer / open project, click files to read them
- ✏️ File edits proposed as **diffs, applied only after your approval**
- ▶️ Terminal commands run only after your approval
- 🔌 Provider settings in the header (provider, your key, model)
- 🗂️ Session history model (`core/session.js`)
- 🔒 Workspace path sandbox — the agent can't escape your project folder

## Install & run

```bash
git clone https://github.com/chambtai-sys/FreeClaudeCode.git
cd FreeClaudeCode
npm install
npm start          # Electron desktop app
npm run demo       # offline demo in your terminal, no key
npm test           # 13 tests
```

### Free routes setup

| Route | Setup |
|---|---|
| Demo | Nothing — works offline |
| Ollama | Install [Ollama](https://ollama.com), `ollama pull llama3.1`, pick Ollama in the app |
| OpenRouter free | Free key at openrouter.ai/keys, paste it in the header, model e.g. `meta-llama/llama-3.3-70b-instruct:free` |
| Gemini free tier | Free key at aistudio.google.com, paste it in the header |

Your keys stay on your machine; they're sent only to the provider you chose.

## Comparison

| | FreeClaudeCode ⌘ | Claude Code |
|---|---|---|
| Price | Free (free routes) | Paid Anthropic plan/API |
| Models | Ollama local, OpenRouter free, Gemini free tier | Claude models |
| Interface | Desktop GUI (Electron) | Terminal CLI |
| Offline | Yes (Ollama/demo) | No |
| Edits/commands | Approval diffs | Approval prompts |
| Affiliation | Independent, MIT | Anthropic |

FreeClaudeCode trades Claude's model quality for zero cost and local/offline options.

## Tests

13/13 pass (`npm test`): providers (mocked fetch), plan/build modes, approval diffs, workspace sandbox, sessions.

## Contributors

[![Contributors](https://contrib.rocks/image?repo=chambtai-sys/FreeClaudeCode)](https://github.com/chambtai-sys/FreeClaudeCode/graphs/contributors)

Made by [Perseu](https://github.com/chambtai-sys) with Pika 🐾 (PawOps).

## License

MIT
