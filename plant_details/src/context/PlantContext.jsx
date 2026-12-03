import { useEffect, useMemo, useState } from 'react';
import { plantContext } from './plantContextRef';

const DEFAULT_AVATAR_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrBuVUwPnjvskM98FznjEL59x32AnsF-KKlfP0yrmucOxq0ud_SNHWkB42URs2BvoXEfvVvq-NrJl4f_O6D6iDaWfphd5YG9i9chHi1sWGDQfEDMaedvILO_9ZFhVde3eRYMhkcGg0hKggV22bf5PegGLEjS2iee3bR2vqyPOu1RB59MtnxKQpSFjeqLxNJ_xkIei1o0nwG0PU0n9WoN-JThvKidv2JQkaKhcgYykNP1nZHEXhbp';

const DEFAULT_PROFILE = {
  name: 'Maya Lin',
  role: 'Home Botanist',
  avatarUrl: DEFAULT_AVATAR_URL,
};

function readStorageArray(key) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error(`Failed to read "${key}" from localStorage:`, error);
    return [];
  }
}

function readStorageObject(key, fallback = null) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : fallback;
  } catch (error) {
    console.error(`Failed to read "${key}" from localStorage:`, error);
    return fallback;
  }
}

function isSameLocalDay(dateValue, referenceDate = new Date()) {
  if (!dateValue) return false;
  const parsed = new Date(dateValue);
  if (Number.isNaN(parsed.getTime())) return false;
  return parsed.toDateString() === referenceDate.toDateString();
}

