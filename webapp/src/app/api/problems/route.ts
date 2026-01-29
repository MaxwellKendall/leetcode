import { NextResponse } from 'next/server';
import problemsIndex from '@/lib/problems-index.json';

export async function GET() {
  return NextResponse.json(problemsIndex);
}
