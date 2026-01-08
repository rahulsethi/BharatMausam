export async function getJson<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, init);
  if (!res.ok) {
    const txt = await res.text().catch(() => '');
    throw new Error(`Request failed: ${res.status} ${res.statusText} ${txt}`);
  }
  return (await res.json()) as T;
}
