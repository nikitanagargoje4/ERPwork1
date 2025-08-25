
import { useState, useEffect } from 'react';
import { Globe, Palette, HelpCircle, Save, X, Clock, Calendar, Monitor } from 'lucide-react';

export function GeneralSettings() {
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Initialize settings data
  const [settingsData, setSettingsData] = useState(() => {
    const stored = localStorage.getItem('erp_general_settings');
    const storedData = stored ? JSON.parse(stored) : {};
    return {
      language: storedData.language || 'en',
      timezone: storedData.timezone || 'UTC',
      dateFormat: storedData.dateFormat || 'MM/DD/YYYY',
      theme: storedData.theme || 'light',
      enableAnimations: storedData.enableAnimations || false,
      compactMode: storedData.compactMode || false
    };
  });

  // Store original data for cancel functionality
  const [originalData, setOriginalData] = useState(settingsData);

  const handleInputChange = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
    const { name, value, type, checked } = e.target as HTMLInputElement;
    const newValue = type === 'checkbox' ? checked : value;
    setSettingsData(prev => ({ ...prev, [name]: newValue }));
    
    // Clear field error when user changes input
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  // Handle save changes
  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    
    setIsLoading(true);
    try {
      // Save to localStorage
      localStorage.setItem('erp_general_settings', JSON.stringify(settingsData));
      
      // Update original data to reflect saved state
      setOriginalData(settingsData);
      
      setSuccessMessage('General settings updated successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (error) {
      console.error('Error saving general settings:', error);
      setErrors({ submit: 'Failed to save settings. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  // Handle cancel changes
  const handleCancel = () => {
    setSettingsData(originalData);
    setErrors({});
    setSuccessMessage('');
  };

  // Check if form has changes
  const hasChanges = JSON.stringify(settingsData) !== JSON.stringify(originalData);

  return (
    <div className="max-w-4xl mx-auto p-4 sm:p-6">
      {/* Success Message */}
      {successMessage && (
        <div className="mb-6 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-md">
          <span className="block sm:inline font-medium">{successMessage}</span>
        </div>
      )}

      {/* Header */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-700 rounded-xl p-4 sm:p-6 mb-6 shadow-lg">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3 sm:space-x-4">
            <div className="bg-white bg-opacity-20 rounded-lg p-2 sm:p-3">
              <Globe className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-white">General Settings</h1>
              <p className="text-indigo-100 text-sm sm:text-base">Configure your language, region, and appearance preferences</p>
            </div>
          </div>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-4 sm:space-y-6">
        {/* Language and Region Section */}
        <div className="bg-gray-50 rounded-lg p-4 sm:p-6 border border-gray-200">
          <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Globe className="h-4 w-4 sm:h-5 sm:w-5 mr-2 text-blue-600" />
            Language and Region
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white rounded-md p-3 border border-gray-300">
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5">
                Language
              </label>
              <select
                name="language"
                value={settingsData.language}
                onChange={handleInputChange}
                className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 text-sm"
              >
                <option value="en">English</option>
                <option value="es">Spanish</option>
                <option value="fr">French</option>
                <option value="de">German</option>
                <option value="it">Italian</option>
                <option value="pt">Portuguese</option>
                <option value="zh">Chinese</option>
                <option value="ja">Japanese</option>
              </select>
            </div>

            <div className="bg-white rounded-md p-3 border border-gray-300">
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5">
                Timezone
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Clock className="h-4 w-4 text-gray-400" />
                </div>
                <select
                  name="timezone"
                  value={settingsData.timezone}
                  onChange={handleInputChange}
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 text-sm"
                >
                  <option value="UTC">UTC (Coordinated Universal Time)</option>
                  <option value="EST">EST (Eastern Standard Time)</option>
                  <option value="CST">CST (Central Standard Time)</option>
                  <option value="MST">MST (Mountain Standard Time)</option>
                  <option value="PST">PST (Pacific Standard Time)</option>
                  <option value="GMT">GMT (Greenwich Mean Time)</option>
                  <option value="CET">CET (Central European Time)</option>
                  <option value="JST">JST (Japan Standard Time)</option>
                  <option value="IST">IST (India Standard Time)</option>
                </select>
              </div>
            </div>

            <div className="sm:col-span-2 bg-white rounded-md p-3 border border-gray-300">
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5">
                Date Format
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Calendar className="h-4 w-4 text-gray-400" />
                </div>
                <select
                  name="dateFormat"
                  value={settingsData.dateFormat}
                  onChange={handleInputChange}
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 text-sm"
                >
                  <option value="MM/DD/YYYY">MM/DD/YYYY (12/31/2024)</option>
                  <option value="DD/MM/YYYY">DD/MM/YYYY (31/12/2024)</option>
                  <option value="YYYY-MM-DD">YYYY-MM-DD (2024-12-31)</option>
                  <option value="DD-MM-YYYY">DD-MM-YYYY (31-12-2024)</option>
                  <option value="MM-DD-YYYY">MM-DD-YYYY (12-31-2024)</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Appearance Section */}
        <div className="bg-gray-50 rounded-lg p-4 sm:p-6 border border-gray-200">
          <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Palette className="h-4 w-4 sm:h-5 sm:w-5 mr-2 text-purple-600" />
            Appearance
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white rounded-md p-3 border border-gray-300">
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5">
                Theme
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Monitor className="h-4 w-4 text-gray-400" />
                </div>
                <select
                  name="theme"
                  value={settingsData.theme}
                  onChange={handleInputChange}
                  className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 text-sm"
                >
                  <option value="light">Light Theme</option>
                  <option value="dark">Dark Theme</option>
                  <option value="system">System Default</option>
                </select>
              </div>
            </div>

            <div className="bg-white rounded-md p-3 border border-gray-300">
              <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-3">
                Display Options
              </label>
              <div className="space-y-3">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    name="enableAnimations"
                    checked={settingsData.enableAnimations}
                    onChange={handleInputChange}
                    className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                  />
                  <span className="ml-3 text-sm text-gray-900 font-medium">Enable animations</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    name="compactMode"
                    checked={settingsData.compactMode}
                    onChange={handleInputChange}
                    className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                  />
                  <span className="ml-3 text-sm text-gray-900 font-medium">Compact mode</span>
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Help and Support Section */}
        <div className="bg-gray-50 rounded-lg p-4 sm:p-6 border border-gray-200">
          <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <HelpCircle className="h-4 w-4 sm:h-5 sm:w-5 mr-2 text-green-600" />
            Help and Support
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <button 
              type="button"
              className="bg-white p-4 rounded-lg border border-gray-300 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-200 text-left"
            >
              <div className="text-sm font-medium text-gray-900">Documentation</div>
              <div className="text-xs text-gray-500 mt-1">View user guides and documentation</div>
            </button>
            <button 
              type="button"
              className="bg-white p-4 rounded-lg border border-gray-300 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-200 text-left"
            >
              <div className="text-sm font-medium text-gray-900">Support Center</div>
              <div className="text-xs text-gray-500 mt-1">Get help from our support team</div>
            </button>
            <button 
              type="button"
              className="bg-white p-4 rounded-lg border border-gray-300 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-200 text-left sm:col-span-2 lg:col-span-1"
            >
              <div className="text-sm font-medium text-gray-900">Feedback</div>
              <div className="text-xs text-gray-500 mt-1">Share your feedback and suggestions</div>
            </button>
          </div>
        </div>

        {/* Error message */}
        {errors.submit && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md">
            <span className="text-sm font-medium">{errors.submit}</span>
          </div>
        )}

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row justify-end space-y-2 sm:space-y-0 sm:space-x-3 pt-4 border-t border-gray-200">
          <button
            type="button"
            onClick={handleCancel}
            className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-all duration-200 font-medium text-sm"
            disabled={isLoading}
          >
            <X className="h-4 w-4 mr-2 inline-block" />
            Cancel Changes
          </button>
          <button
            type="submit"
            className={`px-6 py-2 bg-gradient-to-r from-indigo-600 to-purple-700 text-white rounded-md hover:from-indigo-700 hover:to-purple-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-200 font-semibold shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed text-sm ${
              !hasChanges ? 'opacity-50 cursor-not-allowed' : ''
            }`}
            disabled={isLoading || !hasChanges}
          >
            {isLoading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2 inline-block"></div>
                Saving...
              </>
            ) : (
              <>
                <Save className="h-4 w-4 mr-2 inline-block" />
                Save Changes
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
