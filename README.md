# Tracer Template (TanStack Edition)

This template is built on top of the base Vite/Tailwind setup and comes pre-wired with the core TanStack ecosystem.

**Pre-installed & Configured:**
* `@tanstack/react-query`
* `@tanstack/react-router` (with file-based routing initialized)

## Scaffold this branch:
```bash
npx degit boradogan/vite-tailwind-base#with-tanstack my-tanstack-spike
# 2. Enter the directory
cd my-tanstack-spike

# 3. Install dependencies and start the dev server
pnpm install
pnpm run dev

```

## 💡 FAQ & Troubleshooting

**"Command not found: npx"**
`npx` comes bundled with Node.js. If your terminal doesn't recognize it, you need to install or update Node.js. We recommend downloading the latest LTS version from [nodejs.org](https://nodejs.org/) or using a version manager like `nvm` or `brew`.

**"Command not found: pnpm"**
We use `pnpm` for this template to keep installations fast and save disk space.
If you don't already have it, you can install it via
```bash
npm install -g pnpm
```

