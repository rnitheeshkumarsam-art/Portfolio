"use client";

import { useSyncExternalStore } from "react";
import { useReducedMotion } from "framer-motion";

const subscribeNoop = () => () => {};

/**
 * Returns true only after client hydration has committed, guaranteeing
 * identical server and initial client markup for browser-only state.
 */
export function useClientMounted(): boolean {
  return useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false
  );
}

/**
 * Hydration-safe wrapper around Framer Motion's useReducedMotion().
 * Prevents SSR (null) vs initial client render (boolean) mismatches when
 * conditionally rendering animated nodes or motion props.
 */
export function useSafeReducedMotion(): boolean {
  const mounted = useClientMounted();
  const prefersReducedMotion = useReducedMotion();
  return mounted ? Boolean(prefersReducedMotion) : false;
}

/**
 * Returns a deterministic calendar year during SSR and initial hydration,
 * then resolves the visitor's local year post-hydration.
 */
export function useClientYear(fallbackYear = 2026): number {
  return useSyncExternalStore(
    subscribeNoop,
    () => new Date().getFullYear(),
    () => fallbackYear
  );
}
