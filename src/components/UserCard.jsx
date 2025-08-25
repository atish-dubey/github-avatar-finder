import React from 'react';

const UserCard = ({ user }) => {
  if (!user) return null;

  const handleAvatarClick = () => {
    window.open(user.html_url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="user-card">
      <img
        src={user.avatar_url}
        alt={`${user.login}'s avatar`}
        className="user-avatar"
        onClick={handleAvatarClick}
      />
      <div className="user-info">
        <h2>{user.name || user.login}</h2>
        <p>@{user.login}</p>
        {user.bio && <p>{user.bio}</p>}
        <a
          href={user.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="profile-link"
        >
          <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
          View Profile
        </a>
      </div>
    </div>
  );
};

export default UserCard;