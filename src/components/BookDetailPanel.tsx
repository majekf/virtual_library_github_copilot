import React, { useState } from 'react';
import { useLibraryStore } from '../store/libraryStore';

const BookDetailPanel: React.FC = () => {
  const { 
    selectedBook, 
    books, 
    setShowBookDetail, 
    setSelectedBook,
    deleteBook 
  } = useLibraryStore();

  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [isBookOpen, setIsBookOpen] = useState(false);

  const book = books.find(b => b.id === selectedBook);

  if (!book) {
    return null;
  }

  const handleClose = () => {
    setShowBookDetail(false);
    setSelectedBook(null);
  };

  const handleOpenBook = () => {
    setIsBookOpen(true);
  };

  const handleCloseBook = () => {
    setIsBookOpen(false);
  };

  const handleDelete = () => {
    if (selectedBook) {
      deleteBook(selectedBook);
      handleClose();
    }
  };

  if (isBookOpen) {
    return (
      <div className="modal-overlay ui-element">
        <div className="modal" style={{ maxWidth: '600px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h2>{book.title}</h2>
            <button 
              className="button secondary"
              onClick={handleCloseBook}
              style={{ padding: '5px 10px' }}
            >
              ✕
            </button>
          </div>
          
          <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
            <img 
              src={book.coverUrl} 
              alt={`Cover of ${book.title}`}
              style={{ width: '150px', height: '225px', objectFit: 'cover', borderRadius: '8px' }}
            />
            
            <div style={{ flex: 1 }}>
              <h3 style={{ marginBottom: '10px', color: '#4a9eff' }}>by {book.author}</h3>
              
              {book.tags.length > 0 && (
                <div className="book-tags" style={{ marginBottom: '15px' }}>
                  {book.tags.map((tag, index) => (
                    <span key={index} className="book-tag">{tag}</span>
                  ))}
                </div>
              )}
              
              {book.isbn && (
                <p style={{ color: '#888', fontSize: '12px', marginBottom: '15px' }}>
                  ISBN: {book.isbn}
                </p>
              )}
            </div>
          </div>
          
          <div style={{ 
            background: '#1a1a1a', 
            padding: '20px', 
            borderRadius: '8px',
            border: '1px solid #333',
            minHeight: '200px'
          }}>
            <h4 style={{ marginBottom: '15px', color: '#ccc' }}>First Page</h4>
            <div style={{ lineHeight: '1.6', color: '#ddd' }}>
              {book.description || 'No description available for this book.'}
            </div>
          </div>
          
          <div className="button-group" style={{ marginTop: '20px' }}>
            <button 
              className="button secondary"
              onClick={handleCloseBook}
            >
              Close Book
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="book-detail ui-element">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '15px' }}>
        <h3 style={{ margin: 0, fontSize: '18px' }}>{book.title}</h3>
        <button 
          onClick={handleClose}
          style={{ 
            background: 'none', 
            border: 'none', 
            color: '#888', 
            cursor: 'pointer',
            fontSize: '16px'
          }}
          aria-label="Close detail panel"
        >
          ✕
        </button>
      </div>

      <img 
        src={book.coverUrl} 
        alt={`Cover of ${book.title}`}
        className="book-cover-large"
      />

      <div className="book-meta">
        <p><strong>Author:</strong> {book.author}</p>
        
        {book.isbn && (
          <p><strong>ISBN:</strong> {book.isbn}</p>
        )}
        
        {book.tags.length > 0 && (
          <div className="book-tags">
            {book.tags.map((tag, index) => (
              <span key={index} className="book-tag">{tag}</span>
            ))}
          </div>
        )}
        
        <p style={{ fontSize: '12px', color: '#888' }}>
          Added: {new Date(book.createdAt).toLocaleDateString()}
        </p>
        
        {book.coverGenerated && (
          <p style={{ fontSize: '11px', color: '#666', fontStyle: 'italic' }}>
            Cover auto-generated
          </p>
        )}
      </div>

      <div className="book-actions">
        <button 
          className="button"
          onClick={handleOpenBook}
        >
          📖 Open
        </button>
        
        <button 
          className="button secondary"
          onClick={() => setShowDeleteConfirm(true)}
        >
          🗑️ Delete
        </button>
      </div>

      {showDeleteConfirm && (
        <div style={{ 
          marginTop: '15px', 
          padding: '10px', 
          background: 'rgba(231, 76, 60, 0.1)',
          border: '1px solid rgba(231, 76, 60, 0.3)',
          borderRadius: '6px'
        }}>
          <p style={{ fontSize: '12px', marginBottom: '10px' }}>
            Are you sure you want to delete this book?
          </p>
          <div style={{ display: 'flex', gap: '5px' }}>
            <button 
              className="button danger"
              onClick={handleDelete}
              style={{ fontSize: '11px', padding: '5px 8px' }}
            >
              Yes, Delete
            </button>
            <button 
              className="button secondary"
              onClick={() => setShowDeleteConfirm(false)}
              style={{ fontSize: '11px', padding: '5px 8px' }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookDetailPanel;