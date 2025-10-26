import React from 'react';
import { useLibraryStore } from '../store/libraryStore';

const SearchBar: React.FC = () => {
  const { searchQuery, setSearchQuery } = useLibraryStore();

  return (
    <div className="search-container ui-element">
      <input
        type="text"
        className="search-input"
        placeholder="Search books, authors, tags..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        aria-label="Search library"
      />
    </div>
  );
};

export default SearchBar;