import React from 'react';

const UserCard = ({ user, onSelect }) => {
  return (
    <div className="user-card" onClick={() => onSelect(user.login)}>
      <img 
        src={user.avatar_url} 
        alt={`${user.login} avatar`} 
        className="avatar" 
      />
      <div className="user-info">
        <h3>{user.login}</h3>
        <span>View Repositories →</span>
      </div>
    </div>
  );
};

export default UserCard;