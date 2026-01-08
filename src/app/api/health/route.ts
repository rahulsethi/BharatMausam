import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({ ok: true, service: 'mausam-minimal', version: '0.1.0' }, { status: 200 });
}
