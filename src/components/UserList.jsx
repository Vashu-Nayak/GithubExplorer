import React from 'react';
import UserCard from './UserCard';

const UserList = ({ users, loading, error, onSelectUser }) => {
  // 1. Loading State
  if (loading) return <div className="state-message">Searching for users...</div>;

  // 2. Error State
  if (error) return <div className="state-message error">Error: {error}</div>;

  // 3. Empty State (Only if users is an empty array, not null)
  if (users && users.length === 0) {
    return <div className="state-message">No users found. Try a different name.</div>;
  }

  // 4. Data State
  return (
    <div className="user-grid">
      {users?.map((user) => (
        <UserCard 
          key={user.id} 
          user={user} 
          onSelect={onSelectUser} 
        />
      ))}
    </div>
  );
};

export default UserList;