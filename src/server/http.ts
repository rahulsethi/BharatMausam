export async function fetchJson(url: string, opts?: { timeoutMs?: number; headers?: Record<string, string> }) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), opts?.timeoutMs ?? 8000);

  try {
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        // Some public endpoints behave better with an explicit UA.
        'User-Agent': 'mausam-minimal/0.1 (contact: you@example.com)',
        'Accept': 'application/json,text/plain,*/*',
        ...(opts?.headers ?? {}),
      },
      cache: 'no-store',
    });

    return res;
  } finally {
    clearTimeout(timeout);
  }
}
