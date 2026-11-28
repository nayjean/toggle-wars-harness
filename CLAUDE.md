# Toggle Wars hackathon: project brief

Hackathon: Flagsmith Experimentation Hackathon (WeMakeDevs), Track 01 "Test Something Real".
Deadline: **Nov 29, 8 PM IST**. Today is Nov 28, so about 36 hours remain. Aim to submit by Nov 29, 4 PM IST.

## Rules for working with me (credits are limited, be efficient)

- I am a beginner at Git, GitHub and deployment. One sentence of "what this does" per command is enough. No lectures.
- Keep replies short. No recaps, no restating this file, no pasting code back that you just wrote.
- Do not explore the repo or the web unless you are blocked. Do not re-read this file or large files.
- Ask me questions in **one batched message** per phase (numbered, answerable in a line each), then wait.
- Write each phase's files in as few tool calls as possible. One smoke test per phase, no extra tests, no refactors, no extra dependencies.
- Before each phase, give me a 3-line plan and wait for "go". If you see a better approach, say so in one sentence and propose the change.
- Keep a `PROGRESS.md` (max 15 lines: done, current phase, open items, key decisions). Update it at each checkpoint so I can `/clear` and resume cheaply.
- Never commit secrets. Keys go in `.env` (add to `.gitignore` before the first commit).
- Commit and push at the end of each phase.

## What we are building

A small mock of an AI coding agent with **two interface versions**, to test which one people engage with more.

- **Version A (developer view):** chat next to a code console.
- **Version B (vibe-coder view):** chat plus the agent's reasoning, code hidden by default, with a "Show code" button that reveals it with a one-line explanation.

The agent is not real. A scripted conversation (thinking steps, code block, short explanation, result) that both views render is enough. The layouts and the experiment must be genuine.

**Flagsmith's role:** a multivariate flag picks the view for each visitor, Flagsmith splits traffic, receives my app's events, and computes the winner. I read results in Flagsmith's own dashboard.

**Key principle:** Flagsmith *assigns* the view. Users never choose it. This is an experiment on behaviour, not a poll.

## Draft hypothesis and events (challenge these if you see a better choice)

- Hypothesis: the chat-first view (B) gets more follow-up messages, because a visible code panel overwhelms people who don't code.
- Events: `follow_up_sent` (primary, fires early), `show_code_clicked` (B only), `thumbs_up` / `thumbs_down`.
- Optional: a one-time "Do you write code?" question, recorded with events but **never** used to pick the view.
- Every event carries `source: real | simulated`. Never present simulated data as real.

## Phases and timing

### Phase 0: intake (about 20 min)
Check `git --version`, `node -v`, `gh auth status` yourself. Then ask me, in one message:
1. My GitHub username, and whether the repo exists. If not, create it with `gh` if logged in, otherwise walk me through the website. Suggested name `toggle-wars-harness`, public, with a README.
2. Have I registered on WeMakeDevs, starred the Flagsmith repo, created a Flagsmith account, and can I see Experimentation? If not, tell me exactly what to do.
3. Stack: default is Vite + React with plain JavaScript. Deploy default is Vercel. Confirm or change.
4. Flagsmith Cloud (default) or self-hosted?
5. Scripted task for the mock agent: default "build me a to-do app". Confirm or change.

### Phase 1: app without Flagsmith (target: done in about 4 hours)
- Scripted conversation as data. Two views reading the same data. A hardcoded `const view = "A"` switch.
- Event functions that only `console.log` for now.
- Checkpoint: both views play the script. If time slips, cut the "Show code" reveal and the intro question and keep the plain two-view test.

### Phase 2: connect Flagsmith (target: about 4 hours)
- **Stop and ask me to paste Flagsmith's setup prompt** (I will copy it from the "Get the prompt" link on the hackathon page, docs.flagsmith.com/experimentation/set-up-with-a-coding-agent). Also ask for my environment key. Do not fetch the docs yourself unless you are blocked.
- Before the prompt changes anything, show me what it plans to create or edit and wait for my approval.
- Need: a stable random visitor ID stored in the browser, flag read replacing the hardcoded switch, real event sending, keys in `.env`.
- If Experimentation access is missing or the prompt fails, stop and tell me what to ask in the Flagsmith Discord. Do not work around it silently.
- Checkpoint: I load the app, see a Flagsmith-assigned view, act, and the event shows in Flagsmith.

### Phase 3: traffic and deploy (target: about 4 hours)
- Simulation script: a few hundred unique fake visitor IDs, version from Flagsmith, simulated behaviour (a few personas), events tagged `simulated`. Visitors who do nothing still count. Do not rig one version to win.
- Ask me whether I want to try realistic persona behaviour with an LLM or plain randomised probabilities. Recommend the cheaper one given my credits.
- Deploy so testers can open it. Ask which host I prefer (default Vercel) and walk me through connecting the repo.
- Real testers get a link I share early. Events tagged `real`.
- Checkpoint: Flagsmith shows data for both versions and I can tell real from simulated.

### Phase 4: results and submission (finish by Nov 29, 4 PM IST)
- Remind me to refresh the Flagsmith results and take screenshots (judges can't see my account).
- README: problem, hypothesis, how Flagsmith is used, how to run it, results, and exactly what was simulated.
- A 2-minute demo video script: problem, the two views, Flagsmith's role, result, what I learned.
- Submission checklist for the WeMakeDevs page. Do not leave it to the last hour.

## Judging (from the hackathon page, Track 01)
One experiment done well beats many features. A clear hypothesis, versions behind a flag, a metric from real events, results I can explain, and a clear demo video. I must be able to explain what was built, so keep the code simple and readable.

## Unknowns (do not research these upfront, resolve them only if they block us)
- Whether Flagsmith's dashboard can split results by user type. If not, I will compare from our own event log.
- Exact SDK calls for identifying users and sending events. The setup prompt should cover them.

## Out of scope unless everything else is done
A second experiment, a custom results page, a real LLM inside the mock agent.
