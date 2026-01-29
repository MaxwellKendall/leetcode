import { spawn } from 'child_process';
import fs from 'fs/promises';
import path from 'path';
import os from 'os';
import crypto from 'crypto';

const TIMEOUT_MS = 10000; // 10 second timeout
const MAX_OUTPUT_LENGTH = 50000; // 50KB max output

/**
 * Run Jest tests in a sandboxed environment
 * @param {string} code - The solution code (index.js content)
 * @param {string} tests - The test file content (index.test.js)
 * @returns {Promise<{success: boolean, output: string, testsPassed?: number, testsFailed?: number, totalTests?: number}>}
 */
export async function runTests(code, tests) {
  const sandboxId = crypto.randomBytes(8).toString('hex');
  const sandboxDir = path.join(os.tmpdir(), `leetcode-sandbox-${sandboxId}`);

  try {
    // Create sandbox directory
    await fs.mkdir(sandboxDir, { recursive: true });

    // Write the solution file
    await fs.writeFile(path.join(sandboxDir, 'index.js'), code);

    // Write the test file
    await fs.writeFile(path.join(sandboxDir, 'index.test.js'), tests);

    // Create a minimal package.json for the sandbox
    await fs.writeFile(
      path.join(sandboxDir, 'package.json'),
      JSON.stringify({
        name: 'sandbox',
        type: 'module',
      })
    );

    // Create babel config for ES modules
    await fs.writeFile(
      path.join(sandboxDir, 'babel.config.json'),
      JSON.stringify({
        presets: [['@babel/preset-env', { targets: { node: 'current' } }]],
      })
    );

    // Run Jest
    const result = await runJest(sandboxDir);

    return result;
  } finally {
    // Cleanup: remove sandbox directory
    try {
      await fs.rm(sandboxDir, { recursive: true, force: true });
    } catch (e) {
      console.error('Failed to cleanup sandbox:', e);
    }
  }
}

/**
 * Execute Jest in the sandbox directory
 */
function runJest(sandboxDir) {
  return new Promise((resolve) => {
    let output = '';
    let killed = false;

    // Use npx jest to run tests
    const child = spawn(
      'npx',
      [
        'jest',
        '--no-cache',
        '--colors',
        '--testPathPattern=index\\.test\\.js$',
        '--json',
        '--outputFile=results.json',
      ],
      {
        cwd: sandboxDir,
        timeout: TIMEOUT_MS,
        env: {
          ...process.env,
          NODE_ENV: 'test',
          // Limit Node.js memory
          NODE_OPTIONS: '--max-old-space-size=128',
        },
      }
    );

    const timeout = setTimeout(() => {
      killed = true;
      child.kill('SIGKILL');
    }, TIMEOUT_MS);

    child.stdout.on('data', (data) => {
      output += data.toString();
      if (output.length > MAX_OUTPUT_LENGTH) {
        output = output.substring(0, MAX_OUTPUT_LENGTH) + '\n... (output truncated)';
        killed = true;
        child.kill('SIGKILL');
      }
    });

    child.stderr.on('data', (data) => {
      output += data.toString();
      if (output.length > MAX_OUTPUT_LENGTH) {
        output = output.substring(0, MAX_OUTPUT_LENGTH) + '\n... (output truncated)';
        killed = true;
        child.kill('SIGKILL');
      }
    });

    child.on('close', async (exitCode) => {
      clearTimeout(timeout);

      if (killed) {
        resolve({
          success: false,
          output: output || 'Test execution timed out or exceeded output limit',
          error: 'Timeout or output limit exceeded',
        });
        return;
      }

      // Try to read JSON results
      try {
        const resultsPath = path.join(sandboxDir, 'results.json');
        const resultsJson = await fs.readFile(resultsPath, 'utf-8');
        const results = JSON.parse(resultsJson);

        const testsPassed = results.numPassedTests || 0;
        const testsFailed = results.numFailedTests || 0;
        const totalTests = results.numTotalTests || 0;

        // Format human-readable output
        let formattedOutput = formatTestResults(results);

        resolve({
          success: testsFailed === 0 && totalTests > 0,
          output: formattedOutput,
          testsPassed,
          testsFailed,
          totalTests,
        });
      } catch (e) {
        // JSON parsing failed, return raw output
        resolve({
          success: exitCode === 0,
          output: output || 'No output captured',
          error: exitCode !== 0 ? `Jest exited with code ${exitCode}` : undefined,
        });
      }
    });

    child.on('error', (err) => {
      clearTimeout(timeout);
      resolve({
        success: false,
        output: '',
        error: `Failed to spawn Jest: ${err.message}`,
      });
    });
  });
}

/**
 * Format Jest JSON results into readable output
 */
function formatTestResults(results) {
  let output = '';

  const passed = results.numPassedTests || 0;
  const failed = results.numFailedTests || 0;
  const total = results.numTotalTests || 0;

  if (results.testResults) {
    for (const suite of results.testResults) {
      const suiteName = path.basename(suite.name);
      output += `\n📄 ${suiteName}\n`;

      if (suite.assertionResults) {
        for (const test of suite.assertionResults) {
          const icon = test.status === 'passed' ? '✅' : '❌';
          output += `  ${icon} ${test.title}\n`;

          if (test.status === 'failed' && test.failureMessages) {
            for (const msg of test.failureMessages) {
              // Clean up the error message
              const cleanMsg = msg
                .split('\n')
                .slice(0, 5)
                .map((line) => `     ${line}`)
                .join('\n');
              output += `${cleanMsg}\n`;
            }
          }
        }
      }
    }
  }

  output += `\n${'─'.repeat(40)}\n`;
  output += `Tests: ${passed} passed, ${failed} failed, ${total} total\n`;

  if (results.success) {
    output += '🎉 All tests passed!\n';
  } else if (failed > 0) {
    output += '💥 Some tests failed\n';
  }

  return output;
}
