"use client";

import { useEffect } from "react";

/** Registers the service worker so the PWA installs cleanly and keeps static assets available offline. */
export function ServiceWorkerRegister() {
  useEffect(() => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {
        // Non-fatal — the site still works without it, just without offline asset caching.
      });
    }
  }, []);
  return null;
}
