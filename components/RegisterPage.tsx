import React, { useState } from 'react';
import { EnvelopeIcon, LockClosedIcon, LoaderIcon } from './icons';
import Logo from './Logo';

interface RegisterPageProps {
  onRegister: (email: string) => void;
  onSwitchToLogin: () => void;
}

const RegisterPage: React.FC<RegisterPageProps> = ({ onRegister, onSwitchToLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    if (password.length < 6) {
        setError('Password must be at least 6 characters long.');
        return;
    }

    setIsLoading(true);

    // Simulate async operation
    setTimeout(() => {
        try {
            const usersRaw = localStorage.getItem('users');
            const users = usersRaw ? JSON.parse(usersRaw) : {};

            if (users[email]) {
                setError('An account with this email already exists.');
                setIsLoading(false);
                return;
            }

            // NOTE: In a real app, you would hash the password on the server.
            // Storing plain text passwords is very insecure. This is for demonstration only.
            users[email] = password;
            localStorage.setItem('users', JSON.stringify(users));

            onRegister(email);
        } catch(err) {
            setError('An error occurred during registration. Please try again.');
            console.error(err);
            setIsLoading(false);
        }
    }, 500);
  };

  return (
    <div className="w-full max-w-md p-8 space-y-8 bg-brand-light-dark rounded-xl shadow-2xl border border-brand-gray/20 animate-fade-in">
      <div className="text-center">
        <Logo className="w-16 h-16 mx-auto mb-4 text-brand-blue" />
        <h2 className="text-3xl font-bold tracking-tight text-white">
          Create an account
        </h2>
        <p className="mt-2 text-sm text-gray-400">
          Or{' '}
          <button onClick={onSwitchToLogin} className="font-medium text-brand-blue hover:text-sky-400">
            sign in to your existing account
          </button>
        </p>
      </div>
      <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
        {error && <p className="text-center text-red-400 text-sm">{error}</p>}
        <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <EnvelopeIcon className="h-5 w-5 text-gray-400" aria-hidden="true" />
            </div>
            <input
                id="email-address"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-3 pl-10 bg-brand-dark border border-brand-gray rounded-lg focus:ring-2 focus:ring-brand-blue focus:border-brand-blue transition-all duration-300 text-gray-200 placeholder-gray-500"
                placeholder="Email address"
            />
        </div>
        <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <LockClosedIcon className="h-5 w-5 text-gray-400" aria-hidden="true" />
            </div>
            <input
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-3 pl-10 bg-brand-dark border border-brand-gray rounded-lg focus:ring-2 focus:ring-brand-blue focus:border-brand-blue transition-all duration-300 text-gray-200 placeholder-gray-500"
                placeholder="Password"
            />
        </div>
        <div className="relative">
            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <LockClosedIcon className="h-5 w-5 text-gray-400" aria-hidden="true" />
            </div>
            <input
                id="confirm-password"
                name="confirm-password"
                type="password"
                autoComplete="new-password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full p-3 pl-10 bg-brand-dark border border-brand-gray rounded-lg focus:ring-2 focus:ring-brand-blue focus:border-brand-blue transition-all duration-300 text-gray-200 placeholder-gray-500"
                placeholder="Confirm Password"
            />
        </div>

        <div>
          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-brand-blue hover:bg-sky-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-blue disabled:bg-brand-gray disabled:cursor-not-allowed transition-colors duration-300"
          >
            {isLoading && <LoaderIcon className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" />}
            Create Account
          </button>
        </div>
      </form>
    </div>
  );
};

export default RegisterPage;
