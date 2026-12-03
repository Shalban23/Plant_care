import { CloudRain, Droplets, HeartPulse, Sprout } from 'lucide-react';
import { usePlants } from '../context/plantContextRef';

function PlantStats() {
  const { stats } = usePlants();

  const categoryWord = stats.categoriesCount === 1 ? 'category' : 'categories';

  return (
    <section
      id="section-overview"
      aria-label="Plant Care Overview"
      className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-lg items-stretch"
    >
      {/* Stat 1: Total Plants */}
      <article className="h-full bg-surface-card border border-outline rounded-lg p-gutter-lg shadow-sm transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 flex flex-col justify-between">
        <header className="flex items-start justify-between gap-gutter-sm">
          <div>
            <p className="font-label text-label-sm text-on-surface-muted">
              Total Plants
            </p>
            <p
              id="stat-total"
              className="font-metric text-metric-lg text-on-surface tabular-nums mt-gutter-xs"
            >
              {stats.totalPlants}
            </p>
          </div>
          <div className="w-12 h-12 rounded-md bg-primary-container text-primary flex items-center justify-center shrink-0">
            <Sprout className="w-6 h-6" aria-hidden="true" />
          </div>
        </header>
        <p className="font-body text-body-sm text-on-surface-muted mt-gutter-md">
          {stats.totalPlants === 0
            ? 'No botanical categories yet'
            : `Across ${stats.categoriesCount} botanical ${categoryWord}`}
        </p>
      </article>

      {/* Stat 2: Plants Watered Today */}
      <article className="h-full bg-surface-card border border-outline rounded-lg p-gutter-lg shadow-sm transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 flex flex-col justify-between">
        <header className="flex items-start justify-between gap-gutter-sm">
          <div>
            <p className="font-label text-label-sm text-on-surface-muted">
              Plants Watered Today
            </p>
            <p
              id="stat-watered"
              className="font-metric text-metric-lg text-on-surface tabular-nums mt-gutter-xs"
            >
              {stats.wateredToday}
            </p>
          </div>
          <div className="w-12 h-12 rounded-md bg-primary-container text-primary flex items-center justify-center shrink-0">
            <Droplets className="w-6 h-6" aria-hidden="true" />
          </div>
        </header>
        <p className="font-body text-body-sm text-on-surface-muted mt-gutter-md">
          {stats.wateredToday > 0
            ? 'Hydration routine on track'
            : 'Ready for today’s watering'}
        </p>
      </article>

      {/* Stat 3: Need Watering */}
      <article className="h-full bg-surface-card border border-outline rounded-lg p-gutter-lg shadow-sm transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 flex flex-col justify-between">
        <header className="flex items-start justify-between gap-gutter-sm">
          <div>
            <p className="font-label text-label-sm text-on-surface-muted">
              Need Watering
            </p>
            <p
              id="stat-needs-water"
              className="font-metric text-metric-lg text-on-warning-container tabular-nums mt-gutter-xs"
            >
              {stats.needsWaterCount}
            </p>
          </div>
          <div className="w-12 h-12 rounded-md bg-warning-container text-on-warning-container flex items-center justify-center shrink-0">
            <CloudRain className="w-6 h-6" aria-hidden="true" />
          </div>
        </header>
        <p className="font-body text-body-sm text-on-surface-muted mt-gutter-md">
          {stats.needsWaterCount === 0
            ? 'All caught up on watering'
            : 'Due for hydration today'}
        </p>
      </article>

      {/* Stat 4: Healthy Plants */}
      <article className="h-full bg-surface-card border border-outline rounded-lg p-gutter-lg shadow-sm transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 flex flex-col justify-between">
        <header className="flex items-start justify-between gap-gutter-sm">
          <div>
            <p className="font-label text-label-sm text-on-surface-muted">
              Healthy Plants
            </p>
            <p
              id="stat-healthy"
              className="font-metric text-metric-lg text-primary tabular-nums mt-gutter-xs"
            >
              {stats.healthyCount}
            </p>
          </div>
          <div className="w-12 h-12 rounded-md bg-primary-container text-primary flex items-center justify-center shrink-0">
            <HeartPulse className="w-6 h-6" aria-hidden="true" />
          </div>
        </header>
        <p className="font-body text-body-sm text-on-surface-muted mt-gutter-md">
          Thriving moisture balance
        </p>
      </article>
    </section>
  );
}

export default PlantStats;
