'use client';

import { useState, useEffect } from 'react';
import Sidebar from '@/components/Sidebar';
import ProblemView from '@/components/ProblemView';
import type { Problem, PatternsIndex } from '@/lib/types';

export default function Home() {
  const [patterns, setPatterns] = useState<PatternsIndex | null>(null);
  const [selectedProblem, setSelectedProblem] = useState<Problem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/problems')
      .then((res) => res.json())
      .then((data) => {
        setPatterns(data);
        setLoading(false);
        // Select first problem by default
        const firstPattern = Object.values(data)[0];
        if (firstPattern?.problems?.[0]) {
          setSelectedProblem(firstPattern.problems[0]);
        }
      })
      .catch((err) => {
        console.error('Failed to load problems:', err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-xl">Loading problems...</div>
      </div>
    );
  }

  if (!patterns) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-xl text-red-400">Failed to load problems</div>
      </div>
    );
  }

  return (
    <main className="flex h-screen">
      <Sidebar
        patterns={patterns}
        selectedProblem={selectedProblem}
        onSelectProblem={setSelectedProblem}
      />
      <div className="flex-1 overflow-hidden">
        {selectedProblem ? (
          <ProblemView problem={selectedProblem} />
        ) : (
          <div className="flex items-center justify-center h-full text-gray-500">
            Select a problem to get started
          </div>
        )}
      </div>
    </main>
  );
}
