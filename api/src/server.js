import express from 'express';
import cors from 'cors';
import { saveSolution, getSolution, updateProgress, getAllProgress } from './db.js';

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
 * Body: { code: string, tests: string, pattern?: string, slug?: string }
 */
app.post('/api/run-tests', async (req, res) => {
  const { code, tests, pattern, slug, userId } = req.body;

  if (!code || !tests) {
    return res.status(400).json({
      success: false,
      error: 'Missing code or tests',
      output: '',
    });
  }

  try {
    // Dynamic import to avoid loading sandbox code on startup
    const { runTests } = await import('./sandbox.js');
    const result = await runTests(code, tests);

    // Save solution and update progress if pattern/slug provided
    if (pattern && slug) {
      try {
        await saveSolution({ pattern, slug, code, passed: result.success, userId });
        await updateProgress({ pattern, slug, passed: result.success, userId });
      } catch (dbError) {
        console.error('Failed to save to database:', dbError);
        // Don't fail the request if DB save fails
      }
    }

    res.json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
      output: '',
    });
  }
});

/**
 * Get saved solution for a problem
 * GET /api/solutions/:pattern/:slug
 */
app.get('/api/solutions/:pattern/:slug', async (req, res) => {
  const { pattern, slug } = req.params;
  const userId = req.query.userId || null;

  try {
    const solution = await getSolution({ pattern, slug, userId });
    if (!solution) {
      return res.status(404).json({ error: 'Solution not found' });
    }
    res.json(solution);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * Save solution for a problem
 * POST /api/solutions
 * Body: { pattern, slug, code, passed?, userId? }
 */
app.post('/api/solutions', async (req, res) => {
  const { pattern, slug, code, passed = false, userId = null } = req.body;

  if (!pattern || !slug || !code) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  try {
    const solution = await saveSolution({ pattern, slug, code, passed, userId });
    res.json(solution);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * Get all progress
 * GET /api/progress
 */
app.get('/api/progress', async (req, res) => {
  const userId = req.query.userId || null;

  try {
    const progress = await getAllProgress(userId);
    res.json(progress);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 LeetCode API running on port ${PORT}`);
});
