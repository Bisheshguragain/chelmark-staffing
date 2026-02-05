import { useState } from 'react';
import { X, Cookie, Settings } from 'lucide-react';
import { useCookieConsent, CookiePreferences } from '@/hooks/useCookieConsent';

export default function CookieBanner() {
  const { showBanner, preferences, acceptAll, rejectAll, savePreferences } = useCookieConsent();
  const [showPreferences, setShowPreferences] = useState(false);
  const [tempPreferences, setTempPreferences] = useState<CookiePreferences>(preferences);

  if (!showBanner) return null;

  const handleSavePreferences = () => {
    savePreferences(tempPreferences);
    setShowPreferences(false);
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-white border-t-4 border-[#C1121F] shadow-2xl">
      <div className="container mx-auto px-4 py-6 md:py-8">
        {!showPreferences ? (
          // Main Banner View
          <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
            {/* Icon and Text */}
            <div className="flex items-start gap-4 flex-1">
              <div className="flex-shrink-0 w-12 h-12 bg-[#C1121F] rounded-lg flex items-center justify-center">
                <Cookie className="text-white" size={24} />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-bold text-[#0A1F44] mb-2">
                  We Value Your Privacy
                </h3>
                <p className="text-gray-700 text-sm leading-relaxed">
                  We use cookies to enhance your browsing experience, analyze site traffic, and personalize content. 
                  By clicking "Accept All", you consent to our use of cookies. You can manage your preferences or reject non-essential cookies.
                  {' '}
                  <a href="/cookie-policy" className="text-[#C1121F] underline hover:text-[#0A1F44] font-semibold">
                    Learn more in our Cookie Policy
                  </a>
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              <button
                onClick={() => setShowPreferences(true)}
                className="px-6 py-3 border-2 border-[#0A1F44] text-[#0A1F44] font-semibold rounded-sm hover:bg-[#0A1F44] hover:text-white transition-all duration-300 flex items-center justify-center gap-2"
                aria-label="Manage cookie preferences"
              >
                <Settings size={18} />
                Manage Preferences
              </button>
              <button
                onClick={rejectAll}
                className="px-6 py-3 border-2 border-gray-400 text-gray-700 font-semibold rounded-sm hover:bg-gray-100 transition-all duration-300"
                aria-label="Reject all non-essential cookies"
              >
                Reject All
              </button>
              <button
                onClick={acceptAll}
                className="px-6 py-3 bg-[#C1121F] text-white font-semibold rounded-sm hover:bg-[#0A1F44] transition-all duration-300"
                aria-label="Accept all cookies"
              >
                Accept All
              </button>
            </div>
          </div>
        ) : (
          // Preferences View
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-[#0A1F44]">Cookie Preferences</h3>
              <button
                onClick={() => setShowPreferences(false)}
                className="text-gray-500 hover:text-[#C1121F] transition-colors"
                aria-label="Close preferences"
              >
                <X size={24} />
              </button>
            </div>

            <div className="space-y-4">
              {/* Necessary Cookies */}
              <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <h4 className="font-bold text-[#0A1F44]">Necessary Cookies</h4>
                    <p className="text-sm text-gray-600 mt-1">
                      Essential for the website to function properly. Cannot be disabled.
                    </p>
                  </div>
                  <div className="flex items-center">
                    <span className="text-sm font-semibold text-green-600">Always Active</span>
                  </div>
                </div>
              </div>

              {/* Analytics Cookies */}
              <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex-1">
                    <h4 className="font-bold text-[#0A1F44]">Analytics Cookies</h4>
                    <p className="text-sm text-gray-600 mt-1">
                      Help us understand how visitors interact with our website to improve user experience.
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer ml-4">
                    <input
                      type="checkbox"
                      checked={tempPreferences.analytics}
                      onChange={(e) =>
                        setTempPreferences({ ...tempPreferences, analytics: e.target.checked })
                      }
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#C1121F]/20 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#C1121F]"></div>
                  </label>
                </div>
              </div>

              {/* Marketing Cookies */}
              <div className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex-1">
                    <h4 className="font-bold text-[#0A1F44]">Marketing Cookies</h4>
                    <p className="text-sm text-gray-600 mt-1">
                      Used to track visitors across websites to display relevant advertisements.
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer ml-4">
                    <input
                      type="checkbox"
                      checked={tempPreferences.marketing}
                      onChange={(e) =>
                        setTempPreferences({ ...tempPreferences, marketing: e.target.checked })
                      }
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-[#C1121F]/20 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[#C1121F]"></div>
                  </label>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 justify-end">
              <button
                onClick={rejectAll}
                className="px-6 py-3 border-2 border-gray-400 text-gray-700 font-semibold rounded-sm hover:bg-gray-100 transition-all duration-300"
                aria-label="Reject all non-essential cookies"
              >
                Reject All
              </button>
              <button
                onClick={handleSavePreferences}
                className="px-6 py-3 bg-[#C1121F] text-white font-semibold rounded-sm hover:bg-[#0A1F44] transition-all duration-300"
                aria-label="Save cookie preferences"
              >
                Save Preferences
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
