
import { useState, useEffect } from 'react';
import { Bell, Mail, MessageSquare, Calendar, Save, X, Smartphone, Shield } from 'lucide-react';

export function NotificationSettings() {
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Initialize notification settings data
  const [notificationData, setNotificationData] = useState(() => {
    const stored = localStorage.getItem('erp_notification_settings');
    const storedData = stored ? JSON.parse(stored) : {};
    return {
      emailNotifications: {
        security: storedData.emailNotifications?.security ?? true,
        updates: storedData.emailNotifications?.updates ?? true,
        marketing: storedData.emailNotifications?.marketing ?? false,
      },
      pushNotifications: {
        messages: storedData.pushNotifications?.messages ?? true,
        reminders: storedData.pushNotifications?.reminders ?? true,
        updates: storedData.pushNotifications?.updates ?? false,
      },
      schedule: {
        quietHoursStart: storedData.schedule?.quietHoursStart ?? '22:00',
        quietHoursEnd: storedData.schedule?.quietHoursEnd ?? '07:00',
        enableQuietHours: storedData.schedule?.enableQuietHours ?? true,
      }
    };
  });

  // Store original data for cancel functionality
  const [originalData, setOriginalData] = useState(notificationData);

  const handleEmailNotificationChange = (key: string, value: boolean) => {
    setNotificationData(prev => ({
      ...prev,
      emailNotifications: {
        ...prev.emailNotifications,
        [key]: value
      }
    }));
  };

  const handlePushNotificationChange = (key: string, value: boolean) => {
    setNotificationData(prev => ({
      ...prev,
      pushNotifications: {
        ...prev.pushNotifications,
        [key]: value
      }
    }));
  };

  const handleScheduleChange = (key: string, value: string | boolean) => {
    setNotificationData(prev => ({
      ...prev,
      schedule: {
        ...prev.schedule,
        [key]: value
      }
    }));
  };

  // Handle save changes
  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    
    setIsLoading(true);
    try {
      // Save to localStorage
      localStorage.setItem('erp_notification_settings', JSON.stringify(notificationData));
      
      // Update original data to reflect saved state
      setOriginalData(notificationData);
      
      setSuccessMessage('Notification settings updated successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (error) {
      console.error('Error saving notification settings:', error);
      setErrors({ submit: 'Failed to save notification settings. Please try again.' });
    } finally {
      setIsLoading(false);
    }
  };

  // Handle cancel changes
  const handleCancel = () => {
    setNotificationData(originalData);
    setErrors({});
    setSuccessMessage('');
  };

  // Check if form has changes
  const hasChanges = JSON.stringify(notificationData) !== JSON.stringify(originalData);

  // Toggle component
  const ToggleSwitch = ({ enabled, onChange, label, description }: {
    enabled: boolean;
    onChange: (value: boolean) => void;
    label: string;
    description: string;
  }) => (
    <div className="flex items-center justify-between">
      <div className="flex-1">
        <p className="text-sm font-medium text-gray-900">{label}</p>
        <p className="text-sm text-gray-500">{description}</p>
      </div>
      <button
        type="button"
        className={`relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 ${
          enabled ? 'bg-indigo-600' : 'bg-gray-200'
        }`}
        onClick={() => onChange(!enabled)}
      >
        <span
          className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
            enabled ? 'translate-x-5' : 'translate-x-0'
          }`}
        />
      </button>
    </div>
  );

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
              <Bell className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-white">Notification Settings</h1>
              <p className="text-indigo-100 text-sm sm:text-base">Manage your notification preferences and delivery options</p>
            </div>
          </div>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-4 sm:space-y-6">
        {/* Email Notifications Section */}
        <div className="bg-gray-50 rounded-lg p-4 sm:p-6 border border-gray-200">
          <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Mail className="h-4 w-4 sm:h-5 sm:w-5 mr-2 text-blue-600" />
            Email Notifications
          </h2>
          <div className="space-y-4">
            <div className="bg-white rounded-md p-3 border border-gray-300">
              <ToggleSwitch
                enabled={notificationData.emailNotifications.security}
                onChange={(value) => handleEmailNotificationChange('security', value)}
                label="Security Alerts"
                description="Get notified about security-related events and suspicious activities"
              />
            </div>

            <div className="bg-white rounded-md p-3 border border-gray-300">
              <ToggleSwitch
                enabled={notificationData.emailNotifications.updates}
                onChange={(value) => handleEmailNotificationChange('updates', value)}
                label="Product Updates"
                description="Receive updates about new features and system improvements"
              />
            </div>

            <div className="bg-white rounded-md p-3 border border-gray-300">
              <ToggleSwitch
                enabled={notificationData.emailNotifications.marketing}
                onChange={(value) => handleEmailNotificationChange('marketing', value)}
                label="Marketing Communications"
                description="Receive marketing and promotional emails about our services"
              />
            </div>
          </div>
        </div>

        {/* Push Notifications Section */}
        <div className="bg-gray-50 rounded-lg p-4 sm:p-6 border border-gray-200">
          <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Smartphone className="h-4 w-4 sm:h-5 sm:w-5 mr-2 text-green-600" />
            Push Notifications
          </h2>
          <div className="space-y-4">
            <div className="bg-white rounded-md p-3 border border-gray-300">
              <ToggleSwitch
                enabled={notificationData.pushNotifications.messages}
                onChange={(value) => handlePushNotificationChange('messages', value)}
                label="Messages"
                description="Get notified when you receive new messages or communications"
              />
            </div>

            <div className="bg-white rounded-md p-3 border border-gray-300">
              <ToggleSwitch
                enabled={notificationData.pushNotifications.reminders}
                onChange={(value) => handlePushNotificationChange('reminders', value)}
                label="Reminders"
                description="Get notified about upcoming events, deadlines, and tasks"
              />
            </div>

            <div className="bg-white rounded-md p-3 border border-gray-300">
              <ToggleSwitch
                enabled={notificationData.pushNotifications.updates}
                onChange={(value) => handlePushNotificationChange('updates', value)}
                label="System Updates"
                description="Get notified about system updates and maintenance activities"
              />
            </div>
          </div>
        </div>

        {/* Notification Schedule Section */}
        <div className="bg-gray-50 rounded-lg p-4 sm:p-6 border border-gray-200">
          <h2 className="text-base sm:text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <Calendar className="h-4 w-4 sm:h-5 sm:w-5 mr-2 text-purple-600" />
            Notification Schedule
          </h2>
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white rounded-md p-3 border border-gray-300">
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5">
                  Quiet Hours Start
                </label>
                <input
                  type="time"
                  value={notificationData.schedule.quietHoursStart}
                  onChange={(e) => handleScheduleChange('quietHoursStart', e.target.value)}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 text-sm font-medium"
                />
                <p className="mt-1 text-xs text-gray-500">
                  Time when quiet hours begin
                </p>
              </div>

              <div className="bg-white rounded-md p-3 border border-gray-300">
                <label className="block text-xs sm:text-sm font-medium text-gray-700 mb-1.5">
                  Quiet Hours End
                </label>
                <input
                  type="time"
                  value={notificationData.schedule.quietHoursEnd}
                  onChange={(e) => handleScheduleChange('quietHoursEnd', e.target.value)}
                  className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all duration-200 text-sm font-medium"
                />
                <p className="mt-1 text-xs text-gray-500">
                  Time when quiet hours end
                </p>
              </div>
            </div>

            <div className="bg-white rounded-md p-3 border border-gray-300">
              <ToggleSwitch
                enabled={notificationData.schedule.enableQuietHours}
                onChange={(value) => handleScheduleChange('enableQuietHours', value)}
                label="Enable Do Not Disturb"
                description="Automatically silence notifications during quiet hours"
              />
            </div>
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
