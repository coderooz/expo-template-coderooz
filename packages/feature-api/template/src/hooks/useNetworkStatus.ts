import { useEffect, useState } from "react";
import NetInfo, { NetInfoState } from "@react-native-community/netinfo";

/**
 * Normalized connectivity state. `isConnected`/`isInternetReachable` are
 * `null` until the first network probe resolves.
 */
export interface NetworkStatus {
  isConnected: boolean | null;
  isInternetReachable: boolean | null;
  type: string | null;
  isOffline: boolean;
}

const OFFLINE_STATUS: NetworkStatus = {
  isConnected: null,
  isInternetReachable: null,
  type: null,
  isOffline: false,
};

function toStatus(state: NetInfoState): NetworkStatus {
  return {
    isConnected: state.isConnected,
    isInternetReachable: state.isInternetReachable,
    type: state.type ?? null,
    isOffline: state.isConnected === false || state.isInternetReachable === false,
  };
}

// A single shared subscription across every consumer avoids spawning one
// native listener per component. No provider needed.
let currentStatus: NetworkStatus = OFFLINE_STATUS;
let started = false;
const subscribers = new Set<(status: NetworkStatus) => void>();

function broadcast(status: NetworkStatus): void {
  currentStatus = status;
  for (const subscriber of subscribers) subscriber(status);
}

function start(): void {
  if (started) return;
  started = true;
  NetInfo.addEventListener((state) => {
    broadcast(toStatus(state));
  });
}

/** Read the latest connectivity state without subscribing. */
export function getNetworkStatus(): NetworkStatus {
  return currentStatus;
}

/**
 * Subscribe to connectivity changes.
 *
 * ```ts
 * const { isOffline, isConnected } = useNetworkStatus();
 * ```
 *
 * Use it to show offline banners, disable actions, or gate requests.
 */
export function useNetworkStatus(): NetworkStatus {
  const [status, setStatus] = useState<NetworkStatus>(currentStatus);

  useEffect(() => {
    start();
    subscribers.add(setStatus);
    return () => {
      subscribers.delete(setStatus);
    };
  }, []);

  return status;
}

/** One-shot connectivity check (for guards before a request). */
export async function checkConnectivity(): Promise<NetworkStatus> {
  const state = await NetInfo.fetch();
  const status = toStatus(state);
  currentStatus = status;
  return status;
}
