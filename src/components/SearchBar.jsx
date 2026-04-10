import React, { useState, useEffect } from 'react';
import useDebounce from '../hooks/useDebounce';

const SearchBar = ({ onSearch }) => {

  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 500);

  useEffect(() => {
    // We only trigger the search if there's actually a query
    if (debouncedQuery.trim()) {
      onSearch(debouncedQuery);
    }
  }, [debouncedQuery, onSearch]);

  return (
    <div className="search-container">
      <input
        type="text"
        placeholder="Search GitHub usernames..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="search-input"
      />
    </div>
  )
}

export default SearchBar