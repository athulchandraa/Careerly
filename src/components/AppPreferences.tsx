"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";

export type ThemePreference = "light" | "dark";
export type FontPreference = "sans" | "serif" | "mono";
export type FontSizePreference = "small" | "medium" | "large";

type AppPreferences = {
  theme: ThemePreference;
  font: FontPreference;
  fontSize: FontSizePreference;
};

type AppPreferencesContextValue = AppPreferences & {
  setTheme: (theme: ThemePreference) => void;
  setFont: (font: FontPreference) => void;
  setFontSize: (fontSize: FontSizePreference) => void;
  storageNotice: string;
};

type PreferencesSnapshot = {
  preferences: AppPreferences;
  storageNotice: string;
};

const defaultSnapshot: PreferencesSnapshot = {
  preferences: { theme: "light", font: "sans", fontSize: "medium" },
  storageNotice: "",
};

const storageKey = "careerly-app-preferences";

const AppPreferencesContext =
  createContext<AppPreferencesContextValue | null>(null);

let snapshot = defaultSnapshot;
const listeners = new Set<() => void>();

function isAppPreferences(value: unknown): value is AppPreferences {
  if (!value || typeof value !== "object") return false;

  const preferences = value as Record<string, unknown>;
  return (
    (preferences.theme === "light" || preferences.theme === "dark") &&
    (preferences.font === "sans" ||
      preferences.font === "serif" ||
      preferences.font === "mono") &&
    (preferences.fontSize === "small" ||
      preferences.fontSize === "medium" ||
      preferences.fontSize === "large")
  );
}

function loadPreferences() {
  try {
    const savedPreferences = window.localStorage.getItem(storageKey);
    if (!savedPreferences) return;

    const parsedPreferences: unknown = JSON.parse(savedPreferences);
    if (isAppPreferences(parsedPreferences)) {
      snapshot = { preferences: parsedPreferences, storageNotice: "" };
    } else {
      snapshot = {
        ...defaultSnapshot,
        storageNotice:
          "Saved settings were invalid, so the default preferences are in use.",
      };
    }
  } catch {
    snapshot = {
      ...defaultSnapshot,
      storageNotice:
        "Browser storage is unavailable. Settings will apply for this visit only.",
    };
  }
}

if (typeof window !== "undefined") {
  loadPreferences();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot() {
  return snapshot;
}

function getServerSnapshot() {
  return defaultSnapshot;
}

function updatePreferences(preferences: AppPreferences) {
  let storageNotice = "";
  try {
    window.localStorage.setItem(storageKey, JSON.stringify(preferences));
  } catch {
    storageNotice =
      "Settings apply now, but this browser could not save them for your next visit.";
  }

  snapshot = { preferences, storageNotice };
  listeners.forEach((listener) => listener());
}

export function AppPreferencesProvider({ children }: { children: ReactNode }) {
  const currentSnapshot = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );
  const { preferences } = currentSnapshot;

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = preferences.theme;
    root.dataset.font = preferences.font;
    root.dataset.fontSize = preferences.fontSize;
  }, [preferences]);

  const value = useMemo<AppPreferencesContextValue>(
    () => ({
      ...preferences,
      setTheme: (theme) =>
        updatePreferences({ ...snapshot.preferences, theme }),
      setFont: (font) =>
        updatePreferences({ ...snapshot.preferences, font }),
      setFontSize: (fontSize) =>
        updatePreferences({ ...snapshot.preferences, fontSize }),
      storageNotice: currentSnapshot.storageNotice,
    }),
    [currentSnapshot, preferences],
  );

  return (
    <AppPreferencesContext.Provider value={value}>
      {children}
    </AppPreferencesContext.Provider>
  );
}

export function useAppPreferences() {
  const context = useContext(AppPreferencesContext);
  if (!context) {
    throw new Error(
      "useAppPreferences must be used within an AppPreferencesProvider.",
    );
  }
  return context;
}
