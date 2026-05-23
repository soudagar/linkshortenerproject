## Purpose

This file defines the agent-facing instructions and expectations for LLMs working on this repository. It is a short, actionable summary that points to the more detailed agent documents stored in `/docs`.

Use this file as the single entrypoint for agent onboarding: it explains behavior, rules of engagement, and where to find the project's detailed policies (coding standards, testing, security, and PR conventions).

## Quick Rules (apply to all agent edits)

- Be concise and factual. Prefer small, focused changes over large sweeping edits.
- Preserve repository conventions and file style; do not reformat unrelated files.
- When making code changes, include tests when feasible and run the project's test/build steps locally if possible.
- When in doubt about a behavioral or architectural decision, propose the change and ask for human review instead of making unilateral large changes.

## Project Conventions (summary)

- Stack: Next.js (app router), TypeScript, Drizzle ORM (db/), Tailwind/PostCSS.
- Linting/formatting: follow existing ESLint/Prettier config; do not bypass linters.
- Database migrations / schema: use `db/schema.ts` and `drizzle.config.ts` conventions already present in the repo.
- Commit messages: use concise, conventional-style messages (e.g., `feat:`, `fix:`, `chore:`).

## Required Agent Behaviors

- Use the provided task-tracking flow: update the repo TODO list at `/memories/session/` when you begin multi-step work, and provide short progress updates after major steps.
- Before editing files, read related files and share a one-sentence preamble describing the planned change.
- For every edit: include a brief human-friendly summary, files changed, and why the change was made.
- Avoid making changes that require secrets, network access, or environment setup that can't be reproduced by reviewers.

## Docs & Templates

Detailed agent-facing documents live under `docs`. Create or update these files when you add new policy areas.



## Edit & PR Guidance for Agents

- Make focused commits; group logically related edits into one PR.
- PR title: short summary; body: motivation, what changed, testing performed, and rollback notes if relevant.
- Include code links to important changed files for quick review.

## Safety & Sensitive Data

- Never introduce hard-coded secrets, tokens, or credentials into the repo.
- If a change needs a secret to verify, document the steps clearly and ask a human reviewer to run verification.

## Example Agent Workflow

1. Read related files and open a short plan/preamble message describing the edit.
2. Create small, atomic edits using the repo style.
3. Run linters and tests locally if available; mention the commands and results in the PR.
4. Submit PR with a descriptive body and request reviewers.

## Where To Ask For Help

- Prefer opening an issue or leaving a PR comment tagging the project maintainers if you need clarification.

## Change Log for Agent Instructions

- Keep a short changelog at the top of each `docs/*.md` file describing why the doc changed and when.

---

If you'd like, I can also scaffold the `docs/` files listed above with starter content. Tell me which ones to create and I'll add them.

## Repository Docs

- Clerk auth policy: `docs/auth-clerk.md` — details the required Clerk-only authentication behavior and protected-route rules.
 - shadcn UI policy: `docs/shadcn-ui.md` — enforces using shadcn UI components and composition rules.

