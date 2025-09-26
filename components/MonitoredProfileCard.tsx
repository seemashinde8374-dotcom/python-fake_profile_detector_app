import React from 'react';
import { MonitoredProfile } from '../types';
import GaugeChart from './GaugeChart';
import Flag from './Flag';
import { LoaderIcon, TrashIcon } from './icons';

interface MonitoredProfileCardProps {
    profile: MonitoredProfile;
    isChecking: boolean;
    onDelete: () => void;
}

const MonitoredProfileCard: React.FC<MonitoredProfileCardProps> = ({ profile, isChecking, onDelete }) => {
    const { username, followers, following, posts, lastResult } = profile;
    const { is_fake, confidence_score, reasoning, flags } = lastResult;

    const resultText = is_fake ? 'Likely Fake Profile' : 'Likely Genuine Profile';
    const resultColor = is_fake ? 'text-red-400' : 'text-green-400';

    const lastCheckedTimestamp = profile.analysisHistory[profile.analysisHistory.length - 1]?.timestamp;

    return (
        <div className="bg-brand-light-dark p-6 rounded-xl shadow-lg border border-brand-gray/20 relative overflow-hidden animate-fade-in">
            {isChecking && (
                <div className="absolute inset-0 bg-brand-dark/70 flex flex-col items-center justify-center z-10 backdrop-blur-sm">
                    <LoaderIcon className="w-8 h-8 text-brand-blue animate-spin" />
                    <p className="mt-3 text-sm font-semibold text-gray-300">Checking for updates...</p>
                </div>
            )}
            <div className="flex justify-between items-start">
                <div>
                    <h3 className="text-xl font-bold text-white">{username}</h3>
                    {lastCheckedTimestamp && (
                        <p className="text-xs text-gray-400 mt-1">
                            Last checked: {new Date(lastCheckedTimestamp).toLocaleString()}
                        </p>
                    )}
                </div>
                <button 
                    onClick={onDelete}
                    className="p-2 text-gray-400 hover:text-red-400 hover:bg-brand-gray/50 rounded-full transition-colors"
                    aria-label={`Delete ${username}`}
                >
                    <TrashIcon className="w-5 h-5" />
                </button>
            </div>

            <div className="mt-4 flex flex-col md:flex-row items-center gap-6">
                <div className="flex-shrink-0">
                    <GaugeChart score={confidence_score} />
                </div>
                <div className="flex-1 text-center md:text-left">
                    <p className={`text-2xl font-bold ${resultColor}`}>{resultText}</p>
                    <p className="mt-2 text-sm text-gray-300">{reasoning}</p>
                </div>
            </div>

             <div className="mt-4 grid grid-cols-3 gap-4 text-center border-t border-brand-gray/20 pt-4">
                <div>
                    <p className="text-xs text-gray-400">Followers</p>
                    <p className="text-lg font-semibold text-white">{followers?.toLocaleString() ?? 'N/A'}</p>
                </div>
                <div>
                    <p className="text-xs text-gray-400">Following</p>
                    <p className="text-lg font-semibold text-white">{following?.toLocaleString() ?? 'N/A'}</p>
                </div>
                <div>
                    <p className="text-xs text-gray-400">Posts</p>
                    <p className="text-lg font-semibold text-white">{posts?.toLocaleString() ?? 'N/A'}</p>
                </div>
            </div>

            {flags.length > 0 && (
                <div className="mt-4 border-t border-brand-gray/20 pt-4">
                    <h4 className="text-sm font-semibold text-gray-200 mb-3">Detected Flags</h4>
                    <div className="flex flex-wrap gap-2">
                        {flags.map((flag, index) => (
                            <Flag key={index} flag={flag} />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

export default MonitoredProfileCard;