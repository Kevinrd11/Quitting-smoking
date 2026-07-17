"use client";

import { useCallback, useEffect, useState } from "react";

import type { AppStorage } from "@/types/storage";

import {
  createEmptyStorage,
  isStorageAvailable,
  loadAppStorage,
  saveAppStorage,
} from "@/lib/storage";

export type AppStorageState =
  | { status: "loading" }
  | { status: "unavailable" }
  | { status: "ready"; storage: AppStorage };

export function useAppStorage() {
  const [state, setState] = useState<AppStorageState>({ status: "loading" });

  const refresh = useCallback(() => {
    if (!isStorageAvailable()) {
      setState({ status: "unavailable" });
      return;
    }

    const loaded = loadAppStorage();
    setState({
      status: "ready",
      storage: loaded ?? createEmptyStorage(),
    });
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const persist = useCallback((nextStorage: AppStorage) => {
    saveAppStorage(nextStorage);
    setState({ status: "ready", storage: nextStorage });
  }, []);

  return {
    state,
    refresh,
    persist,
  };
}
