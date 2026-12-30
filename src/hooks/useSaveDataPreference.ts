'use client';

import { useSyncExternalStore } from 'react';

interface NetworkInformationLike {
  saveData?: boolean;
  addEventListener?: (type: string, listener: () => void) => void;
  removeEventListener?: (type: string, listener: () => void) => void;
}

function getConnection(): NetworkInformationLike | undefined {
  if (typeof navigator === 'undefined') {
    return undefined;
  }
  return (navigator as Navigator & { connection?: NetworkInformationLike }).connection;
}

function subscribe(callback: () => void): () => void {
  const connection = getConnection();
  connection?.addEventListener?.('change', callback);
  return () => connection?.removeEventListener?.('change', callback);
}

function getSnapshot(): boolean {
  return Boolean(getConnection()?.saveData);
}

function getServerSnapshot(): boolean {
  return false;
}

/**
 * Detects user Data-Saver / constrained network preference without hydration mismatch.
 */
export function useSaveDataPreference(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
