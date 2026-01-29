export interface Problem {
  slug: string;
  displayName: string;
  pattern: string;
  readme: string;
  code: string;
  tests: string;
}

export interface Pattern {
  name: string;
  displayName: string;
  problems: Problem[];
}

export interface PatternsIndex {
  [key: string]: Pattern;
}

export interface TestResult {
  success: boolean;
  output: string;
  error?: string;
  testsPassed?: number;
  testsFailed?: number;
  totalTests?: number;
}
