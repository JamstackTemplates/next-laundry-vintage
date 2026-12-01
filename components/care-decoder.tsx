'use client';

import { useEffect, useState } from 'react';
import type { CareSymbol } from '../content/care';
import { CareSymbolIcon } from './art/care-symbols';

/**
 * Care-label decoder:
 * - Static/no-JS: renders all symbols in a semantic definition list so nothing is hidden.
 * - Browser: upgrades to a woven satin ribbon of symbol buttons (`aria-pressed`) updating
 *   a hanging claim tag below with meaning and "What we do".
 */
export function CareDecoder({ symbols }: { symbols: readonly CareSymbol[] }) {
  const [interactive, setInteractive] = useState(false);
  const [selectedId, setSelectedId] = useState(symbols[0]?.id ?? 'wash-30');

  useEffect(() => {
    setInteractive(true);
  }, []);

  if (!interactive) {
    return (
      <dl className="grid gap-4 sm:grid-cols-2">
        {symbols.map((sym) => (
          <div
            key={sym.id}
            className="rounded-ui border-2 border-ink bg-surface p-5"
          >
            <dt className="flex items-center gap-3">
              <CareSymbolIcon id={sym.id} className="h-10 w-10 shrink-0 text-ink" />
              <span className="font-display text-lg text-ink">
                {sym.label}
              </span>
            </dt>
            <dd className="mt-3 space-y-1.5 text-sm text-ink">
              <p>
                <strong className="font-semibold">Meaning:</strong> {sym.meaning}
              </p>
              <p className="text-muted">
                <strong className="font-semibold text-ink">What we do:</strong>{' '}
                {sym.whatWeDo}
              </p>
            </dd>
          </div>
        ))}
      </dl>
    );
  }

  const active = symbols.find((s) => s.id === selectedId) ?? symbols[0];

  return (
    <div>
      {/* Woven satin label ribbon holding all 10 symbol buttons */}
      <div className="satin-ribbon rounded-ui px-4 py-6 sm:px-6">
        <p className="mb-4 text-center font-mono text-xs uppercase tracking-widest text-muted">
          Select a care-label mark to read it
        </p>
        <div
          role="group"
          aria-label="Garment care symbols"
          className="grid grid-cols-2 gap-2.5 sm:grid-cols-5"
        >
          {symbols.map((sym) => {
            const pressed = sym.id === active.id;
            return (
              <button
                key={sym.id}
                type="button"
                aria-pressed={pressed}
                onClick={() => setSelectedId(sym.id)}
                className={`flex flex-col items-center gap-2 rounded-ui border-2 px-3 py-3 text-center transition-colors ${
                  pressed
                    ? 'border-primary bg-tag text-ink shadow-xs'
                    : 'border-line bg-surface text-ink hover:border-ink hover:bg-paper'
                }`}
              >
                <CareSymbolIcon id={sym.id} className="h-10 w-10 text-ink" />
                <span className="font-mono text-[0.72rem] leading-tight">
                  {sym.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Hanging claim tag displaying the active symbol's meaning and what we do */}
      <div className="mx-auto mt-0 flex max-w-2xl flex-col items-center">
        <span className="h-7 w-[2px] bg-copper" aria-hidden="true" />
        <div
          className="claim-tag w-full px-6 pb-6 pt-8 sm:px-8"
          role="region"
          aria-live="polite"
          aria-label={active.label}
        >
          <span
            className="claim-tag-grommet absolute left-1/2 top-2.5 -translate-x-1/2"
            aria-hidden="true"
          />
          <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-ui border-2 border-ink bg-surface">
              <CareSymbolIcon id={active.id} className="h-14 w-14 text-ink" />
            </div>
            <div>
              <p className="eyebrow">{active.family}</p>
              <h3 className="mt-1 text-2xl text-ink">{active.label}</h3>
              <p className="mt-2 text-base text-ink">{active.meaning}</p>
              <p className="mt-2 border-t border-dashed border-ink/30 pt-2 text-base font-semibold text-primary-ink">
                {active.whatWeDo}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
