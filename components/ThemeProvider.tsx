'use client';

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useSyncExternalStore,
} from 'react';
import { getClientBasePath, stripBasePath, withBasePath } from '@/lib/deploy-config';
import {
  DEFAULT_TRAINING_CONFIG,
  SEED_DATASET_ENTRIES,
  type DatasetEntry,
  type TrainingConfig,
} from '@/lib/ai-pipeline';

type ThemeMode = 'light' | 'dark';

const themeListeners = new Set<() => void>();

function subscribeTheme(callback: () => void) {
  themeListeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === 'unul-docs-theme') callback();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    themeListeners.delete(callback);
    window.removeEventListener('storage', onStorage);
  };
}

function getThemeSnapshot(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  return window.localStorage.getItem('unul-docs-theme') === 'dark' ? 'dark' : 'light';
}

function getServerThemeSnapshot(): ThemeMode {
  return 'light';
}

function setStoredTheme(next: ThemeMode) {
  window.localStorage.setItem('unul-docs-theme', next);
  document.documentElement.classList.toggle('dark', next === 'dark');
  themeListeners.forEach((cb) => cb());
}

// --- Zero-RSC Client Route Store (History API) ---
let activeLogicalPath: string | null = null;
const routeListeners = new Set<() => void>();

function notifyRouteListeners() {
  routeListeners.forEach((cb) => cb());
}

function subscribeRoute(callback: () => void) {
  routeListeners.add(callback);
  const onPopState = () => {
    activeLogicalPath = stripBasePath(window.location.pathname, getClientBasePath());
    notifyRouteListeners();
  };
  window.addEventListener('popstate', onPopState);
  return () => {
    routeListeners.delete(callback);
    window.removeEventListener('popstate', onPopState);
  };
}

function getRouteClientSnapshot(fallbackPath: string): string {
  if (typeof window === 'undefined') return fallbackPath;
  if (activeLogicalPath !== null) return activeLogicalPath;
  return stripBasePath(window.location.pathname, getClientBasePath());
}

export function usePortalRoutePath(initialPath: string): string {
  return useSyncExternalStore(
    subscribeRoute,
    () => getRouteClientSnapshot(initialPath),
    () => initialPath
  );
}

