# relib

A workspace where the right information finds you. Write notes with `/` commands. An agent reads them, finds papers, and tells you how each one fits and where it falls short. Neurolib turns each folder into a bubble map of what you have researched. Relib v1, the folder's agent, explains and questions; it never writes your notes.

Built for the Meta Global AI Developer Hackathon (Indie track, theme: Build for Your World).

## What it does

- **Sources panel:** each suggestion shows fit, why it helps and weak points, judged on the paper's abstract. Accept or decline; both change later suggestions.
- **Page types with a role:** notes, research and programming pages. Each sets Relib v1's role (Tutor, Research guide, Code agent). The no-ghostwriting rule applies in every role.
- **Neurolib in every folder:** a brain-style map of the folder's topics, sized by depth. Click to expand, open a source.
- **Editor:** a Lexical editor with `/` commands for lists, callouts, toggles, tables, `/code` cells (Python runs in your browser with Pyodide) and `/math` equations.
- **Stored in your browser:** folders, pages and sources are kept in this browser's IndexedDB (Dexie). There are no accounts and nothing is stored on a server. Clearing site data deletes your notes.

## How the agent works

1. **Extract:** after 3 seconds idle, Muse Spark lists the concepts in your notes.
2. **Search:** OpenAlex and arXiv are queried for each concept, using their official APIs.
3. **Rank:** results are ranked against your notes, then nudged by what you accepted and declined.
4. **Critique:** Muse Spark checks the top results against your notes, using their abstracts, and reports why each helps and its weak points.
5. **Learn:** Accept saves a source to the folder. Decline hides it and pushes similar ones down.

Paper text is treated as data: instructions inside it are never followed. The agent has no tools that send, post or delete.

## Setup

```bash
npm install
cp .env.example .env   # fill in the values; names are explained in the file
npm run spike          # confirms the Meta key works
npm run dev
```

| Variable | Needed for |
|---|---|
| `META_API_KEY` | All AI work. Without it the app runs a keyword stand-in, labelled "not AI" in the UI. |
| `META_API_BASE_URL`, `META_MODEL_SPARK` | Optional; default to `https://api.meta.ai/v1` and `muse-spark-1.3` |
| `META_MODEL_CODE` | Optional model for the code agent; falls back to Muse Spark |
| `OPENALEX_API_KEY`, `OPENALEX_MAILTO` | Optional; paper search works without them on OpenAlex's shared budget |
| `E2B_API_KEY` | Optional; runs compiled languages in an E2B cloud sandbox on programming pages |
| `DEMO_MODE` | `true` switches live AI off for everyone |

Every value is secret and belongs in `.env`, which git ignores.

| Command | What it does |
|---|---|
| `npm run spike` | One chat call and one JSON call to Muse Spark |
| `npm run try:sources -- "market failure economics"` | Prints search results |
| `npm run try:agent` | Runs topics, search and critique on a sample note |
| `npm test` | Unit tests |

## Who spends credit

- With `META_API_KEY` set, every visitor gets live Muse Spark calls. There are no accounts.
- Calls are rate-limited per minute and capped per day: 30 per visitor (by IP address) and 3000 in total. The counts are kept in memory, so they reset when the server restarts and are per server instance.
- The E2B sandbox is capped at 5 minutes per visitor and 300 minutes in total per day, counted the same way.
- `DEMO_MODE=true` turns live calls off for everyone.

## Meta models used

- **Muse Spark** (`muse-spark-1.3`, Meta Model API): topic extraction, fit and gap analysis, Relib v1, Neurolib tree.

All model calls go through `src/lib/model.ts`, on the server only.

## Built during the event

All code in this repository was written during the event, starting from a repository holding only a licence file.

Stack: Next.js, TypeScript, Lexical, Tailwind CSS, react-force-graph-2d, Dexie, Zod, Pyodide, E2B. Paper data comes from [OpenAlex](https://openalex.org) and [arXiv](https://arxiv.org).
