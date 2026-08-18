import { createContext, useContext, useEffect, useState, useCallback } from "react";
import productService from "../services/productService";
import businessConfig from "../config/businessConfig";

const SettingsContext = createContext({
  settings: businessConfig,
  loading: true,
  refresh: () => {},
  save: () => Promise.reject(new Error("Settings provider not ready.")),
});

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(businessConfig);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      const saved = await productService.getSettings();
      if (saved && typeof saved === "object") {
        setSettings({ ...businessConfig, ...saved });
      }
    } catch {
      setSettings(businessConfig);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const save = useCallback(async (values) => {
    const merged = { ...settings, ...values };
    const saved = await productService.updateSettings(merged);
    setSettings({ ...businessConfig, ...saved });
    return saved;
  }, [settings]);

  return (
    <SettingsContext.Provider value={{ settings, loading, refresh, save }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  return useContext(SettingsContext);
}