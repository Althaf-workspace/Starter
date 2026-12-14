export type HelloResponse = { message: string };

export async function getHello(signal?: AbortSignal): Promise<HelloResponse> {
  const response = await fetch("/api/hello", { signal });
  if (!response.ok) {
    throw new Error(`API request failed (HTTP ${response.status})`);
  }
  return (await response.json()) as HelloResponse;
}
