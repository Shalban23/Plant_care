import {
  Check,
  Clock,
  Droplets,
  Leaf,
  Pencil,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import { usePlants } from '../context/plantContextRef';

function formatLastWatered(dateStr) {
  if (!dateStr) return null;
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return null;
  return parsed.toLocaleString([], {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function PlantCard({ plant, index }) {
  const { markWatered, resetWaterStatus, deletePlant, setEditingPlant } =
    usePlants();

  const lastWateredLabel = formatLastWatered(plant.lastWateredDate);

  return (
    <article className="h-full bg-surface-card border border-outline rounded-lg overflow-hidden shadow-sm transition-all duration-state-change ease-state-change hover:-translate-y-0.5 hover:shadow-md flex flex-col justify-between">
      {/* Plant Image Header */}
      <div className="relative h-44 w-full bg-primary-container/60 border-b border-outline overflow-hidden">
        {plant.image ? (
          <img
            src={plant.image}
            alt={plant.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-primary/70 bg-gradient-to-br from-primary-container to-surface-cream">
            <div className="w-14 h-14 rounded-full bg-surface-card border border-outline flex items-center justify-center shadow-sm">
              <Leaf className="w-7 h-7 text-primary" aria-hidden="true" />
            </div>
            <span className="font-label text-label-sm text-on-surface-muted">
              No photo uploaded
            </span>
          </div>
        )}

        {/* Status Pill */}
        <span
          className={`absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-label text-label-sm shadow-sm ${
            plant.isWatered
              ? 'bg-success-container text-on-success-container border border-outline'
              : 'bg-warning-container text-on-warning-container'
          }`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${
              plant.isWatered ? 'bg-primary' : 'bg-warning'
            }`}
          />
          {plant.isWatered ? 'Healthy' : 'Needs Water'}
        </span>

        {/* Edit & Delete Actions */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setEditingPlant({ plant, index })}
            aria-label={`Edit ${plant.name}`}
            title="Edit plant"
            className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-surface-card/95 border border-outline text-on-surface-muted hover:text-primary hover:border-primary transition-colors duration-state-change shadow-sm"
          >
            <Pencil className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => deletePlant(index)}
            aria-label={`Delete ${plant.name}`}
            title="Delete plant"
            className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-surface-card/95 border border-outline text-on-surface-muted hover:text-error hover:border-error transition-colors duration-state-change shadow-sm"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-gutter-md flex-1 flex flex-col justify-between gap-gutter-md">
        <div>
          <div className="flex items-start justify-between gap-gutter-sm">
            <h3 className="font-title text-title-md text-on-surface leading-snug">
              {plant.name}
            </h3>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-surface-tint text-on-surface-muted font-label text-label-sm shrink-0">
              {plant.type}
            </span>
          </div>

          <div className="mt-gutter-sm flex flex-col gap-1">
            <div className="flex items-center gap-2 text-on-surface-muted">
              <Clock className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
              <span className="font-body text-body-sm">
                Watering: <strong className="font-medium text-on-surface">{plant.frequency}</strong>
              </span>
            </div>
            {lastWateredLabel && (
              <p className="font-mono text-mono-sm text-on-surface-muted pl-6">
                Last watered: {lastWateredLabel}
              </p>
            )}
          </div>
        </div>

        {/* Mark as Watered Action */}
        <div className="flex items-center gap-gutter-sm pt-gutter-xs">
          {plant.isWatered ? (
            <>
              <button
                type="button"
                disabled
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-primary-container text-on-primary-container font-label text-label-lg cursor-default"
              >
                <Check className="w-4 h-4" aria-hidden="true" />
                Watered
              </button>
              <button
                type="button"
                onClick={() => resetWaterStatus(index)}
                title="Mark as needs watering again"
                aria-label={`Mark ${plant.name} as needs water`}
                className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-surface-cream border border-outline text-on-surface-muted hover:bg-warning-container hover:text-on-warning-container transition-colors duration-state-change"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={() => markWatered(index)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-primary text-on-primary font-label text-label-lg hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change"
            >
              <Droplets className="w-4 h-4" aria-hidden="true" />
              Mark as Watered
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export default PlantCard;
