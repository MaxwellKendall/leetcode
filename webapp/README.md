# LeetCode Practice Web App

Interactive web interface for practicing LeetCode problems with live code editing and test execution.

## Features

- 📂 **Auto-discovery**: Problems are automatically indexed from the file structure
- 📖 **Problem viewer**: Rendered README with syntax highlighting
- 💻 **Code editor**: Monaco editor (VS Code) with JavaScript support
- 🧪 **Test runner**: Execute tests and see results (requires backend)
- 🎨 **Dark theme**: Easy on the eyes

## Architecture

```
┌─────────────────┐      ┌─────────────────┐
│  Vercel (Next)  │◄────►│  Railway (API)  │
│  - UI/Frontend  │      │  - Test runner  │
│  - Static serve │      │  - Persistence  │
└─────────────────┘      └─────────────────┘
         │
         ▼
   ┌───────────┐
   │  GitHub   │
   │  Problems │
   └───────────┘
```

## Development

```bash
# Install dependencies
npm install

# Index problems from repo
npm run index-problems

# Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Adding Problems

Just add problems to the repo following the existing structure:

```
<pattern>/<problem-name>/
├── README.md      # Problem description
├── index.js       # Solution
└── index.test.js  # Tests
```

Run `npm run index-problems` to update the index, or it will auto-update on `npm run build`.

## Deployment

### Vercel (Frontend)

1. Connect your GitHub repo to Vercel
2. Set root directory to `webapp`
3. Deploy!

### Railway (Backend - TODO)

The test execution backend will:
- Run code in a sandboxed environment
- Execute Jest tests
- Return results to the frontend
- Store user solutions (optional persistence)

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Editor**: Monaco Editor
- **Styling**: Tailwind CSS
- **Markdown**: react-markdown + remark-gfm
