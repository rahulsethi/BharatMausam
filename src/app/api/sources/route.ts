import { NextResponse } from 'next/server';
import { env, flags, getPrimaryProvider } from '@/src/lib/config';

export async function GET() {
  return NextResponse.json(
    {
      primaryProvider: getPrimaryProvider(),
      imdBaseUrl: env.IMD_BASE_URL,
      flags,
      note:
        'Some providers may require IP whitelisting or API keys. See docs/API_INTEGRATION_GUIDE.md in the docs zip.',
    },
    { status: 200 },
  );
}
