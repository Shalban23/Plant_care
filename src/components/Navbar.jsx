import { useEffect, useRef, useState } from 'react';
import { Bell, CheckCircle2, Droplets, Menu, Search } from 'lucide-react';
import { usePlants } from '../context/plantContextRef';
import UserAvatar from './UserAvatar';

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good Morning, Plant Lover! 🌱';
  if (hour < 17) return 'Good Afternoon, Plant Lover! 🌱';
  return 'Good Evening, Plant Lover! 🌱';
}

function getFormattedDate() {
  return new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  });
}

function Navbar() {
  const {
    plant_list,
    searchQuery,
    setSearchQuery,
    setMobileMenuOpen,
    setActiveNav,
    markWatered,
    profile,
    stats,
  } = usePlants();

  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const notificationRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setNotificationsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const plantsNeedingWater = plant_list
    .map((plant, index) => ({ plant, index }))
    .filter(({ plant }) => !plant.isWatered);

  const subtitleText =
    stats.totalPlants === 0
      ? `${getFormattedDate()} · Add your first plant to start tracking care`
      : stats.needsWaterCount === 0
      ? `${getFormattedDate()} · All ${stats.totalPlants} plants are hydrated and thriving`
      : `${getFormattedDate()} · ${stats.needsWaterCount} ${
          stats.needsWaterCount === 1 ? 'plant is' : 'plants are'
        } ready for hydration`;

  return (
    <header className="sticky top-0 z-20 bg-surface/95 backdrop-blur-sm border-b border-outline px-gutter-md sm:px-gutter-lg py-gutter-md">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-gutter-md">
        <div className="flex items-center gap-gutter-md min-w-0">
          <button
            type="button"
            id="mobile-menu-btn"
            aria-label="Open navigation"
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md bg-surface-card border border-outline text-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary shrink-0"
          >
            <Menu className="w-5 h-5" />
          </button>
          <div className="min-w-0">
            <h1 className="font-headline text-headline-md sm:text-headline-lg text-on-surface text-balance truncate">
              {getGreeting()}
            </h1>
            <p className="font-body text-body-sm text-on-surface-muted text-balance">
              {subtitleText}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-gutter-sm sm:gap-gutter-md w-full sm:w-auto justify-end">
          {/* Search Bar */}
          <label className="relative flex items-center flex-1 sm:flex-initial sm:w-72">
            <span className="sr-only font-label text-label-sm">Search plants</span>
            <span
              aria-hidden="true"
              className="absolute left-3.5 text-on-surface-muted pointer-events-none flex items-center"
            >
              <Search className="w-4 h-4" />
            </span>
            <input
              id="plant-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search plants..."
              className="w-full rounded-full border border-outline bg-surface-card pl-10 pr-gutter-md py-2 text-body-md text-on-surface placeholder:text-on-surface-muted focus:border-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change"
            />
          </label>

          {/* Notification Button & Popover */}
          <div className="relative" ref={notificationRef}>
            <button
              type="button"
              id="notification-btn"
              aria-label="Notifications"
              aria-expanded={notificationsOpen}
              onClick={() => setNotificationsOpen((prev) => !prev)}
              className="relative inline-flex items-center justify-center w-10 h-10 rounded-full bg-surface-card border border-outline text-on-surface-muted transition-colors duration-state-change ease-state-change hover:bg-primary-container hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary shrink-0"
            >
              <Bell className="w-4 h-4" />
              {stats.needsWaterCount > 0 && (
                <span className="absolute top-2 right-2.5 w-2 h-2 rounded-full bg-accent" />
              )}
            </button>

            {notificationsOpen && (
              <div className="absolute right-0 mt-2 w-80 bg-surface-card border border-outline rounded-lg shadow-lg p-gutter-md z-30">
                <div className="flex items-center justify-between pb-gutter-sm border-b border-outline">
                  <span className="font-title text-title-md text-on-surface">
                    Watering Reminders
                  </span>
                  <span className="font-mono text-mono-sm px-2 py-0.5 rounded-full bg-primary-container text-on-primary-container">
                    {plantsNeedingWater.length}
                  </span>
                </div>

                {plantsNeedingWater.length === 0 ? (
                  <div className="py-gutter-md flex items-center gap-gutter-sm text-on-surface-muted">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                    <p className="font-body text-body-sm">
                      All your plants are watered and healthy!
                    </p>
                  </div>
                ) : (
                  <ul className="mt-gutter-sm max-h-64 overflow-y-auto greenspace-scroll divide-y divide-outline">
                    {plantsNeedingWater.map(({ plant, index }) => (
                      <li
                        key={plant.id ?? index}
                        className="py-2.5 flex items-center justify-between gap-gutter-sm"
                      >
                        <div className="min-w-0">
                          <p className="font-label text-label-lg text-on-surface truncate">
                            {plant.name}
                          </p>
                          <p className="font-body text-body-sm text-on-surface-muted truncate">
                            {plant.type} · {plant.frequency}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => markWatered(index)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-sm bg-primary text-on-primary font-label text-label-sm hover:bg-primary/90 transition-colors shrink-0"
                        >
                          <Droplets className="w-3.5 h-3.5" />
                          Water
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          {/* Top Bar User Avatar */}
          <button
            type="button"
            onClick={() => setActiveNav('settings')}
            aria-label="Open profile settings"
            className="rounded-full border border-outline hover:border-primary transition-colors shrink-0"
          >
            <UserAvatar src={profile.avatarUrl} name={profile.name} className="w-10 h-10" />
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
