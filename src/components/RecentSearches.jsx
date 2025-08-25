import React from 'react';

const RecentSearches = ({ searches, onSelect }) => {
  if (!searches || searches.length === 0) return null;

  return (
    <div className="recent-searches">
      <h3>Recent Searches</h3>
      <div className="recent-list">
        {searches.map((user) => (
          <button
            key={user.id}
            className="recent-item"
            onClick={() => onSelect(user.login)}
            type="button"
          >
            {user.login}
          </button>
        ))}
      </div>
    </div>
  );
};

export default RecentSearches;