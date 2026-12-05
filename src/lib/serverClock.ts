import firebaseConfig from '../../firebase-applet-config.json';

/**
 * Device clocks can be wrong by minutes, so the countdown must not trust Date.now() alone.
 * We ask Firestore for its own time (readTime), which is never served from a cache.
 */
export function computeOffset(readTime: unknown, sentAt: number, receivedAt: number): number | null {
  if (typeof readTime !== 'string') return null;
  // Keep milliseconds only: some browsers cannot parse microseconds.
  const serverMs = Date.parse(readTime.replace(/(\.\d{3})\d+/, '$1'));
  if (!Number.isFinite(serverMs)) return null;
  return serverMs - (sentAt + receivedAt) / 2;
}

let offsetMs: number | null = null;
let pending: Promise<void> | null = null;
let lastAttempt = 0;

export function syncServerClock(): Promise<void> {
  if (offsetMs !== null) return Promise.resolve();
  if (!pending && Date.now() - lastAttempt < 5000) return Promise.resolve();
  pending ??= (async () => {
    lastAttempt = Date.now();
    try {
      const root = `projects/${firebaseConfig.projectId}/databases/${firebaseConfig.firestoreDatabaseId}/documents`;
      const sentAt = Date.now();
      const res = await fetch(
        `https://firestore.googleapis.com/v1/${root}:batchGet?key=${firebaseConfig.apiKey}`,
        { method: 'POST', body: JSON.stringify({ documents: [`${root}/test/connection`] }) }
      );
      const body = await res.json();
      offsetMs = computeOffset(body?.[0]?.readTime, sentAt, Date.now());
      if (offsetMs === null) console.warn('Clock sync returned no time:', res.status);
    } catch (error) {
      console.warn('Clock sync failed:', error);
    }
    pending = null;
  })();
  return pending;
}

export function isClockSynced(): boolean {
  return offsetMs !== null;
}

export function serverNow(): number {
  return Date.now() + (offsetMs ?? 0);
}
