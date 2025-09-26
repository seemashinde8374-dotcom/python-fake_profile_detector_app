import React, { useState, useEffect } from 'react';
import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';
import Dashboard from './components/Detector';

const App: React.FC = () => {
  const [user, setUser] = useState<string | null>(null);
  const [authView, setAuthView] = useState<'login' | 'register'>('login');
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    // Check for a logged-in user in localStorage to persist session
    try {
        const loggedInUser = localStorage.getItem('loggedInUser');
        if (loggedInUser) {
            setUser(loggedInUser);
        }
    } catch (e) {
        console.error("Could not access localStorage.", e);
    }
    setIsLoading(false);
  }, []);

  const handleLogin = (email: string): void => {
    setUser(email);
    localStorage.setItem('loggedInUser', email);
  };

  const handleRegister = (email: string): void => {
    setUser(email);
    localStorage.setItem('loggedInUser', email);
  };

  const handleLogout = (): void => {
    setUser(null);
    localStorage.removeItem('loggedInUser');
    setAuthView('login');
  };

  if (isLoading) {
    // Render a simple loading state to avoid flash of content
    return <div className="min-h-screen bg-brand-dark" />;
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-brand-dark text-white font-sans flex flex-col items-center justify-center p-4">
        {authView === 'login' ? (
          <LoginPage onLogin={handleLogin} onSwitchToRegister={() => setAuthView('register')} />
        ) : (
          <RegisterPage onRegister={handleRegister} onSwitchToLogin={() => setAuthView('login')} />
        )}
      </div>
    );
  }

  return <Dashboard onLogout={handleLogout} />;
};

export default App;