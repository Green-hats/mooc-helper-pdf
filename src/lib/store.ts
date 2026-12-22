import type { Store as TauriStoreInstance } from "@tauri-apps/plugin-store";
import { TAURI_STORE_PATH } from "@/constants";
import { isTauriEnv } from "./env";

export interface AppStore {
  get: (key: string) => Promise<string | null>;
  set: (key: string, value: string) => Promise<void>;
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

const storeTauri: AppStore = {
  get: async (key) => {
    const s = await getTauriStore();
    const val = await s.get<string>(key);
    return val ?? null;
  },
  set: async (key, value) => {
    const s = await getTauriStore();
    await s.set(key, value);
    await s.save();
  },
};

const storeWeb: AppStore = {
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
};

const store: AppStore = {
  get: (key) => (isTauriEnv() ? storeTauri.get(key) : storeWeb.get(key)),
  set: (key, value) =>
    isTauriEnv() ? storeTauri.set(key, value) : storeWeb.set(key, value),
};

export default store;
