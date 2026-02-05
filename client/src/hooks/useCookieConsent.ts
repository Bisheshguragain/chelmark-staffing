import { useState, useEffect } from 'react';

export type CookieCategory = 'necessary' | 'analytics' | 'marketing';

export interface CookiePreferences {
  necessary: boolean; // Always true, can't be disabled
  analytics: boolean;
  marketing: boolean;
}

const COOKIE_CONSENT_KEY = 'chelmark_cookie_consent';
const COOKIE_PREFERENCES_KEY = 'chelmark_cookie_preferences';

export function useCookieConsent() {
  const [hasConsented, setHasConsented] = useState<boolean | null>(null);
  const [showBanner, setShowBanner] = useState(false);
  const [preferences, setPreferences] = useState<CookiePreferences>({
    necessary: true,
    analytics: false,
    marketing: false,
  });

  // Load consent state from localStorage on mount
  useEffect(() => {
    const consent = localStorage.getItem(COOKIE_CONSENT_KEY);
    const savedPreferences = localStorage.getItem(COOKIE_PREFERENCES_KEY);

    if (consent === 'true') {
      setHasConsented(true);
      setShowBanner(false);
      if (savedPreferences) {
        try {
          setPreferences(JSON.parse(savedPreferences));
        } catch (e) {
          console.error('Failed to parse cookie preferences:', e);
        }
      }
    } else if (consent === 'false') {
      setHasConsented(false);
      setShowBanner(false);
    } else {
      // No consent recorded yet - show banner
      setHasConsented(null);
      setShowBanner(true);
    }
  }, []);

  const acceptAll = () => {
    const allAccepted: CookiePreferences = {
      necessary: true,
      analytics: true,
      marketing: true,
    };
    localStorage.setItem(COOKIE_CONSENT_KEY, 'true');
    localStorage.setItem(COOKIE_PREFERENCES_KEY, JSON.stringify(allAccepted));
    setHasConsented(true);
    setPreferences(allAccepted);
    setShowBanner(false);
  };

  const rejectAll = () => {
    const onlyNecessary: CookiePreferences = {
      necessary: true,
      analytics: false,
      marketing: false,
    };
    localStorage.setItem(COOKIE_CONSENT_KEY, 'false');
    localStorage.setItem(COOKIE_PREFERENCES_KEY, JSON.stringify(onlyNecessary));
    setHasConsented(false);
    setPreferences(onlyNecessary);
    setShowBanner(false);
  };

  const savePreferences = (newPreferences: CookiePreferences) => {
    // Ensure necessary cookies are always enabled
    const finalPreferences = {
      ...newPreferences,
      necessary: true,
    };
    localStorage.setItem(COOKIE_CONSENT_KEY, 'true');
    localStorage.setItem(COOKIE_PREFERENCES_KEY, JSON.stringify(finalPreferences));
    setHasConsented(true);
    setPreferences(finalPreferences);
    setShowBanner(false);
  };

  const openPreferences = () => {
    setShowBanner(true);
  };

  const resetConsent = () => {
    localStorage.removeItem(COOKIE_CONSENT_KEY);
    localStorage.removeItem(COOKIE_PREFERENCES_KEY);
    setHasConsented(null);
    setShowBanner(true);
    setPreferences({
      necessary: true,
      analytics: false,
      marketing: false,
    });
  };

  return {
    hasConsented,
    showBanner,
    preferences,
    acceptAll,
    rejectAll,
    savePreferences,
    openPreferences,
    resetConsent,
  };
}
