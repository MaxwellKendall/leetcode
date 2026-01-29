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
  "output": "...",
  "testsPassed": 5,
  "testsFailed": 0,
  "totalTests": 5
}
```

## Deployment (Railway)

1. Create a new Railway project
2. Connect this repo, set root to `api/`
3. Railway auto-detects Node.js
4. Set environment variables if needed
5. Deploy!

## Security Considerations

Code execution is dangerous. The sandbox implementation should:

- Use `isolated-vm` or similar for V8 isolation
- Set strict timeouts (e.g., 5 seconds)
- Limit memory usage
- Block network access
- Block filesystem access

## Local Development

```bash
npm install
npm run dev
```

Server runs on http://localhost:3001
