import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    message: 'Hello from test PAT API!',
    success: true,
    timestamp: new Date().toISOString(),
  });
}
