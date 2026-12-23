# One More Storey
## Build sprint 01  /  Windows  /  Start here

Extract this zip **once** into `C:\Development\Projects\one_more_storey\docs\sprints`. The archive already contains its own folder. Open `C:\Development\Projects\one_more_storey` as the coding agent’s workspace. Paste the single instruction below into the agent. It installs its own project instructions.

### Launch prompt

```text
Build One More Storey from scratch in this repository. Read docs/sprints/One-More-Storey-Sprint/RUN.md now and execute it in full, including installing and rereading both root instructions. Treat the supplied design kit and concept book as your design references. Implement, run and test the whole persistent app. Generate every production SVG, render the real app, inspect each reference comparison visually, fix discrepancies and repeat. Continue through the release checks and handover without stopping for milestones. Keep a restartable record of evidence. Leave production deployment to me.
```

### If the session ends

Resume in the same workspace with the instruction below. All remaining prompts live inside the sprint and can also be used for focused reruns.

```text
Resume One More Storey. Read AGENTS.md, GEMINI.md and docs/sprints/One-More-Storey-Sprint/RESUME.md. Reconcile the saved evidence with the actual checkout. Complete every unfinished or invalidated part of RUN.md, including all SVGs and the visual review, then rerun final verification. Do not reset existing work.
```

### Expected layout

| File relative to the repo | Role |
| --- | --- |
| `docs/sprints/One-More-Storey-Sprint/RUN.md` | Master agent prompt |
| `docs/sprints/One-More-Storey-Sprint/root/` | Source of the two files the agent moves to the repository root |
| `docs/sprints/One-More-Storey-Sprint/design/` | Full design kit and the original clickable concept book |
| `docs/sprints/One-More-Storey-Sprint/contracts/` | Balance examples, vector inventory, screenshots and reference mapping |
| `docs/sprints/One-More-Storey-Sprint/tools/` | Offline setup, integrity check and comparison gallery |
| `docs/sprints/One-More-Storey-Sprint/briefs/` | Engineering, art generation, QA and release prompts |
| `docs/sprints/One-More-Storey-Sprint/history/` | Earlier exploration, excluded from implementation |
| `AGENTS.md`, `GEMINI.md`, `package.json`, `src/` | Expected at the repo root after startup and scaffolding |

The agent needs a writable checkout, development tooling and a way to view local images. A supported Node.js installation runs the supplied helpers without a package install. Browser, database and app dependencies are set up by the agent. No cloud credentials belong in this folder. The app should work locally before you configure Vercel. The production host and family credentials remain under your control.
