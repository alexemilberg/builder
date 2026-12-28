export type Health = {
  status: string;
  version: string;
};

export async function getHealth(signal?: AbortSignal): Promise<Health> {
  const response = await fetch("/api/health", { signal });
  if (!response.ok) {
    throw new Error(`GET /api/health failed with status ${response.status}`);
  }
  return response.json();
}
