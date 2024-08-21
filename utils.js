import fs from 'fs';
import path from 'path';
import { performance } from 'perf_hooks';

export function writeOutputToDisk(output, filename) {
  const jsonOutput = JSON.stringify(output, null, 2);
  try {
    fs.writeFileSync(path.resolve('dist', filename), jsonOutput, 'utf8');
    console.log(`Successfully wrote ${filename} to disk!`);
  } catch (e) {
    console.log(`Error writing file to disk: ${filename}`, e);
  }
}

export const demoWhileLoop = () => {
  const whileLoopTest = () => {
    let test = 1;
    while (test > 0) {
      test = -1; // we do not exit immediately
      console.log('here');
    }
  };

  whileLoopTest();
};

/**
 * 1 Kilobyte (KB) = 1024 bytes
 * 1 Megabyte (MB) = 1024 Kilobytes
 * 1 Gigabyte (GB) = 1024 Megabytes
 */
const bufferSizes = {
  '1KB': 1 * 1024,
  '10KB': 10 * 1024,
  '100KB': 100 * 1024,
  '200KB': 200 * 1024,
  '500KB': 500 * 1024,
  '1MB': 1 * 1024 * 1024,
  '5MB': 5 * 1024 * 1024,
  '10MB': 10 * 1024 * 1024,
  '50MB': 50 * 1024 * 1024,
  '100MB': 100 * 1024 * 1024,
  '200MB': 200 * 1024 * 1024,
  '500MB': 500 * 1024 * 1024,
  '1GB': 1 * 1024 * 1024 * 1024,
};

/**
 * Convert bytes to a human-readable format
 */
function formatBytes(bytes) {
  const sizes = ['bytes', 'KB', 'MB', 'GB', 'TB'];
  if (bytes === 0) return '0 bytes';
  const i = Math.floor(Math.log(bytes) / Math.log(1024));
  return `${(bytes / Math.pow(1024, i)).toFixed(1)} ${
    sizes[i]
  } (actual: ${bytes} bytes)`;
}

/**
 * Convert milliseconds to a human-readable format
 */
function formatMilliseconds(milliseconds) {
  if (milliseconds < 1000) return `${milliseconds.toFixed(1)} milliseconds`;
  const seconds = milliseconds / 1000;
  return `${seconds.toFixed(1)} seconds (actual: ${Math.round(
    milliseconds
  )} milliseconds)`;
}

// Measure memory usage before execution
export function measurePerformance(fn) {
  return function (...args) {
    const startMemory = process.memoryUsage().heapUsed;
    const startTime = performance.now();

    const result = fn(...args);

    const endTime = performance.now();
    const endMemory = process.memoryUsage().heapUsed;

    const timeTaken = endTime - startTime;
    const memoryUsed = endMemory - startMemory;

    console.info(
      `\n\nMETRICS:\n    Time Taken: ${formatMilliseconds(
        timeTaken
      )}\n    Memory Used: ${formatBytes(memoryUsed)} \n\n`
    );

    return result;
  };
}