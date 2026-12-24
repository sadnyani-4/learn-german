declare global {
  interface Window {
    goatcounter?: {
      count?: (vars: { path: string; title?: string; event?: boolean }) => void;
    };
  }
}

const TRACKED: Record<string, string> = {
  '/': 'dashboard',
  '/lesen': 'lesen',
  '/hoeren': 'hoeren',
  '/schreiben': 'schreiben',
  '/sprechen': 'sprechen',
  '/grammatik': 'grammatik',
  '/wiederholen': 'review',
};

export function trackPage(path: string, title?: string): void {
  try {
    if (typeof window === 'undefined') return;
    const host = window.location.hostname;
    if (host === 'localhost' || host === '127.0.0.1' || host === '0.0.0.0') return;

    const normalized = path.startsWith('/') ? path : `/${path}`;
    const name = TRACKED[normalized];
    if (!name) return; // only track main tabs/modules

    const gc = window.goatcounter;
    if (gc && typeof gc.count === 'function') {
      gc.count({ path: name, title: title || name });
    }
  } catch {
    // Non-blocking: ignore if blocked by ad-blocker or unsupported.
  }
}
