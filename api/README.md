# LeetCode API (Railway)

Backend API for executing tests in a sandboxed environment.

## Endpoints

### `GET /health`
Health check endpoint.

### `POST /api/run-tests`
Execute tests for submitted code.

**Request:**
```json
{
  "code": "export const solution = () => { ... }",
  "tests": "import { solution } from './index'; ..."
}
```

**Response:**
```json
{
  "success": true,
  "output": "📄 index.test.js\n  ✅ test case 1\n  ✅ test case 2\n\nTests: 2 passed, 0 failed, 2 total\n🎉 All tests passed!",
  "testsPassed": 2,
  "testsFailed": 0,
  "totalTests": 2
}
```

## How It Works

1. Receives code and test content from the frontend
2. Creates a temporary sandbox directory
3. Writes `index.js` and `index.test.js` to the sandbox
4. Runs Jest with:
   - 10 second timeout
   - 128MB memory limit
   - JSON output parsing
5. Returns formatted results
6. Cleans up sandbox directory

## Security Features

- **Timeout**: 10 second max execution time
- **Memory limit**: 128MB via `--max-old-space-size`
- **Output limit**: 50KB max output
- **Isolation**: Each test runs in a fresh temp directory
- **Cleanup**: Sandbox deleted after each run

## Deployment (Railway)

1. Create a new Railway project
2. Connect this repo, set root to `api/`
3. Railway auto-detects Node.js
4. Deploy!

Then set `LEETCODE_API_URL` in your Vercel frontend to point to the Railway URL.

## Local Development

```bash
npm install
npm run dev
```

Server runs on http://localhost:3001
