# Matahum Frontend

The Matahum frontend is a React single-page application for teacher authentication, class management, assessments, student records, and profile settings.

## Run locally

```bat
npm install
npm run dev
```

The development server is available at `http://localhost:5173`. Requests beginning with `/api` are proxied to `http://localhost:8080`.

Set `VITE_API_BASE_URL` to use a different API origin:

```properties
VITE_API_BASE_URL=replace-with-api-base-url
```

## Commands

- `npm run dev` - Start the development server
- `npm run build` - Create a production build
- `npm run preview` - Preview the production build
- `npm run lint` - Run ESLint and Stylelint
- `npm run format` - Format JavaScript, JSX, and CSS
- `npm run format:check` - Check source formatting

## Structure

- `src/app/` - application shell and routes
- `src/features/` - feature pages and components
- `src/shared/` - API client, reusable components, constants, and utilities
- `src/styles/` - global styles and design tokens
