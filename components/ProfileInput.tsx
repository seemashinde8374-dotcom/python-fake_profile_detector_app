import React, { useState } from 'react';
import { PlusCircleIcon, LoaderIcon } from './icons';

interface ProfileInputProps {
  onAddProfile: (data: { username: string; text: string; followers: string; following: string; posts: string; }) => void;
  isLoading: boolean;
}

const ProfileInput: React.FC<ProfileInputProps> = ({ onAddProfile, isLoading }) => {
  const [username, setUsername] = useState<string>('');
  const [text, setText] = useState<string>('');
  const [followers, setFollowers] = useState<string>('');
  const [following, setFollowing] = useState<string>('');
  const [posts, setPosts] = useState<string>('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddProfile({ username, text, followers, following, posts });
    // Optionally clear fields after adding
    setUsername('');
    setText('');
    setFollowers('');
    setFollowing('');
    setPosts('');
  };

  return (
    <form onSubmit={handleSubmit}>
       <div>
            <label htmlFor="username" className="block text-sm font-medium text-gray-300 mb-2">
                Profile Username <span className="text-red-400">*</span>
            </label>
            <input 
                type="text" 
                id="username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="@username"
                className="w-full p-3 bg-brand-dark border border-brand-gray rounded-lg focus:ring-2 focus:ring-brand-blue focus:border-brand-blue transition-all duration-300 text-gray-200 placeholder-gray-500"
                disabled={isLoading}
                required
            />
        </div>
      <div className="mt-4">
        <label htmlFor="profile-text" className="block text-sm font-medium text-gray-300 mb-2">
          Profile Content (Initial) <span className="text-red-400">*</span>
        </label>
        <textarea
          id="profile-text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste initial bio, posts, and other profile text here..."
          className="w-full h-40 p-4 bg-brand-dark border border-brand-gray rounded-lg focus:ring-2 focus:ring-brand-blue focus:border-brand-blue transition-all duration-300 text-gray-200 placeholder-gray-500 resize-none"
          disabled={isLoading}
          required
        />
      </div>
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
            <label htmlFor="followers" className="block text-sm font-medium text-gray-400">Followers</label>
            <input 
                type="number" 
                id="followers"
                value={followers}
                onChange={(e) => setFollowers(e.target.value)}
                placeholder="e.g., 1500"
                className="mt-1 w-full p-2 bg-brand-dark border border-brand-gray rounded-lg focus:ring-2 focus:ring-brand-blue focus:border-brand-blue transition-all duration-300 text-gray-200 placeholder-gray-500"
                disabled={isLoading}
            />
        </div>
        <div>
            <label htmlFor="following" className="block text-sm font-medium text-gray-400">Following</label>
            <input 
                type="number" 
                id="following"
                value={following}
                onChange={(e) => setFollowing(e.target.value)}
                placeholder="e.g., 200"
                className="mt-1 w-full p-2 bg-brand-dark border border-brand-gray rounded-lg focus:ring-2 focus:ring-brand-blue focus:border-brand-blue transition-all duration-300 text-gray-200 placeholder-gray-500"
                disabled={isLoading}
            />
        </div>
        <div>
            <label htmlFor="posts" className="block text-sm font-medium text-gray-400">Posts</label>
            <input 
                type="number" 
                id="posts"
                value={posts}
                onChange={(e) => setPosts(e.target.value)}
                placeholder="e.g., 50"
                className="mt-1 w-full p-2 bg-brand-dark border border-brand-gray rounded-lg focus:ring-2 focus:ring-brand-blue focus:border-brand-blue transition-all duration-300 text-gray-200 placeholder-gray-500"
                disabled={isLoading}
            />
        </div>
      </div>
      <button
        type="submit"
        disabled={isLoading || !text || !username}
        className="mt-6 w-full flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-brand-blue hover:bg-sky-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-blue disabled:bg-brand-gray disabled:cursor-not-allowed transition-colors duration-300"
      >
        {isLoading ? (
          <>
            <LoaderIcon className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" />
            Adding...
          </>
        ) : (
          <>
            <PlusCircleIcon className="-ml-1 mr-2 h-5 w-5" />
            Add & Monitor Profile
          </>
        )}
      </button>
    </form>
  );
};

export default ProfileInput;