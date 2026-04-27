import { demoData } from '../data/demoData';
import type { AppDataModel, StoredAppData } from '../types';

const STORAGE_KEY = 'ba-prototype-local-data';

const cloneDemoData = (): AppDataModel => JSON.parse(JSON.stringify(demoData));

const ensureStorage = (payload: Partial<StoredAppData>): StoredAppData => ({
  data: payload.data ?? cloneDemoData(),
  lastSavedAt: payload.lastSavedAt ?? new Date().toISOString()
});

export const loadInitialData = (): StoredAppData => {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    const initial = { data: cloneDemoData(), lastSavedAt: new Date().toISOString() };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
    return initial;
  }

  try {
    const parsed = JSON.parse(raw) as Partial<StoredAppData>;
    const normalized = ensureStorage(parsed);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
    return normalized;
  } catch {
    const fallback = { data: cloneDemoData(), lastSavedAt: new Date().toISOString() };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(fallback));
    return fallback;
  }
};

export const saveData = (data: AppDataModel): StoredAppData => {
  const payload: StoredAppData = {
    data,
    lastSavedAt: new Date().toISOString()
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  return payload;
};

export const resetToDemoData = (): StoredAppData => {
  const payload: StoredAppData = {
    data: cloneDemoData(),
    lastSavedAt: new Date().toISOString()
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  return payload;
};

export const exportLocalDataAsJson = (): string => {
  const snapshot = loadInitialData();
  return JSON.stringify(snapshot, null, 2);
};

export const importLocalDataFromJson = (jsonContent: string): StoredAppData => {
  const parsed = JSON.parse(jsonContent) as Partial<StoredAppData | AppDataModel>;

  if ('data' in parsed && parsed.data) {
    return saveData(parsed.data as AppDataModel);
  }

  return saveData(parsed as AppDataModel);
};

export const clearLocalData = (): void => {
  localStorage.removeItem(STORAGE_KEY);
};

export const getLastSavedTimestamp = (): string | null => {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return null;

  try {
    const parsed = JSON.parse(raw) as Partial<StoredAppData>;
    return parsed.lastSavedAt ?? null;
  } catch {
    return null;
  }
};
