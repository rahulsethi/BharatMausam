import { NextRequest, NextResponse } from 'next/server';
import { getWeatherByLatLon } from '@/src/server/providers';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const lat = Number(searchParams.get('lat'));
  const lon = Number(searchParams.get('lon'));
  const name = searchParams.get('name') ?? 'Selected location';

  if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
    return NextResponse.json({ error: 'Invalid lat/lon' }, { status: 400 });
  }

  try {
    const data = await getWeatherByLatLon(lat, lon, name);
    return NextResponse.json(data, { status: 200 });
  } catch (e: any) {
    return NextResponse.json(
      { error: 'Weather fetch failed', message: e?.message ?? String(e) },
      { status: 502 },
    );
  }
}
