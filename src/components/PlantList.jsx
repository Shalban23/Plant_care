import { PlusCircle, Sprout } from 'lucide-react';
import { usePlants } from '../context/plantContextRef';
import PlantCard from './PlantCard';

const FILTER_OPTIONS = [
  { id: 'all', label: 'All' },
  { id: 'Needs Water', label: 'Needs Water' },
  { id: 'Healthy', label: 'Healthy' },
];

function PlantList() {
  const {
    plant_list,
    filteredPlants,
    statusFilter,
    setStatusFilter,
    searchQuery,
    setSearchQuery,
    setActiveNav,
    stats,
  } = usePlants();

  const getCountForFilter = (filterId) => {
    if (filterId === 'all') return stats.totalPlants;
    if (filterId === 'Needs Water') return stats.needsWaterCount;
    return stats.healthyCount;
  };

  const hasActiveFilters = statusFilter !== 'all' || searchQuery.trim() !== '';

  return (
    <section id="section-my-plants" className="flex flex-col gap-gutter-md">
      <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
        <div>
          <h2 className="font-headline text-headline-md text-on-surface">
            My Plants
          </h2>
          <p className="font-body text-body-sm text-on-surface-muted text-balance">
            Monitor moisture status and log watering
          </p>
        </div>

        {/* Filter Chips */}
        <div className="flex flex-wrap items-center gap-gutter-xs">
          {FILTER_OPTIONS.map((option) => {
            const isActive = statusFilter === option.id;
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => setStatusFilter(option.id)}
                className={`filter-chip px-3 py-1.5 rounded-full font-label text-label-sm transition-colors duration-state-change inline-flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-card border border-outline text-on-surface-muted hover:bg-surface-tint'
                }`}
              >
                <span>{option.label}</span>
                <span
                  className={`font-mono text-mono-sm ${
                    isActive ? 'text-on-primary/90' : 'text-on-surface-muted'
                  }`}
                >
                  ({getCountForFilter(option.id)})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Responsive Plant Cards Grid */}
      {filteredPlants.length > 0 ? (
        <div
          id="plants-grid"
          className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md items-stretch"
        >
          {filteredPlants.map(({ plant, index }) => (
            <PlantCard
              key={plant.id ?? `${plant.name}-${index}`}
              plant={plant}
              index={index}
            />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div
          id="plants-empty-state"
          className="bg-surface-card border border-outline rounded-lg p-gutter-xl text-center flex flex-col items-center justify-center gap-gutter-md"
        >
          <div className="w-20 h-20 rounded-full bg-primary-container text-primary flex items-center justify-center">
            <Sprout className="w-10 h-10" aria-hidden="true" />
          </div>
          <div className="max-w-sm">
            <h3 className="font-headline text-headline-md text-on-surface">
              {plant_list.length === 0
                ? 'Your GreenSpace is ready'
                : 'No matching plants found'}
            </h3>
            <p className="font-body text-body-sm text-on-surface-muted mt-1">
              {plant_list.length === 0
                ? 'Add your first plant using the Add New Plant form to start tracking watering schedules and growth.'
                : 'Try adjusting your search term or switching the status filter.'}
            </p>
          </div>
          {hasActiveFilters ? (
            <button
              type="button"
              onClick={() => {
                setStatusFilter('all');
                setSearchQuery('');
              }}
              className="px-4 py-2 rounded-md bg-primary-container text-on-primary-container font-label text-label-lg hover:bg-primary hover:text-on-primary transition-colors duration-state-change"
            >
              Reset Filters
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                const input = document.getElementById('add-plant-name');
                if (input) {
                  input.focus();
                } else {
                  setActiveNav('add-plant');
                }
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-primary text-on-primary font-label text-label-lg hover:bg-primary/90 transition-colors duration-state-change"
            >
              <PlusCircle className="w-4 h-4" />
              Add Your First Plant
            </button>
          )}
        </div>
      )}
    </section>
  );
}

export default PlantList;
