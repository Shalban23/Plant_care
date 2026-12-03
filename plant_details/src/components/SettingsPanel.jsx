import { useState } from 'react';
import { CheckCircle2, LogOut, Settings, Trash2 } from 'lucide-react';
import { usePlants } from '../context/plantContextRef';

function SettingsPanel() {
  const {
    profile,
    setProfile,
    authUser,
    logout,
    Setplant_list,
    clearWaterHistory,
    stats,
    waterHistory,
  } = usePlants();

  const [name, setName] = useState(profile.name || 'Maya Lin');
  const [role, setRole] = useState(profile.role || 'Home Botanist');
  const [savedNotice, setSavedNotice] = useState(false);

  const handleSaveProfile = (event) => {
    event.preventDefault();
    setProfile((prev) => ({
      ...prev,
      name: name.trim() || 'Maya Lin',
      role: role.trim() || 'Home Botanist',
    }));
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  const handleResetAll = () => {
    if (window.confirm('Clear all plants and watering history from this browser?')) {
      Setplant_list([]);
      clearWaterHistory();
    }
  };

  return (
    <section
      id="section-settings"
      aria-label="GreenSpace Settings"
      className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start"
    >
      <div className="lg:col-span-7 bg-surface-card border border-outline rounded-lg p-gutter-lg shadow-sm">
        <div className="flex items-center gap-gutter-sm pb-gutter-md border-b border-outline">
          <div className="w-10 h-10 rounded-md bg-primary-container text-primary flex items-center justify-center">
            <Settings className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="font-headline text-headline-md text-on-surface">
              Profile Preferences
            </h2>
            <p className="font-body text-body-sm text-on-surface-muted">
              Customize your GreenSpace profile details
            </p>
          </div>
        </div>

        <form onSubmit={handleSaveProfile} className="mt-gutter-md flex flex-col gap-gutter-md">
          {savedNotice && (
            <div className="rounded-md bg-success-container text-on-success-container border border-outline px-3 py-2 font-body text-body-sm flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
              Profile updated!
            </div>
          )}

          <div>
            <label
              htmlFor="settings-name"
              className="block font-label text-label-lg text-on-surface mb-1"
            >
              Display Name
            </label>
            <input
              id="settings-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-md border border-outline bg-surface-cream px-3.5 py-2.5 text-body-md text-on-surface focus:border-primary focus:bg-surface-card focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <div>
            <label
              htmlFor="settings-role"
              className="block font-label text-label-lg text-on-surface mb-1"
            >
              Title / Role
            </label>
            <input
              id="settings-role"
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full rounded-md border border-outline bg-surface-cream px-3.5 py-2.5 text-body-md text-on-surface focus:border-primary focus:bg-surface-card focus:ring-2 focus:ring-primary/20"
            />
          </div>

          <button
            type="submit"
            className="self-start px-5 py-2.5 rounded-md bg-primary text-on-primary font-label text-label-lg hover:bg-primary/90 transition-colors"
          >
            Save Profile
          </button>
        </form>
        <div className="mt-gutter-lg pt-gutter-md flex flex-wrap items-center gap-gutter-sm border-t border-outline justify-between">
          {authUser?.email && (
            <span className="font-body text-body-sm text-on-surface-muted">
              Signed in as <strong className="text-on-surface">{authUser.email}</strong>
            </span>
          )}
          <button
            type="button"
            onClick={logout}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-surface-tint text-on-surface hover:bg-error-container hover:text-on-error-container font-label text-label-lg transition-colors"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </div>

      <div className="lg:col-span-5 bg-surface-card border border-outline rounded-lg p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
        <div>
          <h3 className="font-headline text-headline-md text-on-surface">
            Collection Storage
          </h3>
          <p className="font-body text-body-sm text-on-surface-muted">
            Your plants and watering logs are stored locally in your browser.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-gutter-sm">
          <div className="p-gutter-md rounded-md bg-surface-cream border border-outline">
            <p className="font-label text-label-sm text-on-surface-muted">Saved Plants</p>
            <p className="font-metric text-headline-lg text-on-surface mt-1">
              {stats.totalPlants}
            </p>
          </div>
          <div className="p-gutter-md rounded-md bg-surface-cream border border-outline">
            <p className="font-label text-label-sm text-on-surface-muted">History Logs</p>
            <p className="font-metric text-headline-lg text-on-surface mt-1">
              {waterHistory.length}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleResetAll}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-md bg-error-container text-on-error-container font-label text-label-lg hover:bg-error hover:text-on-error transition-colors"
        >
          <Trash2 className="w-4 h-4" />
          Clear All Saved Data
        </button>
      </div>
    </section>
  );
}

export default SettingsPanel;
