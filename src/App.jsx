import React, { useState } from 'react';
import SearchBox from './components/SearchBox';
import UserCard from './components/UserCard';
import RecentSearches from './components/RecentSearches';
import ThemeToggle from './components/ThemeToggle';
import { useTheme } from './hooks/useTheme';

function App() {
  const [selectedUser, setSelectedUser] = useState(null);
  const [recentSearches, setRecentSearches] = useState([]);
  const [error, setError] = useState(null);
  const { theme, toggleTheme } = useTheme();

  const handleUserSelect = (user) => {
    setSelectedUser(user);
    setError(null);
    
    // Add to recent searches (avoid duplicates and limit to 5)
    setRecentSearches(prev => {
      const filtered = prev.filter(recent => recent.login !== user.login);
      return [user, ...filtered].slice(0, 5);
    });
  };

  const handleRecentSelect = async (username) => {
    try {
      setError(null);
      const response = await fetch(`https://api.github.com/users/${username}`);
      
      if (!response.ok) {
        throw new Error('User not found');
      }
      
      const user = await response.json();
      handleUserSelect(user);
    } catch (err) {
      setError('Failed to fetch user data');
    }
  };

  const handleError = (errorMessage) => {
    setError(errorMessage);
    setSelectedUser(null);
  };

  return (
    <div data-theme={theme}>
      <ThemeToggle theme={theme} onToggle={toggleTheme} />
      
      <div className="container">
        <header className="header">
          <h1>GitHub Avatar Finder</h1>
          <p>Discover GitHub users and their profiles</p>
        </header>

        <div className="search-section">
          <SearchBox onUserSelect={handleUserSelect} onError={handleError} />
        </div>

        {error && (
          <div className="error-message">
            <p>{error}</p>
          </div>
        )}

        {selectedUser && <UserCard user={selectedUser} />}

        {recentSearches.length > 0 && (
          <RecentSearches 
            searches={recentSearches} 
            onSelect={handleRecentSelect} 
          />
        )}

        {!selectedUser && !error && recentSearches.length === 0 && (
          <div className="empty-state">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} 
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <p>Start typing a GitHub username to search for users</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;