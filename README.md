# User Management — React Architecture Demo

A small, presenter-friendly React application that demonstrates the principles in **Modern React Development: Architecture, Patterns & Best Practices**.

## Stack

- React 19 + TypeScript
- Vite
- React Router for the user-creation journey
- TanStack Query for server-state fetching, caching and invalidation
- React Hook Form + Zod for form handling and validation
- A simulated asynchronous API backed by browser localStorage (no backend required)

## Run locally

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. To check a production build:

```bash
npm run build
npm run preview
```

## Suggested 4-minute demo

1. **Initial query (about 45 sec):** refresh the page and point out the simulated loading state, then the users list. Explain that `UserList` does not know how the data is fetched.
2. **Search and filter (about 30 sec):** search by name/email and filter by role. This is local UI state, so it stays in the page.
3. **Multi-step creation (about 60 sec):** choose Add user, enter a name and email, assign a workspace role, and review the summary. Use its Edit links to revisit a step; incomplete drafts survive a browser reload.
4. **Validation and save (about 60 sec):** try continuing with missing or invalid profile details, then create a valid user. Zod messages use `zodResolver`; the simulated service stores the user in localStorage and invalidates `['users']`.
5. **Edit / error state (about 45 sec):** edit an existing row, or use Presenter controls → Simulate API error, then retry.

## Architecture

```text
src/
├── app/                         # App composition and routes
├── features/users/
│   ├── components/               # Directory, create-user steps, toolbar, list, form, layout
│   ├── hooks/                    # TanStack Query hooks and mutations
│   ├── schemas/                  # Zod validation schema
│   ├── services/                 # Simulated API + seed JSON
│   └── types/                    # Domain types
└── shared/components/            # Reusable modal
```

## Presenter controls

- **Simulate API error** makes the next users query fail once. Use Retry to demonstrate error recovery.
- **Reset demo data** clears localStorage and restores the seed data on the next query.
- Search for a value that does not exist to show the empty-result state.

This is intentionally a front-end demonstration, not a production-ready access management system. Authentication, authorisation, real persistence, automated tests and server-side validation are outside its scope. A real backend must validate every incoming request independently.
