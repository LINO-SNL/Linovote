/**
 * Device clocks can be wrong by minutes, so the countdown must not trust Date.now() alone.
 * We estimate the offset from the web server's Date header.
 */
export function computeOffset(
  dateHeader: string | null,
  ageHeader: string | null,
  sentAt: number,
  receivedAt: number
): number | null {
  const serverDate = dateHeader ? Date.parse(dateHeader) : NaN;
  if (!Number.isFinite(serverDate)) return null;
  const age = Number(ageHeader) || 0; // seconds spent in the CDN cache
  // The Date header is truncated to whole seconds, hence +500ms.
  return serverDate + age * 1000 + 500 - (sentAt + receivedAt) / 2;
}

let offsetMs: number | null = null;
let pending: Promise<void> | null = null;

export function syncServerClock(): Promise<void> {
  pending ??= (async () => {
    try {
      const sentAt = Date.now();
      const res = await fetch(`${import.meta.env.BASE_URL}?clock=${sentAt}`, {
        method: 'HEAD',
        cache: 'no-store',
      });
      offsetMs = computeOffset(res.headers.get('date'), res.headers.get('age'), sentAt, Date.now());
    } catch (error) {
      console.warn('Clock sync failed:', error);
    }
    if (offsetMs === null) pending = null; // retry next time
  })();
  return pending;
}

export function isClockSynced(): boolean {
  return offsetMs !== null;
}

export function serverNow(): number {
  return Date.now() + (offsetMs ?? 0);
}
