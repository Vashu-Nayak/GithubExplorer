import React, { useState, useMemo } from 'react';
import RepoCard from './RepoCard';

const RepoList = ({ repos, loading, error, username }) => {
  const [sortBy, setSortBy] = useState('stars'); // 'stars' or 'forks'
  const [filterLang, setFilterLang] = useState('All');

  // Generate unique language list for the filter dropdown
  const languages = useMemo(() => {
    const langs = repos?.map(r => r.language).filter(Boolean) || [];
    return ['All', ...new Set(langs)];
  }, [repos]);

  // Derived State: Filter and Sort the repos
  const filteredAndSortedRepos = useMemo(() => {
    if (!repos) return [];

    return repos
      .filter(repo => filterLang === 'All' || repo.language === filterLang)
      .sort((a, b) => {
        if (sortBy === 'stars') return b.stargazers_count - a.stargazers_count;
        if (sortBy === 'forks') return b.forks_count - a.forks_count;
        return 0;
      });
  }, [repos, sortBy, filterLang]);

  if (loading) return <div className="state-message">Loading {username}'s repos...</div>;
  if (error) return <div className="state-message error">{error}</div>;
  if (repos && repos.length === 0) return <div className="state-message">This user has no public repositories.</div>;

  return (
    <div className="repo-section">
      <div className="repo-controls">
        <h3>Repositories for {username}</h3>
        <div className="filters">
          <select onChange={(e) => setSortBy(e.target.value)} value={sortBy}>
            <option value="stars">Sort by Stars</option>
            <option value="forks">Sort by Forks</option>
          </select>

          <select onChange={(e) => setFilterLang(e.target.value)} value={filterLang}>
            {languages.map(lang => (
              <option key={lang} value={lang}>{lang}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="repo-grid">
        {filteredAndSortedRepos.map(repo => (
          <RepoCard key={repo.id} repo={repo} />
        ))}
      </div>
    </div>
  );
};

export default RepoList;