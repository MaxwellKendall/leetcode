'use client';

import { useState } from 'react';
import type { Pattern, Problem, PatternsIndex } from '@/lib/types';

interface SidebarProps {
  patterns: PatternsIndex;
  selectedProblem: Problem | null;
  onSelectProblem: (problem: Problem) => void;
}

export default function Sidebar({
  patterns,
  selectedProblem,
  onSelectProblem,
}: SidebarProps) {
  const [expandedPatterns, setExpandedPatterns] = useState<Set<string>>(
    new Set(Object.keys(patterns))
  );

  const togglePattern = (patternName: string) => {
    const newExpanded = new Set(expandedPatterns);
    if (newExpanded.has(patternName)) {
      newExpanded.delete(patternName);
    } else {
      newExpanded.add(patternName);
    }
    setExpandedPatterns(newExpanded);
  };

  const sortedPatterns = Object.values(patterns).sort((a, b) =>
    a.name.localeCompare(b.name)
  );

  return (
    <aside className="w-72 bg-gray-800 border-r border-gray-700 overflow-y-auto flex-shrink-0">
      <div className="p-4 border-b border-gray-700">
        <h1 className="text-xl font-bold text-white">🧠 LeetCode Practice</h1>
        <p className="text-sm text-gray-400 mt-1">
          {Object.values(patterns).reduce((sum, p) => sum + p.problems.length, 0)} problems
        </p>
      </div>

      <nav className="p-2">
        {sortedPatterns.map((pattern) => (
          <div key={pattern.name} className="mb-1">
            <button
              onClick={() => togglePattern(pattern.name)}
              className="w-full flex items-center justify-between px-3 py-2 text-left rounded hover:bg-gray-700 transition-colors"
            >
              <span className="font-medium text-gray-200">
                {pattern.displayName}
              </span>
              <span className="text-gray-500 text-sm">
                {expandedPatterns.has(pattern.name) ? '▼' : '▶'}
              </span>
            </button>

            {expandedPatterns.has(pattern.name) && (
              <div className="ml-3 border-l border-gray-700 pl-2">
                {pattern.problems.map((problem) => (
                  <button
                    key={problem.slug}
                    onClick={() => onSelectProblem(problem)}
                    className={`w-full text-left px-3 py-1.5 text-sm rounded transition-colors ${
                      selectedProblem?.slug === problem.slug &&
                      selectedProblem?.pattern === problem.pattern
                        ? 'bg-blue-600 text-white'
                        : 'text-gray-400 hover:text-white hover:bg-gray-700'
                    }`}
                  >
                    {problem.displayName}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>
    </aside>
  );
}
