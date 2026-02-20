# Tracer Template

A minimal, ready-to-go sandbox for testing new libraries, features, and spikes without polluting an existing project. 

**Includes:** Vite, React, TypeScript, Tailwind CSS, and shadcn/ui.

## How to use this template

Do **not** clone this repository directly. Use `degit` to scaffold a fresh project without the Git history.

```bash
# 1. Scaffold the project (replace 'new-project-name' with your project name)
npx degit boradogan/vite-tailwind-base new-project-name

# 2. Enter the directory
cd new-project-name

# 3. Install dependencies and start the dev server
pnpm install
pnpm run dev

```
To scaffold the **TanStack** version ([view branch code](https://github.com/boradogan/vite-tailwind-base/tree/with-tanstack)), add the `#with-tanstack` suffix:
```bash
npx degit boradogan/vite-tailwind-base#with-tanstack new-project-name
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

