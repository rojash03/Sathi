# Sathi Frontend

React, TypeScript, Vite, React Router, and Tailwind CSS frontend.

## Development

```sh
npm install
npm run dev
```

Run `npm run typecheck` to check TypeScript and `npm run build` to create a production build in `dist/`.

## Source layout

- `src/app`: application composition and route registration
- `src/components`: shared UI components
- `src/contexts`: global React contexts
- `src/features`: feature-specific code and future feature modules
- `src/hooks`: reusable hooks
- `src/lib`: external library and client configuration
- `src/types`: shared TypeScript types
- `src/utils`: shared helpers
- `src/assets`: static application assets

Feature-specific components, hooks, and types belong under their feature. The initial feature folders are `auth`, `profiles`, `assessments`, `wellbeing`, `counselor-matching`, `bookings`, `payments`, `support-plans`, `community`, `chat`, `moderation`, and `notifications`. Folders without code are reserved for future implementation.
