import React, { useEffect, useState } from 'react';
import { Trash2, UserPlus } from 'lucide-react';
import { Translations } from '../lib/i18n';
import {
  addCohost,
  CohostDoc,
  normalizeEmail,
  removeCohost,
  subscribeToEventCohosts,
} from '../services/cohostService';

export function CohostSection({
  eventCode,
  ownerId,
  t,
}: {
  eventCode: string;
  ownerId: string;
  t: Translations;
}) {
  const [list, setList] = useState<CohostDoc[]>([]);
  const [email, setEmail] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    setList([]);
    setError('');
    return subscribeToEventCohosts(eventCode, ownerId, setList, () => setError(t.cohostError));
  }, [eventCode, ownerId]);

  async function run(action: () => Promise<void>) {
    setBusy(true);
    setError('');
    try {
      await action();
    } catch (err) {
      console.error(err);
      setError(t.cohostError);
    } finally {
      setBusy(false);
    }
  }

  function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    const clean = normalizeEmail(email);
    if (!/^[^\s/@]+@[^\s/@]+\.[^\s/@]+$/.test(clean)) return;
    if (list.some((c) => c.email === clean)) {
      setEmail('');
      return;
    }
    void run(async () => {
      await addCohost(eventCode, ownerId, clean);
      setEmail('');
    });
  }

  return (
    <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
      <div>
        <h2 className="text-base font-semibold text-slate-900">{t.cohostTitle}</h2>
        <p className="text-xs text-slate-500 mt-1">{t.cohostDesc}</p>
      </div>

      <form onSubmit={handleAdd} className="flex flex-wrap gap-2">
        <input
          type="email"
          dir="ltr"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="name@gmail.com"
          className="flex-1 min-w-[220px] h-10 px-3 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-600"
        />
        <button
          type="submit"
          disabled={busy}
          className="inline-flex items-center gap-1.5 h-10 px-4 text-sm font-semibold text-white bg-indigo-700 hover:bg-indigo-800 rounded-lg cursor-pointer disabled:opacity-60"
        >
          <UserPlus className="w-4 h-4" />
          <span>{t.cohostAdd}</span>
        </button>
      </form>

      {error && <p className="text-xs text-rose-700">{error}</p>}

      {list.map((c) => (
        <div key={c.email} className="flex items-center justify-between gap-3 px-3 py-2 bg-slate-50 rounded-lg">
          <span dir="ltr" className="text-sm text-slate-800 truncate">{c.email}</span>
          <button
            type="button"
            disabled={busy}
            aria-label={t.delete}
            onClick={() => void run(() => removeCohost(eventCode, c.email))}
            className="p-2 text-slate-500 hover:text-rose-700 hover:bg-rose-50 rounded-lg cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ))}
    </section>
  );
}
