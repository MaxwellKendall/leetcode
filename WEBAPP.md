# LeetCode Practice - Web App

This repo now includes an interactive web app for practicing LeetCode problems.

## Structure

```
leetcode/
├── webapp/          # Next.js frontend (Vercel)
│   ├── src/
│   │   ├── app/     # Next.js app router
│   │   ├── components/
│   │   └── lib/     # Types, utilities, problem index
│   └── scripts/     # Build scripts (index-problems)
│
├── api/             # Express backend (Railway)
│   └── src/         # API server for test execution
│
└── <patterns>/      # Existing problem structure
    └── <problems>/
        ├── README.md
        ├── index.js
        └── index.test.js
```

## Quick Start

### Frontend (webapp/)

```bash
cd webapp
npm install
npm run index-problems  # Scan problems
npm run dev            # http://localhost:3000
```

### Backend (api/)

```bash
cd api
npm install
npm run dev            # http://localhost:3001
```

## Deployment

### Vercel (Frontend)
1. Import repo to Vercel
2. Set root directory: `webapp`
3. Deploy

### Railway (Backend)
1. Create Railway project
2. Set root directory: `api`
3. Deploy

## How It Works

1. **Build time**: `index-problems.mjs` scans all `<pattern>/<problem>/` directories
2. **Generates**: `problems-index.json` with all README, code, and test content
3. **UI**: Displays problems in a tree, allows editing and test execution
4. **Auto-update**: Adding new problems + rebuilding = they appear in the UI

## Adding Problems

Same as before:

```bash
npm run add-problem  # Creates problem scaffolding
```

The webapp will pick up new problems on the next build.
