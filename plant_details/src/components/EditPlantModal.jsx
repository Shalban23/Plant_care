import { useRef, useState } from 'react';
import { ImagePlus, Save, X } from 'lucide-react';
import { usePlants } from '../context/plantContextRef';
import { readAndCompressImage } from '../utils/imageUpload';

function EditPlantDialog({ editingPlant, onClose, onUpdate }) {
  const [name, setName] = useState(editingPlant.plant.name || '');
  const [type, setType] = useState(editingPlant.plant.type || '');
  const [frequency, setFrequency] = useState(editingPlant.plant.frequency || '');
  const [image, setImage] = useState(editingPlant.plant.image || '');
  const [isWatered, setIsWatered] = useState(Boolean(editingPlant.plant.isWatered));
  const [errorMsg, setErrorMsg] = useState('');
  const fileInputRef = useRef(null);

  const handleImageChange = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setErrorMsg('');
    try {
      const dataUrl = await readAndCompressImage(file);
      setImage(dataUrl);
    } catch (error) {
      setErrorMsg(error.message || 'Unable to process image.');
    }
  };

  const handleSave = (event) => {
    event.preventDefault();
    const res = onUpdate(editingPlant.index, {
      name,
      type,
      frequency,
      image,
      isWatered,
    });

    if (!res.ok) {
      setErrorMsg(res.error);
      return;
    }
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-on-surface/40 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-plant-title"
    >
      <div className="w-full max-w-md bg-surface-card border border-outline rounded-lg shadow-xl p-gutter-lg max-h-[90vh] overflow-y-auto greenspace-scroll">
        <div className="flex items-center justify-between pb-gutter-sm border-b border-outline">
          <h2 id="edit-plant-title" className="font-headline text-headline-md text-on-surface">
            Edit Plant Details
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close edit modal"
            className="inline-flex items-center justify-center w-8 h-8 rounded-md text-on-surface-muted hover:bg-surface-tint hover:text-on-surface transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSave} className="mt-gutter-md flex flex-col gap-gutter-md">
          {errorMsg && (
            <div className="rounded-md bg-error-container text-on-error-container px-3 py-2 font-body text-body-sm">
              {errorMsg}
            </div>
          )}

          <div>
            <label
              htmlFor="edit-plant-name"
              className="block font-label text-label-lg text-on-surface mb-1"
            >
              Plant Name
            </label>
            <input
              id="edit-plant-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-md border border-outline bg-surface-cream px-3.5 py-2 text-body-md text-on-surface focus:border-primary focus:bg-surface-card focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <div>
            <label
              htmlFor="edit-plant-type"
              className="block font-label text-label-lg text-on-surface mb-1"
            >
              Plant Type
            </label>
            <input
              id="edit-plant-type"
              type="text"
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full rounded-md border border-outline bg-surface-cream px-3.5 py-2 text-body-md text-on-surface focus:border-primary focus:bg-surface-card focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <div>
            <label
              htmlFor="edit-plant-frequency"
              className="block font-label text-label-lg text-on-surface mb-1"
            >
              Watering Frequency
            </label>
            <input
              id="edit-plant-frequency"
              type="text"
              value={frequency}
              onChange={(e) => setFrequency(e.target.value)}
              className="w-full rounded-md border border-outline bg-surface-cream px-3.5 py-2 text-body-md text-on-surface focus:border-primary focus:bg-surface-card focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <div className="flex items-center gap-2.5">
            <input
              id="edit-plant-watered"
              type="checkbox"
              checked={isWatered}
              onChange={(e) => setIsWatered(e.target.checked)}
              className="rounded border-outline-strong text-primary focus:ring-primary"
            />
            <label
              htmlFor="edit-plant-watered"
              className="font-label text-label-lg text-on-surface"
            >
              Currently watered (Healthy)
            </label>
          </div>

          <div>
            <span className="block font-label text-label-lg text-on-surface mb-1">
              Plant Photo
            </span>
            {image ? (
              <div className="relative rounded-md overflow-hidden border border-outline">
                <img src={image} alt={name} className="w-full h-36 object-cover" />
                <div className="p-2 bg-surface-cream border-t border-outline flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="font-label text-label-sm text-primary hover:underline"
                  >
                    Replace photo
                  </button>
                  <button
                    type="button"
                    onClick={() => setImage('')}
                    className="font-label text-label-sm text-error hover:underline"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full flex items-center justify-center gap-2 rounded-md border border-dashed border-outline bg-surface-cream py-3 font-label text-label-lg text-primary hover:border-primary transition-colors"
              >
                <ImagePlus className="w-4 h-4" />
                Upload photo
              </button>
            )}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="sr-only"
            />
          </div>

          <div className="flex items-center justify-end gap-gutter-sm pt-gutter-sm border-t border-outline">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-md bg-surface-tint text-on-surface font-label text-label-lg hover:bg-outline transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-primary text-on-primary font-label text-label-lg hover:bg-primary/90 transition-colors"
            >
              <Save className="w-4 h-4" />
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function EditPlantModal() {
  const { editingPlant, setEditingPlant, updatePlant } = usePlants();

  if (!editingPlant) return null;

  return (
    <EditPlantDialog
      key={editingPlant.plant.id ?? editingPlant.index}
      editingPlant={editingPlant}
      onClose={() => setEditingPlant(null)}
      onUpdate={updatePlant}
    />
  );
}

export default EditPlantModal;
