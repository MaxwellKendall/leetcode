import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: '1mb' }));

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

/**
 * Execute tests for a problem
 * POST /api/run-tests
 * Body: { code: string, tests: string }
 */
app.post('/api/run-tests', async (req, res) => {
  const { code, tests } = req.body;

  if (!code || !tests) {
    return res.status(400).json({
      success: false,
      error: 'Missing code or tests',
    });
  }

  try {
    // TODO: Implement sandboxed test execution
    // Options:
    // 1. isolated-vm for in-process sandboxing
    // 2. Docker containers for full isolation
    // 3. AWS Lambda / Cloudflare Workers for serverless execution

    // For now, return a placeholder
    res.json({
      success: true,
      output: 'Test execution sandbox not yet implemented.\n\nThis will run your tests in an isolated environment.',
      testsPassed: 0,
      testsFailed: 0,
      totalTests: 0,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
      output: '',
    });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 LeetCode API running on port ${PORT}`);
});
