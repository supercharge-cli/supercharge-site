'use client';

import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};
const serverPlatform = () => 'macOS' as const;

function browserPlatform() {
  const ua = navigator.userAgent;
  if (/Android|iPhone|iPad/i.test(ua)) return 'macOS';
  if (/Windows/i.test(ua)) return 'Windows';
  if (/Linux/i.test(ua)) return 'Linux';
  return 'macOS';
}

export function useDesktopPlatform() {
  // The browser user agent is fixed for the lifetime of the page.
  return useSyncExternalStore(subscribe, browserPlatform, serverPlatform);
}
