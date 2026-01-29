'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import type { Problem, TestResult } from '@/lib/types';

// Dynamic import for Monaco to avoid SSR issues
const MonacoEditor = dynamic(() => import('@monaco-editor/react'), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-full bg-gray-800">
      Loading editor...
    </div>
  ),
});

interface ProblemViewProps {
  problem: Problem;
}

type Tab = 'readme' | 'code' | 'tests';

export default function ProblemView({ problem }: ProblemViewProps) {
  const [activeTab, setActiveTab] = useState<Tab>('readme');
  const [code, setCode] = useState(problem.code);
  const [testResult, setTestResult] = useState<TestResult | null>(null);
  const [running, setRunning] = useState(false);

  // Reset code when problem changes
  useState(() => {
    setCode(problem.code);
    setTestResult(null);
  });

  const runTests = async () => {
    setRunning(true);
    setTestResult(null);

    try {
      const response = await fetch('/api/run-tests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code,
          tests: problem.tests,
          pattern: problem.pattern,
          slug: problem.slug,
        }),
      });

      const result = await response.json();
      setTestResult(result);
    } catch (error) {
      setTestResult({
        success: false,
        output: '',
        error: error instanceof Error ? error.message : 'Failed to run tests',
      });
    } finally {
      setRunning(false);
    }
  };

  const resetCode = () => {
    setCode(problem.code);
    setTestResult(null);
  };

  const tabs: { id: Tab; label: string }[] = [
    { id: 'readme', label: '📖 Problem' },
    { id: 'code', label: '💻 Solution' },
    { id: 'tests', label: '🧪 Tests' },
  ];

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <header className="bg-gray-800 border-b border-gray-700 px-4 py-3 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">
            {problem.displayName}
          </h2>
          <p className="text-sm text-gray-400">
            Pattern: {problem.pattern.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={resetCode}
            className="px-3 py-1.5 text-sm bg-gray-700 hover:bg-gray-600 rounded transition-colors"
          >
            Reset
          </button>
          <button
            onClick={runTests}
            disabled={running}
            className="px-4 py-1.5 text-sm bg-green-600 hover:bg-green-500 disabled:bg-gray-600 rounded transition-colors font-medium"
          >
            {running ? 'Running...' : '▶ Run Tests'}
          </button>
        </div>
      </header>

      {/* Tabs */}
      <div className="bg-gray-800 border-b border-gray-700 px-4 flex gap-1">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 text-sm font-medium transition-colors border-b-2 -mb-px ${
              activeTab === tab.id
                ? 'border-blue-500 text-white'
                : 'border-transparent text-gray-400 hover:text-white'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden flex flex-col">
        {activeTab === 'readme' && (
          <div className="flex-1 overflow-y-auto p-6 markdown-content">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {problem.readme}
            </ReactMarkdown>
          </div>
        )}

        {activeTab === 'code' && (
          <div className="flex-1">
            <MonacoEditor
              height="100%"
              language="javascript"
              theme="vs-dark"
              value={code}
              onChange={(value) => setCode(value || '')}
              options={{
                minimap: { enabled: false },
                fontSize: 14,
                lineNumbers: 'on',
                scrollBeyondLastLine: false,
                automaticLayout: true,
                tabSize: 2,
              }}
            />
          </div>
        )}

        {activeTab === 'tests' && (
          <div className="flex-1 overflow-y-auto">
            <div className="h-1/2 border-b border-gray-700">
              <div className="p-2 bg-gray-800 text-sm text-gray-400 border-b border-gray-700">
                Test File (read-only)
              </div>
              <MonacoEditor
                height="calc(100% - 37px)"
                language="javascript"
                theme="vs-dark"
                value={problem.tests}
                options={{
                  readOnly: true,
                  minimap: { enabled: false },
                  fontSize: 13,
                  lineNumbers: 'on',
                  scrollBeyondLastLine: false,
                  automaticLayout: true,
                }}
              />
            </div>
            <div className="h-1/2">
              <div className="p-2 bg-gray-800 text-sm text-gray-400 border-b border-gray-700 flex items-center gap-2">
                Test Output
                {testResult && (
                  <span
                    className={`px-2 py-0.5 rounded text-xs ${
                      testResult.success
                        ? 'bg-green-600 text-white'
                        : 'bg-red-600 text-white'
                    }`}
                  >
                    {testResult.success ? 'PASS' : 'FAIL'}
                  </span>
                )}
              </div>
              <div className="p-4 font-mono text-sm overflow-y-auto h-[calc(100%-37px)] bg-gray-900">
                {testResult ? (
                  <pre className={testResult.success ? 'text-green-400' : 'text-red-400'}>
                    {testResult.output || testResult.error || 'No output'}
                  </pre>
                ) : (
                  <p className="text-gray-500">
                    Click "Run Tests" to execute the test suite
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
