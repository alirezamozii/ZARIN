import { NextResponse } from 'next/server';
import { getLiveGoldRates } from '@/lib/server-store';

export const dynamic = 'force-dynamic';

export async function GET() {
  const snapshot = getLiveGoldRates();
  return NextResponse.json(snapshot, {
    status: 200,
    headers: { 'Cache-Control': 'no-store' },
  });
}
