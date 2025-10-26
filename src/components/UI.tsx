import React from 'react';
import HUD from './HUD';
import SearchBar from './SearchBar';
import AddBookModal from './AddBookModal';
import BookDetailPanel from './BookDetailPanel';
import SettingsModal from './SettingsModal';
import { useLibraryStore } from '../store/libraryStore';

const UI: React.FC = () => {
  const { 
    showAddBookModal, 
    showBookDetail, 
    showSettings,
    selectedBook 
  } = useLibraryStore();

  return (
    <div className="ui-overlay">
      <HUD />
      <SearchBar />
      
      {showAddBookModal && <AddBookModal />}
      {showBookDetail && selectedBook && <BookDetailPanel />}
      {showSettings && <SettingsModal />}
    </div>
  );
};

export default UI;