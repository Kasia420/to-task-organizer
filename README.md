# TO – Task Organizer

Your tasks, university, work and messages in one calm place. Everything stays on your computer.

**Download:** [kasia420.github.io/to](https://kasia420.github.io/to/) · or the files in [Releases](https://github.com/Kasia420/to-task-organizer/releases/latest)
(Mac: Intel and Apple silicon, macOS 11+ · Windows 10+, 64-bit)

## What it does
- **Today, in order:** type tasks the way you think (“essay fri 18:00 #uni !”); the most urgent comes first, with the reason; a timeline for every day; smart lists; ⌘K finds anything.
- **University and projects:** Moodle deadlines and messages, a page per project with its files, an automatic brief, PDF slides presented inside the app.
- **Your own files:** add PDFs, documents and pictures to projects and to Work → Documents; remove them to the Trash.
- **Connect your apps:** a step-by-step tutorial for each – the Assistant model, Moodle (browser or username sign-in), Gmail (app password), job alerts read from Gmail with a simple list of your applications, and calendars from any private .ics link (Google, Outlook, iCloud, university timetables). Pick what you want at first run; each lands on Today as a task and ticks itself off once it works.
- **Assistant:** a free local model (Ollama) or a free Gemini key – or your own Claude or ChatGPT key. Same tools for every model, every change with Undo.
- **Looks:** liquid glass, day and night, two palettes, three typefaces, English, Polish and Ukrainian, a first-run setup and a short tour.

## Privacy by design
- TO only **reads** the apps you connect; it never writes, sends or deletes anything in them.
- There is **no TO server and no analytics**. Nothing about you is sent to the makers of TO.
- Keys and passwords are **encrypted in your computer’s keychain**, never in plain text or in a backup file.
- Every app can be **disconnected and wiped** in one click (Settings → Apps).

## First time you open it
- **Mac:** the app is free and not signed with a paid Apple certificate. Right-click TO → Open → Open (or System Settings → Privacy & Security → Open Anyway).
- **Windows:** if “Windows protected your PC” appears, click More info → Run anyway.

## Build from source
```bash
npm install
npm start            # run
npm run dist:mac     # universal .dmg
npm run dist:win     # Windows installer
```

## Credits
Designed and directed by **Katarzyna Frąckowiak**; built with AI tools (Claude Code).
Pictures: butterfly wings and horse coats from Wikimedia Commons (CC BY, CC BY-SA, CC0 – authors in `web/textures/CREDITS.md`); stone textures from Poly Haven (CC0). PDF slides: pdf.js by Mozilla (Apache 2.0). Electron (MIT).
