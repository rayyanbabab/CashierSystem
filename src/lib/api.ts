export function getAuthHeaders(): HeadersInit {
  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;
  return {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

export const getApiBaseUrl = (): string =>
  process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "") || "";

export const resolveApiUrl = (path: string): string => {
  const base = getApiBaseUrl();
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
};

export async function apiFetch<T = unknown>(
  path: string,
  options: RequestInit = {},
): Promise<{ ok: boolean; status: number; data: T }> {
  const requestUrl = resolveApiUrl(path);

  const response = await fetch(requestUrl, {
    ...options,
    headers: {
      ...getAuthHeaders(),
      ...(options.headers as Record<string, string>),
    },
  });

  let data: T;
  const text = await response.text();
  try {
    data = text ? JSON.parse(text) : ({} as T);
  } catch {
    data = { message: text } as T;
  }

  return { ok: response.ok, status: response.status, data };
}

export function apiErrorMessage(data: unknown, fallback: string): string {
  if (data && typeof data === "object" && "message" in data) {
    const msg = (data as { message: unknown }).message;
    if (typeof msg === "string") return msg;
  }
  if (data && typeof data === "object" && "errors" in data) {
    const errors = (data as { errors: Record<string, string[]> }).errors;
    const first = Object.values(errors)[0]?.[0];
    if (first) return first;
  }
  return fallback;
}
