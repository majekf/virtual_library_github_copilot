import React from 'react';
import { useLibraryStore } from '../store/libraryStore';
import KeyboardHelpModal from './KeyboardHelpModal';

const HUD: React.FC = () => {
  const { 
    setShowAddBookModal, 
    setShowSettings,
    exportLibrary,
    books
  } = useLibraryStore();

  const handleExport = () => {
    const data = exportLibrary();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'virtual-library.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          const content = e.target?.result as string;
          try {
            useLibraryStore.getState().importLibrary(content);
          } catch (error) {
            alert('Failed to import library file. Please check the file format.');
          }
        };
        reader.readAsText(file);
      }
    };
    input.click();
  };

  return (
    <div className="hud ui-element">
      <button 
        className="hud-button"
        onClick={() => setShowAddBookModal(true)}
        aria-label="Add new book"
      >
        📚 Add Book
      </button>
      
      <button 
        className="hud-button"
        onClick={() => setShowSettings(true)}
        aria-label="Open settings"
      >
        ⚙️ Settings
      </button>
      
      <button 
        className="hud-button"
        onClick={handleExport}
        aria-label="Export library"
        disabled={books.length === 0}
      >
        📤 Export
      </button>
      
      <button 
        className="hud-button"
        onClick={handleImport}
        aria-label="Import library"
      >
        📥 Import
      </button>

      <KeyboardHelpModal />

      <div className="hud-button" style={{ background: 'rgba(0,0,0,0.5)', cursor: 'default' }}>
        📖 {books.length} books
      </div>
    </div>
  );
};

export default HUD;