export function navigatePortal(to: string) {
  if (typeof window === 'undefined') return;
  const [rawPath, rawHash] = to.split('#');
  const basePath = getClientBasePath();
  const logical = stripBasePath(rawPath || '/', basePath);
  const targetUrl = withBasePath(logical, basePath) + (rawHash ? `#${rawHash}` : '');

  activeLogicalPath = logical;

  const currentUrl = window.location.pathname + window.location.hash;
  if (currentUrl !== targetUrl) {
    window.history.pushState({ logical }, '', targetUrl);
  }
  notifyRouteListeners();

  if (rawHash) {
    window.requestAnimationFrame(() => {
      const el = document.getElementById(rawHash);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  } else {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
}

interface DocsAppContextValue {
  theme: ThemeMode;
  toggleTheme: () => void;
  isSearchOpen: boolean;
  openSearch: () => void;
  closeSearch: () => void;
  isAssistantOpen: boolean;
  openAssistant: (initialPrompt?: string) => void;
  closeAssistant: () => void;
  assistantDraft: string;
  setAssistantDraft: (value: string) => void;
  navigate: (to: string) => void;
  sandboxCodeOverride: { id: string; title: string; code: string } | null;
  clearSandboxCodeOverride: () => void;
  openPlaygroundWithCode: (payload: { id: string; title: string; code: string }) => void;
  datasetEntries: DatasetEntry[];
  addDatasetEntries: (entries: DatasetEntry[]) => void;
  updateDatasetEntry: (id: string, updated: DatasetEntry) => void;
  removeDatasetEntry: (id: string) => void;
  resetDatasetEntries: () => void;
  trainingConfig: TrainingConfig;
  setTrainingConfig: React.Dispatch<React.SetStateAction<TrainingConfig>>;
}

const DocsAppContext = createContext<DocsAppContextValue | null>(null);

const DATASET_STORAGE_KEY = 'unul-ai-dataset-entries-v1';
const SEED_ENTRY_ID_SET = new Set(SEED_DATASET_ENTRIES.map((s) => s.id));
let cachedDatasetRaw: string | null = null;
let cachedDatasetParsed: DatasetEntry[] = SEED_DATASET_ENTRIES;
const datasetListeners = new Set<() => void>();

function notifyDatasetListeners() {
  datasetListeners.forEach((cb) => cb());
}

function subscribeDatasetStore(callback: () => void) {
  datasetListeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === DATASET_STORAGE_KEY) {
      cachedDatasetRaw = null;
      callback();
    }
  };
  window.addEventListener('storage', onStorage);
  return () => {
    datasetListeners.delete(callback);
    window.removeEventListener('storage', onStorage);
  };
}

function extractCustomDatasetEntries(entries: DatasetEntry[]): DatasetEntry[] {
  return entries.filter(
    (item) =>
      item &&
      typeof item.id === 'string' &&
      item.sourceOrigin !== 'seed' &&
      !SEED_ENTRY_ID_SET.has(item.id)
  );
}

function mergeCustomWithSeeds(customEntries: DatasetEntry[]): DatasetEntry[] {
  if (customEntries.length === 0) return SEED_DATASET_ENTRIES;
  return [...customEntries, ...SEED_DATASET_ENTRIES];
}

function getDatasetClientSnapshot(): DatasetEntry[] {
  if (typeof window === 'undefined') return SEED_DATASET_ENTRIES;
  try {
    const raw = window.localStorage.getItem(DATASET_STORAGE_KEY);
    if (!raw) {
      cachedDatasetRaw = null;
      cachedDatasetParsed = SEED_DATASET_ENTRIES;
      return SEED_DATASET_ENTRIES;
    }
    if (raw === cachedDatasetRaw) return cachedDatasetParsed;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      const customEntries = extractCustomDatasetEntries(parsed as DatasetEntry[]);
      // Auto-prune legacy bloated snapshots that serialized seed rows into localStorage
      if (parsed.length !== customEntries.length) {
        try {
          if (customEntries.length === 0) {
            window.localStorage.removeItem(DATASET_STORAGE_KEY);
            cachedDatasetRaw = null;
            cachedDatasetParsed = SEED_DATASET_ENTRIES;
            return SEED_DATASET_ENTRIES;
          }
          const compacted = JSON.stringify(customEntries);
          window.localStorage.setItem(DATASET_STORAGE_KEY, compacted);
          cachedDatasetRaw = compacted;
          cachedDatasetParsed = mergeCustomWithSeeds(customEntries);
          return cachedDatasetParsed;
        } catch {
          // Ignore storage quota errors
        }
      }
      cachedDatasetRaw = raw;
      cachedDatasetParsed = mergeCustomWithSeeds(customEntries);
      return cachedDatasetParsed;
    }
  } catch {
    // Fallback to deterministic seed dataset
  }
  return SEED_DATASET_ENTRIES;
}

function getDatasetServerSnapshot(): DatasetEntry[] {
  return SEED_DATASET_ENTRIES;
}

