import React, { useState, useRef, useEffect } from 'react';
import { useGithubSearch } from '../hooks/useGithubSearch';

const SearchBox = ({ onUserSelect, onError }) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const inputRef = useRef(null);
  
  const { suggestions, loading, error } = useGithubSearch(query);

  useEffect(() => {
    if (error) {
      onError(error);
    }
  }, [error, onError]);

  useEffect(() => {
    setShowSuggestions(suggestions.length > 0 && query.length > 0);
  }, [suggestions, query]);

  const handleInputChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    setSelectedIndex(-1);
    
    if (value.length === 0) {
      setShowSuggestions(false);
    }
  };

  const handleKeyDown = (e) => {
    if (!showSuggestions) return;

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(prev => 
          prev < suggestions.length - 1 ? prev + 1 : prev
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(prev => prev > 0 ? prev - 1 : -1);
        break;
      case 'Enter':
        e.preventDefault();
        if (selectedIndex >= 0) {
          handleSuggestionSelect(suggestions[selectedIndex]);
        }
        break;
      case 'Escape':
        setShowSuggestions(false);
        setSelectedIndex(-1);
        break;
    }
  };

  const handleSuggestionSelect = (user) => {
    setQuery(user.login);
    setShowSuggestions(false);
    setSelectedIndex(-1);
    onUserSelect(user);
  };

  const handleClear = () => {
    setQuery('');
    setShowSuggestions(false);
    setSelectedIndex(-1);
    inputRef.current?.focus();
  };

  const handleBlur = () => {
    // Delay hiding suggestions to allow for clicks
    setTimeout(() => {
      setShowSuggestions(false);
      setSelectedIndex(-1);
    }, 200);
  };

  return (
    <div className="search-container">
      <input
        ref={inputRef}
        type="text"
        className="search-input"
        placeholder="Search GitHub users..."
        value={query}
        onChange={handleInputChange}
        onKeyDown={handleKeyDown}
        onBlur={handleBlur}
        onFocus={() => query && suggestions.length > 0 && setShowSuggestions(true)}
      />
      
      {query && (
        <button className="clear-button" onClick={handleClear} type="button">
          <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                  d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      )}

      {loading && (
        <div style={{ position: 'absolute', right: '3rem', top: '50%', transform: 'translateY(-50%)' }}>
          <div className="loading-spinner" />
        </div>
      )}

      {showSuggestions && (
        <div className="suggestions">
          {suggestions.map((user, index) => (
            <div
              key={user.id}
              className={`suggestion-item ${index === selectedIndex ? 'highlighted' : ''}`}
              onClick={() => handleSuggestionSelect(user)}
            >
              <img
                src={user.avatar_url}
                alt={user.login}
                className="suggestion-avatar"
              />
              <div className="suggestion-info">
                <h4>{user.login}</h4>
                <p>{user.type}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchBox;