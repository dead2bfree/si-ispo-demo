const BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api";

type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

interface FetchOptions<TBody = unknown> {
  method?: HttpMethod;
  body?: TBody;
  headers?: Record<string, string>;
  tags?: string[];
}

export class ApiError extends Error {
  constructor(
    public status: number,
    public code: string,
    message: string
  ) {
    super(message);
    this.name = "ApiError";
  }
}

async function request<TResponse, TBody = unknown>(
  path: string,
  options: FetchOptions<TBody> = {}
): Promise<TResponse> {
  const { method = "GET", body, headers = {}, tags } = options;

  const res = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...headers,
    },
    body: body !== undefined ? JSON.stringify(body) : undefined,
    credentials: "include",
    next: tags ? { tags } : undefined,
  });

  if (!res.ok) {
    let code = "UNKNOWN_ERROR";
    let message = `HTTP ${res.status}`;
    try {
      const err = await res.json();
      code = err.code ?? code;
      message = err.message ?? message;
    } catch {}
    throw new ApiError(res.status, code, message);
  }

  return res.json() as Promise<TResponse>;
}

export const apiClient = {
  get: <T>(path: string, opts?: Omit<FetchOptions, "method" | "body">) =>
    request<T>(path, { ...opts, method: "GET" }),

  post: <T, B = unknown>(path: string, body: B, opts?: Omit<FetchOptions, "method" | "body">) =>
    request<T, B>(path, { ...opts, method: "POST", body }),

  put: <T, B = unknown>(path: string, body: B, opts?: Omit<FetchOptions, "method" | "body">) =>
    request<T, B>(path, { ...opts, method: "PUT", body }),

  patch: <T, B = unknown>(path: string, body: B, opts?: Omit<FetchOptions, "method" | "body">) =>
    request<T, B>(path, { ...opts, method: "PATCH", body }),

  delete: <T>(path: string, opts?: Omit<FetchOptions, "method" | "body">) =>
    request<T>(path, { ...opts, method: "DELETE" }),
};
