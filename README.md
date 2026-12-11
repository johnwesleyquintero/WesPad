# WesPad

> "If Notepad learned new tricks, forgot its roots, and started charging rent. WesPad keeps the tricks and fires the landlord."

**WesPad is a lightweight, browser-based Markdown editor.** It keeps the writing workflow simple: write in plain text, preview the rendered document, and keep your files portable.

It is built around a few practical ideas:

- **Markdown first.** Your writing stays plain text and remains usable outside WesPad.
- **Local by default.** Drafts and preferences are stored in your browser. Open, save, and export files when you want to keep a copy outside the browser.
- **No account required.** WesPad does not need a hosted account or subscription to use its core editor.
- **AI is optional.** The editor works without an API key. AI tools are an extra feature, not the center of the writing workflow.

![License](https://img.shields.io/badge/license-MIT-blue.svg)

<img width="700" alt="WesPad editor preview" src="https://github.com/user-attachments/assets/59a85d2e-8abd-44e2-802d-ab41e844b53f" />

## What it does

### Write and organize

- **Tabbed documents** — work with multiple documents in one session.
- **Automatic browser saving** — tabs and drafts are saved to browser local storage.
- **Undo and redo** — recover recent edits.
- **Find and replace** — search within the active document.
- **Zen Mode** — hide the surrounding interface for focused writing.
- **Status information** — see cursor position, word count, character count, and estimated reading time.

### Work with Markdown

- **Live preview** — switch between editor, preview, and split view.
- **GitHub Flavored Markdown** — tables, task lists, strikethrough, and other GFM syntax.
- **Code blocks** — syntax highlighting for supported languages.
- **Document formatting** — headings, lists, links, quotes, images, and standard Markdown emphasis.

### Keep files portable

- Open and save local files using the browser's File System Access API where supported.
- Use the browser file picker and download fallback when native file access is unavailable.
- Export the active document as a file.
- Drag and drop supported files into the editor.
- **Print / Save as PDF** — print the rendered Markdown document through the browser's native print dialog, with clean page styling and multi-page output.

### Use it your way

- Light and dark themes.
- Mono, sans-serif, and serif editor fonts.
- Adjustable font size and word wrap.
- Desktop and mobile layouts.
- Installable as a Progressive Web App (PWA) in supported browsers.

## Your files and privacy

WesPad is a browser app, not a cloud document service.

- Drafts, open tabs, and preferences are stored in the browser's local storage.
- Local browser storage is convenient, but it is **not a backup**. Browser data can be cleared or lost. Save or export important documents as Markdown files.
- When available, the File System Access API lets you open and save files directly. Browser support varies; WesPad provides file-picker or download fallbacks.
- The optional AI feature requires your own Google Gemini API key. The key is stored in browser local storage and sent from your browser to Google's API when you use AI tools. It is not sent to a WesPad application server.
- AI features require an internet connection. Offline availability of the app itself depends on the browser having cached the required app resources during an earlier visit.

**Recommended workflow:** keep the Markdown file as the editable source. Create a PDF when you need a convenient copy for reading, sharing, or archiving.

## Optional AI tools

The editor does not require AI. If you choose to use it, WesPad can provide document chat, rewriting, refinement, summarization, and text generation through Google Gemini.

1. Create an API key in [Google AI Studio](https://aistudio.google.com/).
2. Open WesPad Settings and enter the key.
3. Open the AI tools from the sparkle button or command palette.

Treat the API key like a password. It is stored in this browser's local storage; anyone with access to the same browser profile may be able to access it.

## Keyboard shortcuts

| Shortcut | Action |
| --- | --- |
| Ctrl + N | New document |
| Ctrl + O | Open file |
| Ctrl + S | Save / Save As |
| Ctrl + Shift + P | Open command palette |
| Ctrl + F | Find and replace |
| Ctrl + K | Open AI tools |
| Ctrl + Z | Undo |
| Ctrl + Y or Ctrl + Shift + Z | Redo |
| Alt + Z | Toggle Zen Mode |
| Esc | Exit Zen Mode |

Shortcuts may differ on macOS, where the browser or operating system may use the Command key.

## Run locally

### Requirements

- Node.js 18 or later
- npm
- A modern browser

### Setup

~~~bash
git clone https://github.com/johnwesleyquintero/WesPad.git
cd WesPad
npm install
npm run dev
~~~

Open the local URL printed by Vite (usually http://localhost:5173).

### Production build

~~~bash
npm run build
npm run preview
~~~

The production build is written to dist/.

## Built with

- React 18 and TypeScript
- Vite
- Tailwind CSS
- React Markdown and Remark GFM
- React Syntax Highlighter
- Lucide React
- Google GenAI SDK (optional AI tools)

## Contributing

1. Fork the repository.
2. Create a feature branch.
3. Make a focused change.
4. Run the production build and check the affected workflow.
5. Open a pull request with a clear description.

## License

MIT. Own your code, own your text.
