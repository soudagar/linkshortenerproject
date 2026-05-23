# Clerk Authentication Policy

## Purpose
Provide concise agent-facing instructions for authentication in this app.

## Policy
- All authentication must be handled by Clerk. NO OTHER AUTH METHODS SHOULD BE USED.
- Sign-in and sign-up must always be presented via Clerk's modal flow.

## Routes & Behavior
- The `/dashboard` route is a protected route and must require the user to be logged in.
- If an unauthenticated user attempts to access `/dashboard`, they must be redirected to Clerk's sign-in modal.
- If an authenticated user attempts to access the public home page (`/`), they must be redirected to `/dashboard`.

## Implementation Notes for Agents
- Use Clerk's official Next.js integration and hooks to enforce route protection and modal sign-in.
- Do not implement or call any other authentication or session mechanism (custom tokens, Firebase, NextAuth, etc.).
- Protect server-side and client-side routes consistently: use server-side session checks for SSR/edge pages and client-side hooks/components for in-browser navigation.
- Keep sign-in/sign-up flows as modals (not full-page redirects) per product requirement.

## Testing & Verification
- Verify an unauthenticated browser session cannot access `/dashboard` and triggers the Clerk modal.
- Verify an authenticated session accessing `/` redirects to `/dashboard`.

## Files to Check
- Review auth usage in `app/layout.tsx`, `app/page.tsx`, and `app/dashboard` route files.

## Change Log
- 2026-05-10: Initial policy created.
