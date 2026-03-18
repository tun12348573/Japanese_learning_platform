import { NextResponse } from 'next/server';

export async function GET() {
  console.log('[api/ping] GET called');
  return NextResponse.json({ ping: 'pong' });
}
