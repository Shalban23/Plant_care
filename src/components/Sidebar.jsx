import {
  ChevronRight,
  History,
  LayoutDashboard,
  Leaf,
  LogOut,
  PlusCircle,
  Settings,
  Sprout,
  X,
} from 'lucide-react';
import { usePlants } from '../context/plantContextRef';
import UserAvatar from './UserAvatar';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'plants', label: 'My Plants', icon: Sprout },
  { id: 'add-plant', label: 'Add New Plant', icon: PlusCircle },
  { id: 'history', label: 'Watering History', icon: History },
  { id: 'settings', label: 'Settings', icon: Settings },
];

function SidebarContent({ onCloseMobile }) {
  const { activeNav, setActiveNav, profile, stats, logout } = usePlants();

  const handleSelectNav = (id) => {
    setActiveNav(id);
    if (onCloseMobile) onCloseMobile();
  };

  return (
    <>
      {/* Brand Logo */}
      <div className="px-gutter-lg py-gutter-lg flex items-center justify-between gap-gutter-sm border-b border-outline">
        <div className="flex items-center gap-gutter-sm">
          <div className="w-10 h-10 rounded-md bg-primary text-on-primary flex items-center justify-center shadow-sm">
            <Leaf className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <span className="font-headline text-headline-md text-on-surface block leading-none">
              GreenSpace
            </span>
            <span className="font-label text-label-sm text-on-surface-muted">
              Smart Plant Care
            </span>
          </div>
        </div>
        {onCloseMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation"
            className="lg:hidden inline-flex items-center justify-center w-8 h-8 rounded-md text-on-surface-muted hover:bg-surface-tint hover:text-on-surface transition-colors duration-state-change"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Primary Nav */}
      <nav
        className="flex-1 px-gutter-md py-gutter-lg flex flex-col gap-gutter-xs"
        aria-label="Main navigation"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeNav === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSelectNav(item.id)}
              className={`nav-item w-full flex items-center justify-between gap-gutter-sm px-gutter-md py-3 rounded-md font-label text-label-lg transition-colors duration-state-change ease-state-change text-left ${
                isActive
                  ? 'bg-primary-container text-on-primary-container'
                  : 'text-on-surface-muted hover:bg-surface-tint hover:text-on-surface'
              }`}
            >
              <span className="flex items-center gap-gutter-sm">
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </span>
              {item.id === 'plants' && stats.totalPlants > 0 && (
                <span
                  className={`font-mono text-mono-sm px-2 py-0.5 rounded-full ${
                    isActive
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-tint text-on-surface-muted'
                  }`}
                >
                  {stats.totalPlants}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Bottom User Profile & Logout */}
      <div className="p-gutter-md border-t border-outline flex flex-col gap-gutter-xs">
        <button
          type="button"
          onClick={() => handleSelectNav('settings')}
          className="w-full flex items-center gap-gutter-sm p-gutter-sm rounded-md bg-surface-card border border-outline hover:border-outline-strong transition-colors duration-state-change text-left"
        >
          <UserAvatar src={profile.avatarUrl} name={profile.name} className="w-10 h-10" />
          <div className="min-w-0 flex-1">
            <p className="font-title text-title-md text-on-surface truncate">
              {profile.name}
            </p>
            <p className="font-label text-label-sm text-on-surface-muted truncate">
              {profile.role}
            </p>
          </div>
          <ChevronRight className="w-4 h-4 text-on-surface-muted shrink-0" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => {
            if (onCloseMobile) onCloseMobile();
            logout();
          }}
          className="w-full flex items-center justify-center gap-2 px-gutter-md py-2 rounded-md text-on-surface-muted hover:bg-error-container hover:text-on-error-container font-label text-label-sm transition-colors duration-state-change"
        >
          <LogOut className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Sign Out</span>
        </button>
      </div>
    </>
  );
}

function Sidebar() {
  const { mobileMenuOpen, setMobileMenuOpen } = usePlants();

  return (
    <>
      {/* Desktop Left Sidebar Navigation */}
      <aside
        id="desktop-sidebar"
        className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 bg-surface-cream border-r border-outline min-h-screen sticky top-0 h-screen"
      >
        <SidebarContent />
      </aside>

      {/* Mobile & Tablet Collapsible Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden flex">
          <div
            className="fixed inset-0 bg-on-surface/30 backdrop-blur-[1px]"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <aside
            aria-label="Mobile navigation"
            className="relative z-50 w-72 max-w-[85vw] flex flex-col bg-surface-cream border-r border-outline h-full shadow-xl"
          >
            <SidebarContent onCloseMobile={() => setMobileMenuOpen(false)} />
          </aside>
        </div>
      )}
    </>
  );
}

export default Sidebar;
