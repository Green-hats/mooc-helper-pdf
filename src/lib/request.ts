import { isTauriEnv } from "./env";
import store from "./store";

interface RequestOptions {
  url: string;
  method?: string;
  query?: Record<string, string | number | boolean | undefined>;
  headers?: Record<string, string>;
  body?: unknown;
  timeout?: number;
  signal?: AbortSignal;
}

function buildSearchParams(
  query: Record<string, string | number | boolean | undefined> | undefined,
  mobToken: string | null
): string {
  const params = new URLSearchParams();
  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value !== undefined) {
        params.set(key, String(value));
      }
    }
  }
  params.set("mob-token", mobToken ?? "");
  return params.toString();
}

async function requestWeb<T>(options: RequestOptions): Promise<T> {
  const mobToken = await store.get("mob-token");
  const searchParams = buildSearchParams(options.query, mobToken);
  const target = `/api/${options.url}?${searchParams}`;

  const headers: Record<string, string> = {
    ...options.headers,
    "edu-app-type": "android",
  };
  if (options.body != null) {
    headers["Content-Type"] = "application/json";
  }

  const response = await fetch(target, {
    method: options.method ?? "GET",
    headers,
    body: options.body != null ? JSON.stringify(options.body) : undefined,
    signal: options.signal,
  });

  if (!response.ok) {
    throw new Error(`请求失败 (HTTP ${response.status})`);
  }

  return (await response.json()) as T;
}

async function requestTauri<T>(options: RequestOptions): Promise<T> {
  const { fetch: tauriFetch } = await import("@tauri-apps/plugin-http");
  const mobToken = await store.get("mob-token");
  const searchParams = buildSearchParams(options.query, mobToken);
  const target = `https://www.icourse163.org/${options.url}?${searchParams}`;

  const headers: Record<string, string> = {
    ...options.headers,
    "edu-app-type": "android",
  };
  if (options.body != null) {
    headers["Content-Type"] = "application/json";
  }

  const response = await tauriFetch(target, {
    method: options.method ?? "GET",
    headers,
    body: options.body != null ? JSON.stringify(options.body) : undefined,
    connectTimeout: options.timeout,
    signal: options.signal,
  });

  if (!response.ok) {
    throw new Error(`请求失败 (HTTP ${response.status})`);
  }

  return (await response.json()) as T;
}

export default function request<T>(options: RequestOptions): Promise<T> {
  return isTauriEnv() ? requestTauri<T>(options) : requestWeb<T>(options);
}
