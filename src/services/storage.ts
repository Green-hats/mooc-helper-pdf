import type { Store as TauriStoreInstance } from "@tauri-apps/plugin-store";
import { TAURI_STORE_PATH } from "@/config/constants";
import { isTauriEnv } from "@/utils";

export interface StorageAdapter {
  get: (key: string) => Promise<string | null>;
  set: (key: string, value: string) => Promise<void>;
  remove: (key: string) => Promise<void>;
}

let tauriStorePromise: Promise<TauriStoreInstance> | null = null;

function getTauriStore(): Promise<TauriStoreInstance> {
  if (!tauriStorePromise) {
    tauriStorePromise = import("@tauri-apps/plugin-store").then(({ load }) =>
      load(TAURI_STORE_PATH)
    );
  }
  return tauriStorePromise;
}

const tauriStorage: StorageAdapter = {
  get: async (key) => {
    const store = await getTauriStore();
    const value = await store.get<string>(key);
    return value ?? null;
  },
  set: async (key, value) => {
    const store = await getTauriStore();
    await store.set(key, value);
    await store.save();
  },
  remove: async (key) => {
    const store = await getTauriStore();
    await store.delete(key);
    await store.save();
  },
};

const webStorage: StorageAdapter = {
  get: async (key) => {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set: async (key, value) => {
    try {
      localStorage.setItem(key, value);
    } catch {
      // Ignore storage quota or private-mode errors
    }
  },
  remove: async (key) => {
    try {
      localStorage.removeItem(key);
    } catch {
      // Ignore storage errors in restricted environments
    }
  },
};

export const storage: StorageAdapter = {
  get: (key) => (isTauriEnv() ? tauriStorage.get(key) : webStorage.get(key)),
  set: (key, value) =>
    isTauriEnv() ? tauriStorage.set(key, value) : webStorage.set(key, value),
  remove: (key) =>
    isTauriEnv() ? tauriStorage.remove(key) : webStorage.remove(key),
};
