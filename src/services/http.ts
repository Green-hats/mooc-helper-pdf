import { EXTERNAL_URLS, STORAGE_KEYS } from "@/config/constants";
import { isTauriEnv } from "@/utils";
import { storage } from "./storage";

export interface RequestOptions {
  url: string;
  method?: string;
  query?: Record<string, string | number | boolean | undefined>;
  headers?: Record<string, string>;
  body?: unknown;
  timeout?: number;
  signal?: AbortSignal;
  tokenOverride?: string;
}

function buildSearchParams(
  query: RequestOptions["query"],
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
  params.set(STORAGE_KEYS.MOB_TOKEN, mobToken ?? "");
  return params.toString();
}

export async function request<T>(options: RequestOptions): Promise<T> {
  const mobToken =
    options.tokenOverride ?? (await storage.get(STORAGE_KEYS.MOB_TOKEN));
  const searchParams = buildSearchParams(options.query, mobToken);

  const headers: Record<string, string> = {
    ...options.headers,
    "edu-app-type": "android",
  };
  if (options.body != null) {
    headers["Content-Type"] = "application/json";
  }

  const serializedBody =
    options.body != null ? JSON.stringify(options.body) : undefined;
  const method = options.method ?? "GET";

  let response: Response;
  if (isTauriEnv()) {
    const { fetch: tauriFetch } = await import("@tauri-apps/plugin-http");
    const target = `${EXTERNAL_URLS.ICOURSE_BASE}/${options.url}?${searchParams}`;
    response = await tauriFetch(target, {
      method,
      headers,
      body: serializedBody,
      connectTimeout: options.timeout,
      signal: options.signal,
    });
  } else {
    const target = `/api/${options.url}?${searchParams}`;
    response = await fetch(target, {
      method,
      headers,
      body: serializedBody,
      signal: options.signal,
    });
  }

  if (!response.ok) {
    throw new Error(`请求失败 (HTTP ${response.status})`);
  }

  return (await response.json()) as T;
}
