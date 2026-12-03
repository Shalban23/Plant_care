import { useRef, useState } from 'react';
import { CheckCircle2, ImagePlus, PlusCircle, Sprout, X } from 'lucide-react';
import { usePlants } from '../context/plantContextRef';
import { readAndCompressImage } from '../utils/imageUpload';

const PLANT_TYPE_PRESETS = [
  'Indoor',
  'Flowering',
  'Succulent',
  'Tropical',
  'Herb',
  'Fern',
  'Outdoor',
];

const FREQUENCY_PRESETS = [
  'Daily',
  'Every 2 days',
  'Every 3 days',
  'Weekly',
  'Every 2 weeks',
];

function PlantForm() {
  const { additem, storageWarning } = usePlants();

  const [plant_name, Setplant_name] = useState('');
  const [plant_type, Setplant_type] = useState('');
  const [watering_frequency, Setwatering_frequency] = useState('');
  const [plantImage, setPlantImage] = useState('');
  const [imageName, setImageName] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [isProcessingImage, setIsProcessingImage] = useState(false);

  const fileInputRef = useRef(null);

  const handleImageChange = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setErrorMsg('');
    setIsProcessingImage(true);
    try {
      const compressedDataUrl = await readAndCompressImage(file);
      setPlantImage(compressedDataUrl);
      setImageName(file.name);
    } catch (error) {
      setErrorMsg(error.message || 'Unable to process the selected image.');
    } finally {
      setIsProcessingImage(false);
    }
  };

  const clearImage = () => {
    setPlantImage('');
    setImageName('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    const result = additem({
      name: plant_name,
      type: plant_type,
      frequency: watering_frequency,
      image: plantImage,
    });

    if (!result.ok) {
      setErrorMsg(result.error);
      return;
    }

    Setplant_name('');
    Setplant_type('');
    Setwatering_frequency('');
    clearImage();
    setSuccessMsg(`${result.plant.name} added to your GreenSpace!`);
    setTimeout(() => setSuccessMsg(''), 3500);
  };

  return (
    <section
      id="section-add-plant"
      aria-label="Add New Plant"
      className="bg-surface-card border border-outline rounded-lg p-gutter-lg shadow-sm"
    >
      <div className="flex items-start gap-gutter-sm pb-gutter-md border-b border-outline">
        <div className="w-10 h-10 rounded-md bg-primary-container text-primary flex items-center justify-center shrink-0">
          <PlusCircle className="w-5 h-5" aria-hidden="true" />
        </div>
        <div>
          <h2 className="font-headline text-headline-md text-on-surface">
            Add New Plant
          </h2>
          <p className="font-body text-body-sm text-on-surface-muted">
            Add a plant with care schedule &amp; photo
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-gutter-md flex flex-col gap-gutter-md">
        {(errorMsg || storageWarning) && (
          <div
            role="alert"
            className="rounded-md bg-error-container text-on-error-container px-3 py-2.5 font-body text-body-sm"
          >
            {errorMsg || storageWarning}
          </div>
        )}

        {successMsg && (
          <div
            role="status"
            className="rounded-md bg-success-container text-on-success-container border border-outline px-3 py-2.5 font-body text-body-sm flex items-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Plant Name */}
        <div>
          <label
            htmlFor="add-plant-name"
            className="block font-label text-label-lg text-on-surface mb-1.5"
          >
            Plant Name
          </label>
          <div className="relative flex items-center">
            <Sprout
              className="w-4 h-4 text-on-surface-muted absolute left-3.5 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="add-plant-name"
              type="text"
              value={plant_name}
              onChange={(e) => Setplant_name(e.target.value)}
              placeholder="e.g., Monstera Deliciosa"
              className="w-full rounded-md border border-outline bg-surface-cream pl-10 pr-3.5 py-2.5 text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:bg-surface-card focus:ring-2 focus:ring-primary/20 transition-colors"
            />
          </div>
        </div>

        {/* Plant Type (Selectable presets + custom input) */}
        <div>
          <label
            htmlFor="add-plant-type"
            className="block font-label text-label-lg text-on-surface mb-1.5"
          >
            Plant Type
          </label>
          <input
            id="add-plant-type"
            type="text"
            list="plant-type-presets"
            value={plant_type}
            onChange={(e) => Setplant_type(e.target.value)}
            placeholder="Select or enter plant type"
            className="w-full rounded-md border border-outline bg-surface-cream px-3.5 py-2.5 text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:bg-surface-card focus:ring-2 focus:ring-primary/20 transition-colors"
          />
          <datalist id="plant-type-presets">
            {PLANT_TYPE_PRESETS.map((preset) => (
              <option key={preset} value={preset} />
            ))}
          </datalist>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {PLANT_TYPE_PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => Setplant_type(preset)}
                className={`px-2.5 py-1 rounded-full font-label text-label-sm transition-colors ${
                  plant_type === preset
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-tint text-on-surface-muted hover:bg-primary-container hover:text-on-primary-container'
                }`}
              >
                {preset}
              </button>
            ))}
          </div>
        </div>

        {/* Watering Frequency */}
        <div>
          <label
            htmlFor="add-plant-frequency"
            className="block font-label text-label-lg text-on-surface mb-1.5"
          >
            Watering Frequency
          </label>
          <input
            id="add-plant-frequency"
            type="text"
            list="watering-frequency-presets"
            value={watering_frequency}
            onChange={(e) => Setwatering_frequency(e.target.value)}
            placeholder="e.g., Every 3 days"
            className="w-full rounded-md border border-outline bg-surface-cream px-3.5 py-2.5 text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:bg-surface-card focus:ring-2 focus:ring-primary/20 transition-colors"
          />
          <datalist id="watering-frequency-presets">
            {FREQUENCY_PRESETS.map((freq) => (
              <option key={freq} value={freq} />
            ))}
          </datalist>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {FREQUENCY_PRESETS.map((freq) => (
              <button
                key={freq}
                type="button"
                onClick={() => Setwatering_frequency(freq)}
                className={`px-2.5 py-1 rounded-full font-label text-label-sm transition-colors ${
                  watering_frequency === freq
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-tint text-on-surface-muted hover:bg-primary-container hover:text-on-primary-container'
                }`}
              >
                {freq}
              </button>
            ))}
          </div>
        </div>

        {/* Image Upload */}
        <div>
          <label
            htmlFor="add-plant-image"
            className="block font-label text-label-lg text-on-surface mb-1.5"
          >
            Plant Photo
          </label>

          {plantImage ? (
            <div className="relative rounded-md overflow-hidden border border-outline bg-surface-cream">
              <img
                src={plantImage}
                alt={imageName || 'Plant preview'}
                className="w-full h-40 object-cover"
              />
              <button
                type="button"
                onClick={clearImage}
                aria-label="Remove uploaded image"
                className="absolute top-2 right-2 inline-flex items-center justify-center w-8 h-8 rounded-full bg-surface-card/95 border border-outline text-on-surface hover:text-error shadow-sm transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="px-3 py-1.5 bg-surface-card border-t border-outline flex items-center justify-between gap-2">
                <span className="font-label text-label-sm text-on-surface-muted truncate">
                  {imageName || 'Uploaded photo'}
                </span>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="font-label text-label-sm text-primary hover:underline shrink-0"
                >
                  Change
                </button>
              </div>
            </div>
          ) : (
            <label
              htmlFor="add-plant-image"
              className="flex flex-col items-center justify-center gap-2 rounded-md border-2 border-dashed border-outline hover:border-primary bg-surface-cream px-4 py-5 cursor-pointer transition-colors text-center"
            >
              <div className="w-10 h-10 rounded-full bg-primary-container text-primary flex items-center justify-center">
                <ImagePlus className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <span className="font-label text-label-lg text-primary block">
                  {isProcessingImage ? 'Processing photo...' : 'Upload plant image'}
                </span>
                <span className="font-body text-body-sm text-on-surface-muted">
                  PNG, JPG, or WEBP
                </span>
              </div>
            </label>
          )}

          <input
            ref={fileInputRef}
            id="add-plant-image"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="sr-only"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isProcessingImage}
          className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-primary text-on-primary py-3 px-4 font-label text-label-lg hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:opacity-60 transition-colors duration-state-change shadow-sm"
        >
          <PlusCircle className="w-4 h-4" aria-hidden="true" />
          Add New Plant
        </button>
      </form>
    </section>
  );
}

export default PlantForm;
