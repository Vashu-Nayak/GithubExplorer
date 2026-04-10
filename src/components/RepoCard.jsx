import React from 'react';

const RepoCard = ({ repo, isBookmarked, onToggleBookmark }) => {
  return (
    <div className={`repo-card ${isBookmarked ? 'bookmarked' : ''}`}>
      <div className="repo-header">
        <h4><a href={repo.html_url} target="_blank" rel="noreferrer">{repo.name}</a></h4>
        <button 
          className="bookmark-btn" 
          onClick={() => onToggleBookmark(repo)}
        >
          {isBookmarked ? '★ Saved' : '☆ Save'}
        </button>
      </div>
      <p className="repo-desc">{repo.description || 'No description provided.'}</p>
      <div className="repo-stats">
        <span>⭐ {repo.stargazers_count}</span>
        <span>🍴 {repo.forks_count}</span>
        <span className="language-badge">{repo.language || 'Text'}</span>
      </div>
    </div>
  );
};

export default RepoCard;