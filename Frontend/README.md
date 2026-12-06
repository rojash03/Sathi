# Sathi Frontend

React, TypeScript, Vite, React Router, and Tailwind CSS frontend.

## Development

```sh
npm install
npm run dev
```

Run `npm run typecheck` to check TypeScript and `npm run build` to create a production build in `dist/`.

## Source layout

- `src/main.tsx`: Vite application entry point
- `src/app`: application composition and route registration
- `src/features/auth`: authentication context, guard, hook, and types
- `src/features/landing/pages`: landing page
- `src/index.css`: Tailwind CSS entry point

Keep feature-specific code inside `src/features/<feature>`. Add shared components, layouts, hooks, types, or utilities when the application needs them rather than creating empty placeholders.
