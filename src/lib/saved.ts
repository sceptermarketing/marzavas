"use client";

/** Saved designs ("wish list"), kept in this browser only. Ids are detail-page paths, e.g. "/rings/style-317". */
const KEY = "marzavas:saved";
export const SAVED_EVENT = "saved:change";

export function readSaved(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}

export function writeSaved(ids: string[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(ids));
  } catch {}
  window.dispatchEvent(new Event(SAVED_EVENT));
}

/** Keeps a component in step with the saved list (this tab and other tabs). */
export function onSavedChange(cb: () => void) {
  const onStorage = (e: StorageEvent) => e.key === KEY && cb();
  window.addEventListener(SAVED_EVENT, cb);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(SAVED_EVENT, cb);
    window.removeEventListener("storage", onStorage);
  };
}
