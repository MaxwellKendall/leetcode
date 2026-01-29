#!/usr/bin/env node
/**
 * Scans the repo for problem patterns and generates a JSON index.
 * Run at build time to auto-discover new problems.
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '../..');
const OUTPUT_FILE = path.resolve(__dirname, '../src/lib/problems-index.json');

// Directories to skip
const SKIP_DIRS = new Set([
  'node_modules',
  '.git',
  '.vscode',
  'webapp',
  'scripts',
  'static',
]);

// Check if a directory is a problem (has index.js and README.md)
function isProblemDir(dirPath) {
  const files = fs.readdirSync(dirPath);
  return files.includes('index.js') && files.includes('README.md');
}

// Check if a directory is a pattern (contains problem subdirectories)
function isPatternDir(dirPath) {
  const entries = fs.readdirSync(dirPath, { withFileTypes: true });
  return entries.some(
    (entry) => entry.isDirectory() && isProblemDir(path.join(dirPath, entry.name))
  );
}

function scanProblems() {
  const patterns = {};

  const topLevelDirs = fs.readdirSync(REPO_ROOT, { withFileTypes: true });

  for (const entry of topLevelDirs) {
    if (!entry.isDirectory() || SKIP_DIRS.has(entry.name)) continue;

    const patternPath = path.join(REPO_ROOT, entry.name);

    if (!isPatternDir(patternPath)) continue;

    const patternName = entry.name;
    patterns[patternName] = {
      name: patternName,
      displayName: formatDisplayName(patternName),
      problems: [],
    };

    // Scan problems in this pattern
    const problemDirs = fs.readdirSync(patternPath, { withFileTypes: true });

    for (const problemEntry of problemDirs) {
      if (!problemEntry.isDirectory()) continue;

      const problemPath = path.join(patternPath, problemEntry.name);

      if (!isProblemDir(problemPath)) continue;

      const problemName = problemEntry.name;
      const readme = fs.readFileSync(
        path.join(problemPath, 'README.md'),
        'utf-8'
      );
      const code = fs.readFileSync(path.join(problemPath, 'index.js'), 'utf-8');
      const testFile = path.join(problemPath, 'index.test.js');
      const tests = fs.existsSync(testFile)
        ? fs.readFileSync(testFile, 'utf-8')
        : '';

      patterns[patternName].problems.push({
        slug: problemName,
        displayName: formatDisplayName(problemName),
        pattern: patternName,
        readme,
        code,
        tests,
      });
    }

    // Sort problems alphabetically
    patterns[patternName].problems.sort((a, b) =>
      a.slug.localeCompare(b.slug)
    );
  }

  return patterns;
}

function formatDisplayName(slug) {
  return slug
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function main() {
  console.log('Indexing problems...');

  const patterns = scanProblems();
  const patternCount = Object.keys(patterns).length;
  const problemCount = Object.values(patterns).reduce(
    (sum, p) => sum + p.problems.length,
    0
  );

  // Ensure output directory exists
  fs.mkdirSync(path.dirname(OUTPUT_FILE), { recursive: true });

  // Write index
  fs.writeFileSync(OUTPUT_FILE, JSON.stringify(patterns, null, 2));

  console.log(`Found ${patternCount} patterns with ${problemCount} problems`);
  console.log(`Index written to ${OUTPUT_FILE}`);
}

main();
