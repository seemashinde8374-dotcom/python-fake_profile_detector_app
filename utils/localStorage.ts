import { MonitoredProfile, NotificationSettings } from '../types';

const getStorageKey = (key: string): string => {
    try {
        const loggedInUser = localStorage.getItem('loggedInUser');
        if (!loggedInUser) return key; // Fallback for safety
        // Create a user-specific key to support multiple accounts
        return `${key}_${loggedInUser}`;
    } catch {
        return key;
    }
};

export const getMonitoredProfiles = (): MonitoredProfile[] => {
    try {
        const key = getStorageKey('monitoredProfiles');
        const profilesRaw = localStorage.getItem(key);
        return profilesRaw ? JSON.parse(profilesRaw) : [];
    } catch {
        return [];
    }
};

export const saveMonitoredProfiles = (profiles: MonitoredProfile[]): void => {
    try {
        const key = getStorageKey('monitoredProfiles');
        localStorage.setItem(key, JSON.stringify(profiles));
    } catch (e) {
        console.error("Could not save profiles to localStorage.", e);
    }
};

export const getNotificationSettings = (): NotificationSettings => {
    try {
        const key = getStorageKey('notificationSettings');
        const settingsRaw = localStorage.getItem(key);
        const defaults = { enabled: false, email: '' };
        if (settingsRaw) {
            const parsed = JSON.parse(settingsRaw);
            // Return parsed settings merged with defaults to ensure all keys are present
            return { ...defaults, ...parsed };
        }
        return defaults;
    } catch {
        return { enabled: false, email: '' };
    }
};

export const saveNotificationSettings = (settings: NotificationSettings): void => {
    try {
        const key = getStorageKey('notificationSettings');
        localStorage.setItem(key, JSON.stringify(settings));
    } catch (e) {
        console.error("Could not save notification settings to localStorage.", e);
    }
};
