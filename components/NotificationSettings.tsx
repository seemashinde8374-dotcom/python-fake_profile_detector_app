import React, { useState, useEffect } from 'react';
import { NotificationSettings as NotificationSettingsType } from '../types';
import { BellIcon, EnvelopeIcon } from './icons';

interface NotificationSettingsProps {
  settings: NotificationSettingsType;
  onSave: (settings: NotificationSettingsType) => void;
}

const NotificationSettings: React.FC<NotificationSettingsProps> = ({ settings, onSave }) => {
  const [enabled, setEnabled] = useState(settings.enabled);
  const [email, setEmail] = useState(settings.email);

  useEffect(() => {
    setEnabled(settings.enabled);
    setEmail(settings.email);
  }, [settings]);

  const handleSave = () => {
    onSave({ enabled, email });
  };

  return (
    <div className="bg-brand-light-dark p-6 rounded-xl shadow-2xl border border-brand-gray/20">
      <div className="flex items-center mb-4">
        <BellIcon className="w-6 h-6 text-brand-blue mr-3" />
        <h2 className="text-xl font-bold text-white">Notification Settings</h2>
      </div>
      
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-gray-300">Enable Email Alerts</span>
        <button
          type="button"
          className={`${
            enabled ? 'bg-brand-blue' : 'bg-brand-gray'
          } relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-brand-blue focus:ring-offset-2 focus:ring-offset-brand-light-dark`}
          role="switch"
          aria-checked={enabled}
          onClick={() => setEnabled(!enabled)}
        >
          <span
            aria-hidden="true"
            className={`${
              enabled ? 'translate-x-5' : 'translate-x-0'
            } pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out`}
          />
        </button>
      </div>

      {enabled && (
        <div className="mt-4 animate-fade-in">
          <label htmlFor="email" className="block text-sm font-medium text-gray-300">
            Delivery Email
          </label>
           <div className="relative mt-1">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                    <EnvelopeIcon className="h-5 w-5 text-gray-400" aria-hidden="true" />
                </div>
                <input
                    type="email"
                    name="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full p-2 pl-10 bg-brand-dark border border-brand-gray rounded-lg focus:ring-2 focus:ring-brand-blue focus:border-brand-blue transition-all duration-300 text-gray-200 placeholder-gray-500"
                    placeholder="you@example.com"
                />
            </div>
        </div>
      )}

      <button
        onClick={handleSave}
        className="mt-6 w-full px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-brand-blue/80 hover:bg-brand-blue focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-brand-light-dark focus:ring-brand-blue transition-colors disabled:bg-brand-gray"
        disabled={settings.enabled === enabled && settings.email === email}
      >
        Save Settings
      </button>
      <p className="text-xs text-gray-500 mt-3 text-center">
        Notifications are simulated and will appear on-screen.
      </p>
    </div>
  );
};

export default NotificationSettings;
