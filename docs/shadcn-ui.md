## shadcn UI Policy

Purpose
- Enforce consistent use of the shadcn UI component library across the app.

Quick Rules
- **Use shadcn:** All UI elements MUST use shadcn UI components and primitives.
- **No custom components:** Do NOT create or ship custom UI components unless absolutely necessary and approved by maintainers.
- **Style & theming:** Use the existing Tailwind theme and shadcn theming conventions; avoid inline styles.

When to add UI
- Prefer composing existing shadcn components and primitives (e.g., `Button`, `Card`, `Dialog`).
- If a UI need cannot be satisfied by composition, propose a change, include design rationale, and get maintainer approval before adding custom components.

Developer checklist
- Use existing shadcn components from `components/ui` or the shared shadcn kit.
- Keep components small and reusable; favor composition over inheritance.
- Ensure accessibility: keyboard focus, ARIA roles, and contrast checks.
- Add tests or storybook examples for complex interactions when applicable.

Why this rule
- Keeps UI consistent, accessible, and maintainable across the codebase.

Where to find guidance
- Follow `docs/auth-clerk.md` conventions for protected routes; for UI patterns, use this policy as the source of truth.

Change log
- 2026-05-10: Initial policy added.
