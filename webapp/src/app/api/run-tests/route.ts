import { NextRequest, NextResponse } from 'next/server';

const API_URL = process.env.LEETCODE_API_URL || 'http://localhost:3001';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Forward request to the Railway backend
    const response = await fetch(`${API_URL}/api/run-tests`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ error: 'Unknown error' }));
      return NextResponse.json(
        {
          success: false,
          error: error.error || `API error: ${response.status}`,
          output: '',
        },
        { status: response.status }
      );
    }

    const result = await response.json();
    return NextResponse.json(result);
  } catch (error) {
    // If backend is unavailable, return helpful message
    const isConnectionError =
      error instanceof Error &&
      (error.message.includes('ECONNREFUSED') || error.message.includes('fetch failed'));

    if (isConnectionError) {
      return NextResponse.json({
        success: false,
        output:
          'Test execution backend is not running.\n\n' +
          'To run tests locally:\n' +
          '1. cd api && npm install && npm run dev\n' +
          '2. Or deploy the api/ folder to Railway\n\n' +
          'Then set LEETCODE_API_URL environment variable.',
        error: 'Backend unavailable',
      });
    }

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
        output: '',
      },
      { status: 500 }
    );
  }
}
