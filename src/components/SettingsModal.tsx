import React from 'react';
import { useLibraryStore } from '../store/libraryStore';

const SettingsModal: React.FC = () => {
  const { 
    setShowSettings, 
    sortBy, 
    sortOrder, 
    setSortBy, 
    setSortOrder,
    books,
    bookcases,
    addBookcase
  } = useLibraryStore();

  const handleClose = () => {
    setShowSettings(false);
  };

  const handleAddBookcase = () => {
    const newBookcase = {
      position: { x: bookcases.length * 3.5, y: 0, z: -2.5 },
      rotation: { x: 0, y: 0, z: 0 },
      shelves: 5,
      slotsPerShelf: 12,
      dimensions: {
        width: 3.0,
        height: 2.0,
        depth: 0.3,
        shelfHeight: 0.35,
        shelfDepth: 0.25
      }
    };
    
    addBookcase(newBookcase);
  };

  const totalBooks = books.length;
  const totalCapacity = bookcases.reduce((total, bookcase) => 
    total + (bookcase.shelves * bookcase.slotsPerShelf), 0
  );

  return (
    <div className="modal-overlay ui-element">
      <div className="modal">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2>Library Settings</h2>
          <button 
            onClick={handleClose}
            style={{ 
              background: 'none', 
              border: 'none', 
              color: '#888', 
              cursor: 'pointer',
              fontSize: '20px'
            }}
            aria-label="Close settings"
          >
            ✕
          </button>
        </div>

        {/* Library Statistics */}
        <div style={{ marginBottom: '30px' }}>
          <h3 style={{ marginBottom: '15px' }}>Library Statistics</h3>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: '1fr 1fr', 
            gap: '15px',
            padding: '15px',
            background: '#1a1a1a',
            borderRadius: '8px'
          }}>
            <div>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#4a9eff' }}>
                {totalBooks}
              </div>
              <div style={{ fontSize: '12px', color: '#888' }}>Total Books</div>
            </div>
            <div>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#4a9eff' }}>
                {bookcases.length}
              </div>
              <div style={{ fontSize: '12px', color: '#888' }}>Bookcases</div>
            </div>
            <div>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#4a9eff' }}>
                {Math.round((totalBooks / totalCapacity) * 100)}%
              </div>
              <div style={{ fontSize: '12px', color: '#888' }}>Capacity Used</div>
            </div>
            <div>
              <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#4a9eff' }}>
                {totalCapacity - totalBooks}
              </div>
              <div style={{ fontSize: '12px', color: '#888' }}>Available Slots</div>
            </div>
          </div>
        </div>

        {/* Sorting Options */}
        <div style={{ marginBottom: '30px' }}>
          <h3 style={{ marginBottom: '15px' }}>Sorting & Display</h3>
          
          <div className="form-group">
            <label htmlFor="sortBy">Sort Books By</label>
            <select
              id="sortBy"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'title' | 'author' | 'createdAt')}
            >
              <option value="title">Title</option>
              <option value="author">Author</option>
              <option value="createdAt">Date Added</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="sortOrder">Sort Order</label>
            <select
              id="sortOrder"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value as 'asc' | 'desc')}
            >
              <option value="asc">Ascending</option>
              <option value="desc">Descending</option>
            </select>
          </div>
        </div>

        {/* Bookcase Management */}
        <div style={{ marginBottom: '30px' }}>
          <h3 style={{ marginBottom: '15px' }}>Bookcase Management</h3>
          
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            padding: '10px',
            background: '#1a1a1a',
            borderRadius: '6px',
            marginBottom: '10px'
          }}>
            <span>Add new bookcase</span>
            <button 
              className="button"
              onClick={handleAddBookcase}
              style={{ padding: '5px 10px', fontSize: '12px' }}
            >
              + Add Bookcase
            </button>
          </div>
          
          <p style={{ fontSize: '12px', color: '#888' }}>
            New bookcases will be placed next to existing ones. You can have multiple bookcases to organize your growing collection.
          </p>
        </div>

        {/* About */}
        <div style={{ marginBottom: '20px' }}>
          <h3 style={{ marginBottom: '15px' }}>About</h3>
          <p style={{ fontSize: '14px', color: '#888', lineHeight: '1.5' }}>
            Virtual 3D Library - A cozy, interactive environment for managing your personal book collection. 
            Explore your books in a beautiful 3D space, add new titles with automatic cover generation, 
            and organize your library exactly how you want it.
          </p>
        </div>

        <div className="button-group">
          <button 
            className="button"
            onClick={handleClose}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;