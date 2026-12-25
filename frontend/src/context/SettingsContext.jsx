import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { apiRequest } from '../services/api';
import { FOUNDATION } from '../config/constants';

const FALLBACK_SETTINGS = {
  fatwaSubscribers: 30000,
  housesBuilt: 8,
  lahoreCenterProgress: 22,
  activeDepartmentsCount: 10,
  yearEstablished: 2015,
  whatsappNumber: FOUNDATION.defaultWhatsapp,
  emails: FOUNDATION.defaultEmails,
  facebookUrl: FOUNDATION.defaultFacebook,
  bankAccounts: [],
};

const SettingsContext = createContext(null);

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(FALLBACK_SETTINGS);
  const [loading, setLoading] = useState(true);

  const refreshSettings = useCallback(async () => {
    try {
      const data = await apiRequest('/settings');
      if (data?.settings) {
        setSettings({ ...FALLBACK_SETTINGS, ...data.settings });
      }
    } catch {
      // Keep fallback settings if API is offline during initial preview
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshSettings();
  }, [refreshSettings]);

  return (
    <SettingsContext.Provider value={{ settings, loading, refreshSettings }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  return useContext(SettingsContext);
}
