# React + TypeScript + Vite

## Contact enquiry backend

Contact form submissions are stored in Supabase.

1. Create a Supabase project.
2. Run [`supabase/migrations/20261213000000_create_enquiries.sql`](./supabase/migrations/20261213000000_create_enquiries.sql) in the Supabase SQL Editor.
3. Copy `.env.example` to `.env` and set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` from the project API settings.
4. Restart the Vite development server. Set the same variables in your hosting provider for production.

The browser uses only the Supabase anon/publishable key. Row-level security allows anonymous inserts but does not grant public reads. Never put a Supabase service-role key in the frontend. Add abuse protection such as CAPTCHA or rate limiting before making the form widely available.

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `tsrs` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.

## Homepage hero

The hero uses the reusable `FutureTakesShape` SVG composition to transition between six formations made from official KEF tiles. It reuses tile elements, rearranges them on a three-second cadence, and displays the Education formation without animation when reduced motion is preferred. On mobile, the headline and animation appear before the supporting copy, Register button, and countdown.
