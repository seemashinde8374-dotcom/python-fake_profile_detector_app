import React, { useState, useEffect, useCallback, useRef } from 'react';
import Header from './Header';
import ProfileInput from './ProfileInput';
import MonitoredProfileCard from './MonitoredProfileCard';
import NotificationSettings from './NotificationSettings';
import Toast from './Toast';
import { type MonitoredProfile, type StoredAnalysis, type NotificationSettings as NotificationSettingsType } from '../types';
import { analyzeProfile } from '../services/geminiService';
import { getMonitoredProfiles, saveMonitoredProfiles, getNotificationSettings, saveNotificationSettings } from '../utils/localStorage';
import { simulateProfileUpdate } from '../utils/mockApi';
import { InfoIcon, RssIcon } from './icons';

const UPDATE_INTERVAL_MS = 60000; // 1 minute

interface DashboardProps {
    onLogout: () => void;
}

interface AddProfileData {
  username: string;
  text: string;
  followers: string;
  following: string;
  posts: string;
}

const Dashboard: React.FC<DashboardProps> = ({ onLogout }) => {
  const [profiles, setProfiles] = useState<MonitoredProfile[]>([]);
  const [isAdding, setIsAdding] = useState<boolean>(false);
  const [checkingId, setCheckingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notificationSettings, setNotificationSettings] = useState<NotificationSettingsType>({ enabled: false, email: ''});
  const [toast, setToast] = useState<{message: string, type: 'success' | 'info'} | null>(null);

  const profilesRef = useRef(profiles);
  profilesRef.current = profiles;
  const checkingIdRef = useRef(checkingId);
  checkingIdRef.current = checkingId;
  const notificationSettingsRef = useRef(notificationSettings);
  notificationSettingsRef.current = notificationSettings;

  useEffect(() => {
    setProfiles(getMonitoredProfiles());
    setNotificationSettings(getNotificationSettings());
  }, []);
  
  const runCheck = useCallback(async () => {
    if (checkingIdRef.current) return; // A check is already in progress

    const currentProfiles = profilesRef.current;
    if (currentProfiles.length === 0) return;

    const lastCheckedIndex = currentProfiles.findIndex(p => p.id === checkingIdRef.current);
    let checkIndex = Math.floor(Math.random() * currentProfiles.length);
    if (currentProfiles.length > 1 && checkIndex === lastCheckedIndex) {
        checkIndex = (checkIndex + 1) % currentProfiles.length;
    }
    
    const profileToCheck = currentProfiles[checkIndex];
    setCheckingId(profileToCheck.id);

    try {
        const simulatedStats = simulateProfileUpdate(profileToCheck);
        const lastAnalysis = profileToCheck.analysisHistory[profileToCheck.analysisHistory.length - 1];
        let followerHistoryInfo: string | undefined;

        if (lastAnalysis && lastAnalysis.followers !== null && simulatedStats.followers !== null) {
            const followerChange = simulatedStats.followers - lastAnalysis.followers;
            if (followerChange !== 0) {
                const direction = followerChange > 0 ? 'increased' : 'DECREASED';
                followerHistoryInfo = `Follower count has ${direction} by ${Math.abs(followerChange)} since the last check.`;
                if (followerChange < 0) followerHistoryInfo = `IMPORTANT: ${followerHistoryInfo}`;
            }
        }
        
        const result = await analyzeProfile({
            profileText: profileToCheck.profileText,
            followers: simulatedStats.followers,
            following: profileToCheck.following,
            posts: simulatedStats.posts,
            followerHistoryInfo,
        });

        const updatedProfile: MonitoredProfile = {
            ...profileToCheck,
            followers: simulatedStats.followers,
            posts: simulatedStats.posts,
            lastResult: result,
            analysisHistory: [
                ...profileToCheck.analysisHistory,
                { username: profileToCheck.username, timestamp: Date.now(), followers: simulatedStats.followers, result: result }
            ]
        };
        
        const newProfiles = currentProfiles.map(p => p.id === updatedProfile.id ? updatedProfile : p);
        setProfiles(newProfiles);
        saveMonitoredProfiles(newProfiles);

        // --- Notification Logic ---
        const settings = notificationSettingsRef.current;
        if (settings.enabled && settings.email) {
            const wasGenuine = !profileToCheck.lastResult.is_fake;
            const isNowFake = result.is_fake;
            const highConfidence = result.confidence_score > 75;

            if (wasGenuine && isNowFake && highConfidence) {
                setToast({ 
                    message: `Email alert sent to ${settings.email} for profile ${profileToCheck.username}.`,
                    type: 'success'
                });
            }
        }

    } catch (err) {
        console.error("Error during automated check:", err);
    } finally {
        setCheckingId(null);
    }
  }, []);

  useEffect(() => {
    const intervalId = setInterval(runCheck, UPDATE_INTERVAL_MS);
    return () => clearInterval(intervalId);
  }, [runCheck]);

  const handleAddProfile = useCallback(async (data: AddProfileData) => {
    if (profiles.some(p => p.username.toLowerCase() === data.username.trim().toLowerCase())) {
        setError("This profile is already being monitored.");
        return;
    }
    setIsAdding(true);
    setError(null);

    try {
        const followersCount = data.followers ? parseInt(data.followers, 10) : null;
        const followingCount = data.following ? parseInt(data.following, 10) : null;
        const postsCount = data.posts ? parseInt(data.posts, 10) : null;

        const initialResult = await analyzeProfile({
            profileText: data.text,
            followers: followersCount,
            following: followingCount,
            posts: postsCount,
        });

        const newProfile: MonitoredProfile = {
            id: data.username.trim().toLowerCase(),
            username: data.username.trim(),
            profileText: data.text,
            followers: followersCount,
            following: followingCount,
            posts: postsCount,
            lastResult: initialResult,
            analysisHistory: [{ username: data.username.trim(), timestamp: Date.now(), followers: followersCount, result: initialResult }],
        };
        
        const updatedProfiles = [...profiles, newProfile];
        setProfiles(updatedProfiles);
        saveMonitoredProfiles(updatedProfiles);
    } catch (err) {
        console.error(err);
        setError("Failed to analyze the profile. The AI model might be unavailable. Please try again.");
    } finally {
        setIsAdding(false);
    }
  }, [profiles]);
  
  const handleDeleteProfile = useCallback((profileId: string) => {
      const updatedProfiles = profiles.filter(p => p.id !== profileId);
      setProfiles(updatedProfiles);
      saveMonitoredProfiles(updatedProfiles);
  }, [profiles]);

  const handleSaveSettings = (settings: NotificationSettingsType) => {
    setNotificationSettings(settings);
    saveNotificationSettings(settings);
    setToast({ message: 'Notification settings saved!', type: 'info'});
  };

  return (
    <div className="min-h-screen bg-brand-dark text-white font-sans flex flex-col items-center p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-5xl mx-auto">
        <Header onLogout={onLogout} />
        <main className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-white">Monitored Profiles ({profiles.length})</h2>
                <span className="flex items-center text-sm text-sky-400 animate-pulse">
                    <RssIcon className="w-5 h-5 mr-2" />
                    Live checking every {UPDATE_INTERVAL_MS / 1000}s
                </span>
            </div>
            {profiles.length === 0 ? (
                <div className="text-center py-10 px-6 bg-brand-light-dark rounded-xl border border-dashed border-brand-gray/30">
                    <InfoIcon className="mx-auto h-12 w-12 text-brand-gray" />
                    <h3 className="mt-2 text-lg font-medium text-gray-300">Your Dashboard is Empty</h3>
                    <p className="mt-1 text-gray-400">Add a profile below to begin real-time monitoring.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {profiles.map(profile => (
                        <MonitoredProfileCard 
                            key={profile.id} 
                            profile={profile}
                            isChecking={checkingId === profile.id}
                            onDelete={() => handleDeleteProfile(profile.id)}
                        />
                    ))}
                </div>
            )}
          </div>
          <div className="md:col-span-1 space-y-8">
             <div className="bg-brand-light-dark p-6 rounded-xl shadow-2xl border border-brand-gray/20">
                <h2 className="text-2xl font-bold text-white mb-4">Add a New Profile</h2>
                {error && <p className="text-center text-red-400 text-sm mb-4">{error}</p>}
                <ProfileInput onAddProfile={handleAddProfile} isLoading={isAdding} />
              </div>
              <NotificationSettings settings={notificationSettings} onSave={handleSaveSettings} />
          </div>
        </main>
         <footer className="text-center mt-12 text-gray-500 text-sm">
            <p>Powered by Google Gemini. Profile data changes are simulated for demonstration.</p>
        </footer>
      </div>
       <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
};

export default Dashboard;