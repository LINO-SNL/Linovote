import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  Unsubscribe,
  where,
} from 'firebase/firestore';
import { db } from '../lib/firebase';
import { EventDoc } from '../types/voting';

export interface CohostDoc {
  eventId: string;
  ownerId: string;
  email: string;
}

const COHOSTS = 'cohosts';

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export async function addCohost(eventCode: string, ownerId: string, email: string): Promise<void> {
  const clean = normalizeEmail(email);
  await setDoc(doc(db, COHOSTS, `${eventCode}__${clean}`), {
    eventId: eventCode,
    ownerId,
    email: clean,
    createdAt: serverTimestamp(),
  });
}

export async function removeCohost(eventCode: string, email: string): Promise<void> {
  await deleteDoc(doc(db, COHOSTS, `${eventCode}__${normalizeEmail(email)}`));
}

export function subscribeToEventCohosts(
  eventCode: string,
  ownerId: string,
  onData: (list: CohostDoc[]) => void,
  onError: () => void
): Unsubscribe {
  return onSnapshot(
    query(collection(db, COHOSTS), where('ownerId', '==', ownerId)),
    (snap) =>
      onData(snap.docs.map((d) => d.data() as CohostDoc).filter((c) => c.eventId === eventCode)),
    onError
  );
}

export async function removeAllCohosts(eventCode: string, ownerId: string): Promise<void> {
  const snap = await getDocs(query(collection(db, COHOSTS), where('ownerId', '==', ownerId)));
  await Promise.all(
    snap.docs.filter((d) => (d.data() as CohostDoc).eventId === eventCode).map((d) => deleteDoc(d.ref))
  );
}

/** Live list of events that were shared with this email. */
export function subscribeToCohostedEvents(
  email: string,
  onData: (events: EventDoc[]) => void
): Unsubscribe {
  const eventUnsubs = new Map<string, Unsubscribe>();
  const events = new Map<string, EventDoc>();
  const emit = () => onData([...events.values()]);

  const drop = (code: string) => {
    eventUnsubs.get(code)?.();
    eventUnsubs.delete(code);
    events.delete(code);
  };

  const unsub = onSnapshot(
    query(collection(db, COHOSTS), where('email', '==', normalizeEmail(email))),
    (snap) => {
      const entries = snap.docs.map((d) => d.data() as CohostDoc);
      const codes = new Set(entries.map((c) => c.eventId));
      [...eventUnsubs.keys()].filter((code) => !codes.has(code)).forEach(drop);
      entries.forEach((entry) => {
        if (eventUnsubs.has(entry.eventId)) return;
        eventUnsubs.set(
          entry.eventId,
          onSnapshot(doc(db, 'events', entry.eventId), (s) => {
            const ev = s.data() as EventDoc | undefined;
            if (ev && ev.ownerId === entry.ownerId) events.set(entry.eventId, ev);
            else events.delete(entry.eventId);
            emit();
          })
        );
      });
      emit();
    },
    (error) => console.error('Co-host lookup failed:', error)
  );

  return () => {
    unsub();
    [...eventUnsubs.keys()].forEach(drop);
  };
}
