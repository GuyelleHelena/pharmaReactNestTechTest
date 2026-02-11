export interface ApiResponse<T> {
  statusCode: number;
  message: string;
  data?: T | T[] | null;
  error?: string;
}

const BASE_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:8080'

async function apiFetch<T>(
  endpoint: string,
  options?: RequestInit
): Promise<ApiResponse<T>> {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    headers: {
      "Content-Type": "application/json",
      ...options?.headers,
    },
    ...options,
  });

  const result: ApiResponse<T> = await response.json();

  if (!response.ok || result.error) {
    throw new Error(result.error || result.message || "API Error");
  }

  return result;
}

export default apiFetch;
