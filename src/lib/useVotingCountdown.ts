import { useEffect, useState } from 'react';
import { isClockSynced, serverNow, syncServerClock } from './serverClock';
import { EventDoc } from '../types/voting';

export const DEFAULT_TIMER_SECONDS = 120;

export function formatCountdown(totalSeconds: number): string {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function useVotingCountdown(event: EventDoc | null): {
  remainingSeconds: number | null;
  formattedTime: string;
  isExpired: boolean;
  durationSeconds: number;
} {
  const durationSeconds =
    typeof event?.timerSeconds === 'number' ? event.timerSeconds : DEFAULT_TIMER_SECONDS;

  const isOpen = Boolean(event && event.status === 'open' && durationSeconds > 0);
  // null while the server has not yet confirmed the opening time
  const openedMs = event?.votingOpenedAt?.toMillis?.() ?? null;

  const [, setTick] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    let active = true;
    const rerender = () => active && setTick((n) => n + 1);
    void syncServerClock().then(rerender);
    const timer = window.setInterval(() => {
      if (!isClockSynced()) void syncServerClock();
      rerender();
    }, 250);
    return () => {
      active = false;
      window.clearInterval(timer);
    };
  }, [isOpen, openedMs, event?.code]);

  // Computed on every render so a previous round's value can never leak into a new one.
  let remainingSeconds: number | null = null;
  if (isOpen) {
    remainingSeconds =
      openedMs === null
        ? durationSeconds
        : Math.min(
            durationSeconds,
            Math.max(0, Math.ceil((openedMs + durationSeconds * 1000 - serverNow()) / 1000))
          );
  }

  const isExpired = isOpen && isClockSynced() && remainingSeconds === 0;

  return {
    remainingSeconds,
    formattedTime: remainingSeconds !== null ? formatCountdown(remainingSeconds) : '',
    isExpired,
    durationSeconds,
  };
}
