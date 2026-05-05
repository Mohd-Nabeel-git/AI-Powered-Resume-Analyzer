type ApiErrorPayload = {
  error?: string;
};

export async function fetchJson<T>(input: RequestInfo | URL, init?: RequestInit): Promise<T> {
  const response = await fetch(input, init);
  const rawText = await response.text();

  let data: unknown = null;
  if (rawText) {
    try {
      data = JSON.parse(rawText);
    } catch {
      throw new Error(`Request failed: server returned invalid JSON (${response.status})`);
    }
  }

  if (!response.ok) {
    const payload = data as ApiErrorPayload | null;
    throw new Error(payload?.error || `Request failed (${response.status})`);
  }

  return data as T;
}