export function PlantProvider({ children }) {
  const [plant_list, Setplant_list] = useState(() => readStorageArray('plants'));
  const [waterHistory, setWaterHistory] = useState(() =>
    readStorageArray('waterHistory')
  );
  const [profile, setProfile] = useState(() => ({
    ...DEFAULT_PROFILE,
    ...(readStorageObject('greenspace_profile', {}) || {}),
  }));
  const [authUser, setAuthUser] = useState(() =>
    readStorageObject('greenspace_auth', null)
  );
  const [registeredUsers, setRegisteredUsers] = useState(() =>
    readStorageArray('greenspace_users')
  );

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [activeNav, setActiveNav] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [editingPlant, setEditingPlant] = useState(null);
  const [storageWarning, setStorageWarning] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem('plants', JSON.stringify(plant_list));
      localStorage.setItem('waterHistory', JSON.stringify(waterHistory));
      localStorage.setItem('greenspace_profile', JSON.stringify(profile));
      localStorage.setItem('greenspace_users', JSON.stringify(registeredUsers));
      if (authUser) {
        localStorage.setItem('greenspace_auth', JSON.stringify(authUser));
      } else {
        localStorage.removeItem('greenspace_auth');
      }
    } catch (error) {
      console.error('Failed to persist data to localStorage:', error);
    }
  }, [plant_list, waterHistory, profile, authUser, registeredUsers]);

  const tryPersistCheck = (nextPlants) => {
    try {
      localStorage.setItem('plants', JSON.stringify(nextPlants));
      if (storageWarning) setStorageWarning('');
      return true;
    } catch {
      setStorageWarning(
        'Browser storage limit reached. Try using a smaller plant image.'
      );
      return false;
    }
  };

  const login = ({ email, password }) => {
    const trimmedEmail = (email ?? '').trim().toLowerCase();
    const trimmedPassword = (password ?? '').trim();

    if (!trimmedEmail || !trimmedPassword) {
      return { ok: false, error: 'Please enter both email and password.' };
    }

    const existingUser = registeredUsers.find(
      (u) => u.email.toLowerCase() === trimmedEmail
    );

    if (existingUser) {
      if (existingUser.password !== trimmedPassword) {
        return { ok: false, error: 'Incorrect password for this account.' };
      }
      const session = {
        email: existingUser.email,
        name: existingUser.name,
        role: existingUser.role || 'Home Botanist',
        loggedInAt: new Date().toISOString(),
      };
      setAuthUser(session);
      setProfile((prev) => ({
        ...prev,
        name: session.name,
        role: session.role,
      }));
      setActiveNav('dashboard');
      return { ok: true, user: session };
    }

    if (trimmedPassword.length < 4) {
      return {
        ok: false,
        error: 'Password must be at least 4 characters long.',
      };
    }

    // Derive display name cleanly from email if user signs in without prior sign-up
    const fallbackName = trimmedEmail
      .split('@')[0]
      .replace(/[._-]+/g, ' ')
      .replace(/\b\w/g, (ch) => ch.toUpperCase());

    const session = {
      email: trimmedEmail,
      name: fallbackName || 'Plant Lover',
      role: 'Home Botanist',
      loggedInAt: new Date().toISOString(),
    };
    setAuthUser(session);
    setProfile((prev) => ({
      ...prev,
      name: session.name,
    }));
    setActiveNav('dashboard');
    return { ok: true, user: session };
  };

  const register = ({ name, email, password, role = 'Home Botanist' }) => {
    const trimmedName = (name ?? '').trim();
    const trimmedEmail = (email ?? '').trim().toLowerCase();
    const trimmedPassword = (password ?? '').trim();
    const trimmedRole = (role ?? '').trim() || 'Home Botanist';

    if (!trimmedName || !trimmedEmail || !trimmedPassword) {
      return {
        ok: false,
        error: 'Please fill in your name, email, and password.',
      };
    }

    if (trimmedPassword.length < 4) {
      return {
        ok: false,
        error: 'Password must be at least 4 characters long.',
      };
    }

    const alreadyExists = registeredUsers.some(
      (u) => u.email.toLowerCase() === trimmedEmail
    );
    if (alreadyExists) {
      return {
        ok: false,
        error: 'An account with this email already exists. Please sign in.',
      };
    }

    const newUser = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: trimmedName,
      email: trimmedEmail,
      password: trimmedPassword,
      role: trimmedRole,
    };

    setRegisteredUsers((prev) => [...prev, newUser]);

    const session = {
      email: newUser.email,
      name: newUser.name,
      role: newUser.role,
      loggedInAt: new Date().toISOString(),
    };
    setAuthUser(session);
    setProfile((prev) => ({
      ...prev,
      name: newUser.name,
      role: newUser.role,
    }));
    setActiveNav('dashboard');
    return { ok: true, user: session };
  };

  const loginDemo = () => {
    const session = {
      email: 'maya.lin@greenspace.app',
      name: 'Maya Lin',
      role: 'Home Botanist',
      isDemo: true,
      loggedInAt: new Date().toISOString(),
    };
    setAuthUser(session);
    setProfile(DEFAULT_PROFILE);
    setActiveNav('dashboard');
  };

  const logout = () => {
    setAuthUser(null);
    setMobileMenuOpen(false);
    setEditingPlant(null);
  };

  const additem = ({ name, type, frequency, image = '' }) => {
    const trimmedName = (name ?? '').trim();
    const trimmedType = (type ?? '').trim();
    const trimmedFrequency = (frequency ?? '').trim();

    if (!trimmedName || !trimmedType || !trimmedFrequency) {
      return {
        ok: false,
        error: 'Please fill in plant name, type, and watering frequency.',
      };
    }

    const items = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      name: trimmedName,
      type: trimmedType,
      frequency: trimmedFrequency,
      image: image || '',
      isWatered: false,
      createdAt: new Date().toISOString(),
      lastWateredDate: null,
    };

    const nextPlants = [...plant_list, items];
    if (!tryPersistCheck(nextPlants)) {
      return {
        ok: false,
        error: 'Browser storage limit reached. Try uploading a smaller photo.',
      };
    }

    Setplant_list(nextPlants);
    return { ok: true, plant: items };
  };

  const markWatered = (index) => {
    const plant = plant_list[index];
    if (!plant || plant.isWatered) return;

    const now = new Date();
    Setplant_list((prev) =>
      prev.map((p, i) =>
        i === index
          ? {
              ...p,
              isWatered: true,
              lastWateredDate: now.toISOString(),
            }
          : p
      )
    );

    setWaterHistory((prev) => [
      ...prev,
      {
        id: `${now.getTime()}-${Math.random().toString(36).slice(2, 7)}`,
        plant: plant.name,
        type: plant.type,
        time: now.toLocaleString(),
        timestamp: now.toISOString(),
      },
    ]);
  };

  const resetWaterStatus = (index) => {
    Setplant_list((prev) =>
      prev.map((p, i) => (i === index ? { ...p, isWatered: false } : p))
    );
  };

  const updatePlant = (index, updatedFields) => {
    const trimmedName = (updatedFields.name ?? '').trim();
    const trimmedType = (updatedFields.type ?? '').trim();
    const trimmedFrequency = (updatedFields.frequency ?? '').trim();

    if (!trimmedName || !trimmedType || !trimmedFrequency) {
      return {
        ok: false,
        error: 'Plant name, type, and watering frequency are required.',
      };
    }

    const nextPlants = plant_list.map((p, i) =>
      i === index
        ? {
            ...p,
            ...updatedFields,
            name: trimmedName,
            type: trimmedType,
            frequency: trimmedFrequency,
          }
        : p
    );

    if (!tryPersistCheck(nextPlants)) {
      return {
        ok: false,
        error: 'Browser storage limit reached. Try using a smaller photo.',
      };
    }

    Setplant_list(nextPlants);
    return { ok: true };
  };

  const deletePlant = (index) => {
    Setplant_list((prev) => prev.filter((_, i) => i !== index));
    if (editingPlant && editingPlant.index === index) {
      setEditingPlant(null);
    }
  };

  const clearWaterHistory = () => {
    setWaterHistory([]);
  };

  const stats = useMemo(() => {
    const today = new Date();
    const totalPlants = plant_list.length;
    const wateredToday = plant_list.filter(
      (p) =>
        isSameLocalDay(p.lastWateredDate, today) ||
        (p.isWatered && !p.lastWateredDate)
    ).length;
    const needsWaterCount = plant_list.filter((p) => !p.isWatered).length;
    const healthyCount = plant_list.filter((p) => p.isWatered).length;
    const categoriesCount = new Set(
      plant_list
        .map((p) => (p.type || '').trim().toLowerCase())
        .filter(Boolean)
    ).size;

    return {
      totalPlants,
      wateredToday,
      needsWaterCount,
      healthyCount,
      categoriesCount,
    };
  }, [plant_list]);

  const filteredPlants = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return plant_list
      .map((plant, index) => ({ plant, index }))
      .filter(({ plant }) => {
        const matchesStatus =
          statusFilter === 'all' ||
          (statusFilter === 'Needs Water' && !plant.isWatered) ||
          (statusFilter === 'Healthy' && Boolean(plant.isWatered));

        if (!matchesStatus) return false;
        if (!query) return true;

        return (
          (plant.name || '').toLowerCase().includes(query) ||
          (plant.type || '').toLowerCase().includes(query) ||
          (plant.frequency || '').toLowerCase().includes(query)
        );
      });
  }, [plant_list, searchQuery, statusFilter]);

  const value = {
    plant_list,
    Setplant_list,
    waterHistory,
    setWaterHistory,
    authUser,
    isAuthenticated: Boolean(authUser),
    login,
    register,
    loginDemo,
    logout,
    additem,
    markWatered,
    resetWaterStatus,
    updatePlant,
    deletePlant,
    clearWaterHistory,
    searchQuery,
    setSearchQuery,
    statusFilter,
    setStatusFilter,
    activeNav,
    setActiveNav,
    mobileMenuOpen,
    setMobileMenuOpen,
    editingPlant,
    setEditingPlant,
    profile,
    setProfile,
    storageWarning,
    stats,
    filteredPlants,
  };

  return (
    <plantContext.Provider value={value}>{children}</plantContext.Provider>
  );
}

export default PlantProvider;
