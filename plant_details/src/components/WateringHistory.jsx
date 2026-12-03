import { Droplets, History, Trash2 } from 'lucide-react';
import { usePlants } from '../context/plantContextRef';

function WateringHistory() {
  const { waterHistory, clearWaterHistory } = usePlants();

  const recentEntries = [...waterHistory].reverse();

  return (
    <section
      id="section-history"
      aria-label="Watering History"
      className="bg-surface-card border border-outline rounded-lg p-gutter-lg shadow-sm"
    >
      <div className="flex flex-wrap items-center justify-between gap-gutter-sm pb-gutter-md border-b border-outline">
        <div className="flex items-center gap-gutter-sm">
          <div className="w-10 h-10 rounded-md bg-primary-container text-primary flex items-center justify-center shrink-0">
            <History className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="font-headline text-headline-md text-on-surface">
              Watering History
            </h2>
            <p className="font-body text-body-sm text-on-surface-muted">
              Recent hydration activities across your plants
            </p>
          </div>
        </div>

        {recentEntries.length > 0 && (
          <button
            type="button"
            onClick={clearWaterHistory}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-cream border border-outline text-on-surface-muted hover:text-error hover:border-error font-label text-label-sm transition-colors duration-state-change"
          >
            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
            Clear History
          </button>
        )}
      </div>

      {recentEntries.length === 0 ? (
        <div className="py-gutter-xl text-center flex flex-col items-center justify-center gap-gutter-sm">
          <div className="w-12 h-12 rounded-full bg-surface-tint text-on-surface-muted flex items-center justify-center">
            <Droplets className="w-6 h-6" aria-hidden="true" />
          </div>
          <p className="font-body text-body-md text-on-surface-muted">
            No watering activity recorded yet. Mark a plant as watered to log it here.
          </p>
        </div>
      ) : (
        <ul className="mt-gutter-md divide-y divide-outline">
          {recentEntries.map((entry, idx) => (
            <li
              key={entry.id ?? `${entry.plant}-${entry.time}-${idx}`}
              className="py-3 flex flex-wrap items-center justify-between gap-gutter-sm"
            >
              <div className="flex items-center gap-gutter-sm min-w-0">
                <span className="w-9 h-9 rounded-full bg-primary-container text-primary flex items-center justify-center shrink-0">
                  <Droplets className="w-4 h-4" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-title text-title-md text-on-surface">
                      {entry.plant}
                    </span>
                    {entry.type && (
                      <span className="px-2 py-0.5 rounded-full bg-surface-tint text-on-surface-muted font-label text-label-sm">
                        {entry.type}
                      </span>
                    )}
                  </div>
                  <p className="font-body text-body-sm text-on-surface-muted">
                    Watered and marked healthy
                  </p>
                </div>
              </div>
              <span className="font-mono text-mono-sm text-on-surface-muted bg-surface-cream border border-outline px-2.5 py-1 rounded-sm shrink-0">
                {entry.time}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default WateringHistory;
