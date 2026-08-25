import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { getStoreSettings } from '../services/storeSettings';

interface StoreSettingsContextType {
  settings: Record<string, string>;
  loading: boolean;
  whatsapp: string;
  phone: string;
  refreshSettings: () => Promise<void>;
}

const StoreSettingsContext = createContext<StoreSettingsContextType>({
  settings: {},
  loading: true,
  whatsapp: '+2349138740412',
  phone: '09138740412',
  refreshSettings: async () => {},
});

export function StoreSettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(true);

  const fetchSettings = useCallback(async () => {
    setLoading(true);
    try {
      const data = await getStoreSettings();
      setSettings(data);
    } catch {
      // keep defaults
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  const whatsapp = settings.whatsapp || '+2349138740412';
  const phone = settings.phone || '09138740412';

  return (
    <StoreSettingsContext.Provider value={{ settings, loading, whatsapp, phone, refreshSettings: fetchSettings }}>
      {children}
    </StoreSettingsContext.Provider>
  );
}

export function useStoreSettingsCtx() {
  return useContext(StoreSettingsContext);
}
