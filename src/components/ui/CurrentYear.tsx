"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const thisYear = () => new Date().getFullYear();

/** The current year. The pages are built ahead of time, so the visitor's browser corrects it after New Year. */
export default function CurrentYear({ builtIn }: { builtIn: number }) {
  return <>{useSyncExternalStore(subscribe, thisYear, () => builtIn)}</>;
}
