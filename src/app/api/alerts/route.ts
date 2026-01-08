import { NextRequest, NextResponse } from 'next/server';
import { flags } from '@/src/lib/config';

/**
 * v0.1: placeholder (returns empty feed).
 * v0.2+: implement CAP ingestion and normalize to internal AlertFeed contract.
 */
export async function GET(_req: NextRequest) {
  if (!flags.enableAlerts) {
    return NextResponse.json(
      { alerts: [], updatedAtISO: new Date().toISOString(), source: 'disabled' },
      { status: 200 },
    );
  }

  // TODO: fetch CAP feed(s), parse XML, normalize.
  return NextResponse.json(
    { alerts: [], updatedAtISO: new Date().toISOString(), source: 'stub' },
    { status: 200 },
  );
}