function writeDatasetStore(next: DatasetEntry[]) {
  const customEntries = extractCustomDatasetEntries(next);
  if (customEntries.length === 0) {
    cachedDatasetRaw = null;
    cachedDatasetParsed = SEED_DATASET_ENTRIES;
    try {
      window.localStorage.removeItem(DATASET_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    notifyDatasetListeners();
    return;
  }

  const serialized = JSON.stringify(customEntries);
  cachedDatasetRaw = serialized;
  cachedDatasetParsed = mergeCustomWithSeeds(customEntries);
  try {
    window.localStorage.setItem(DATASET_STORAGE_KEY, serialized);
  } catch {
    // Ignore storage quota errors
  }
  notifyDatasetListeners();
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(subscribeTheme, getThemeSnapshot, getServerThemeSnapshot);
  const datasetEntries = useSyncExternalStore(
    subscribeDatasetStore,
    getDatasetClientSnapshot,
    getDatasetServerSnapshot
  );
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [assistantDraft, setAssistantDraft] = useState('');
  const [sandboxCodeOverride, setSandboxCodeOverride] = useState<{
    id: string;
    title: string;
    code: string;
  } | null>(null);

  const [trainingConfig, setTrainingConfig] = useState<TrainingConfig>(DEFAULT_TRAINING_CONFIG);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  // One-time cleanup on mount to evict any legacy duplicated seed entries from localStorage
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(DATASET_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) {
        window.localStorage.removeItem(DATASET_STORAGE_KEY);
        return;
      }
      const customOnly = extractCustomDatasetEntries(parsed as DatasetEntry[]);
      if (customOnly.length === 0) {
        window.localStorage.removeItem(DATASET_STORAGE_KEY);
      } else if (customOnly.length !== parsed.length) {
        window.localStorage.setItem(DATASET_STORAGE_KEY, JSON.stringify(customOnly));
      }
    } catch {
      // Ignore malformed storage
    }
  }, []);

  const addDatasetEntries = useCallback((incoming: DatasetEntry[]) => {
    const current = getDatasetClientSnapshot();
    writeDatasetStore([...incoming, ...current]);
  }, []);

  const updateDatasetEntry = useCallback((id: string, updated: DatasetEntry) => {
    const current = getDatasetClientSnapshot();
    const exists = current.some((item) => item.id === id && item.sourceOrigin !== 'seed');
    if (exists) {
      writeDatasetStore(current.map((item) => (item.id === id ? updated : item)));
    } else {
      // Editing a protected curated seed saves a revised custom copy without mutating the seed
      writeDatasetStore([updated, ...current]);
    }
  }, []);

  const removeDatasetEntry = useCallback((id: string) => {
    const current = getDatasetClientSnapshot();
    writeDatasetStore(
      current.filter((item) => item.sourceOrigin === 'seed' || item.id !== id)
    );
  }, []);

  const resetDatasetEntries = useCallback(() => {
    writeDatasetStore(SEED_DATASET_ENTRIES);
  }, []);

  const toggleTheme = useCallback(() => {
    const next: ThemeMode = getThemeSnapshot() === 'light' ? 'dark' : 'light';
    setStoredTheme(next);
  }, []);

  const openSearch = useCallback(() => setIsSearchOpen(true), []);
  const closeSearch = useCallback(() => setIsSearchOpen(false), []);

  const openAssistant = useCallback((initialPrompt?: string) => {
    if (initialPrompt) setAssistantDraft(initialPrompt);
    setIsAssistantOpen(true);
  }, []);

  const closeAssistant = useCallback(() => setIsAssistantOpen(false), []);

  const navigate = useCallback((to: string) => {
    navigatePortal(to);
  }, []);

  const clearSandboxCodeOverride = useCallback(() => {
    setSandboxCodeOverride(null);
  }, []);

  const openPlaygroundWithCode = useCallback(
    (payload: { id: string; title: string; code: string }) => {
      setSandboxCodeOverride(payload);
      navigatePortal('/playground');
    },
    []
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setIsSearchOpen(false);
        setIsAssistantOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <DocsAppContext.Provider
      value={{
        theme,
        toggleTheme,
        isSearchOpen,
        openSearch,
        closeSearch,
        isAssistantOpen,
        openAssistant,
        closeAssistant,
        assistantDraft,
        setAssistantDraft,
        navigate,
        sandboxCodeOverride,
        clearSandboxCodeOverride,
        openPlaygroundWithCode,
        datasetEntries,
        addDatasetEntries,
        updateDatasetEntry,
        removeDatasetEntry,
        resetDatasetEntries,
        trainingConfig,
        setTrainingConfig,
      }}
    >
      {children}
    </DocsAppContext.Provider>
  );
}

export function useDocsApp() {
  const ctx = useContext(DocsAppContext);
  if (!ctx) {
    throw new Error('useDocsApp must be used inside ThemeProvider');
  }
  return ctx;
}
