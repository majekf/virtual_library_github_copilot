import React, { useState } from 'react';
import { useLibraryStore, useAvailableSlot } from '../store/libraryStore';
import { coverGenerator } from '../utils/coverGenerator';

const AddBookModal: React.FC = () => {
  const { setShowAddBookModal, addBook, bookcases } = useLibraryStore();
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    description: '',
    isbn: '',
    tags: '',
    coverFile: null as File | null,
    selectedBookcase: bookcases[0]?.id || ''
  });
  const [isGeneratingCover, setIsGeneratingCover] = useState(false);

  const availableSlot = useAvailableSlot(formData.selectedBookcase);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title || !formData.author || !availableSlot) {
      alert('Please fill in required fields and ensure there is space in the selected bookcase.');
      return;
    }

    setIsGeneratingCover(true);

    try {
      let coverUrl = '';
      
      // Handle cover generation or upload
      if (formData.coverFile) {
        // Convert file to data URL
        const reader = new FileReader();
        coverUrl = await new Promise<string>((resolve) => {
          reader.onload = (e) => resolve(e.target?.result as string);
          reader.readAsDataURL(formData.coverFile!);
        });
      } else {
        // Generate cover automatically
        const tags = formData.tags.split(',').map(tag => tag.trim()).filter(Boolean);
        coverUrl = await coverGenerator.generateCover({
          title: formData.title,
          author: formData.author,
          tags,
          style: 'modern'
        });
      }

      // Create book
      const newBook = {
        title: formData.title,
        author: formData.author,
        description: formData.description,
        isbn: formData.isbn || undefined,
        tags: formData.tags.split(',').map(tag => tag.trim()).filter(Boolean),
        coverUrl,
        coverGenerated: !formData.coverFile,
        position: {
          bookcaseId: formData.selectedBookcase,
          shelfIndex: availableSlot.shelfIndex,
          slotIndex: availableSlot.slotIndex,
          rotation: 0
        },
        dimensions: {
          width: 0.03,
          height: 0.25,
          depth: 0.18
        }
      };

      addBook(newBook);
      setShowAddBookModal(false);
      
      // Reset form
      setFormData({
        title: '',
        author: '',
        description: '',
        isbn: '',
        tags: '',
        coverFile: null,
        selectedBookcase: bookcases[0]?.id || ''
      });
    } catch (error) {
      console.error('Failed to add book:', error);
      alert('Failed to add book. Please try again.');
    } finally {
      setIsGeneratingCover(false);
    }
  };

  const handleCancel = () => {
    setShowAddBookModal(false);
  };

  const handleCoverUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData(prev => ({ ...prev, coverFile: file }));
    }
  };

  return (
    <div className="modal-overlay ui-element">
      <div className="modal">
        <h2>Add New Book</h2>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Title *</label>
            <input
              id="title"
              type="text"
              value={formData.title}
              onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
              required
              autoFocus
            />
          </div>

          <div className="form-group">
            <label htmlFor="author">Author *</label>
            <input
              id="author"
              type="text"
              value={formData.author}
              onChange={(e) => setFormData(prev => ({ ...prev, author: e.target.value }))}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Brief description or synopsis..."
            />
          </div>

          <div className="form-group">
            <label htmlFor="isbn">ISBN</label>
            <input
              id="isbn"
              type="text"
              value={formData.isbn}
              onChange={(e) => setFormData(prev => ({ ...prev, isbn: e.target.value }))}
              placeholder="Optional"
            />
          </div>

          <div className="form-group">
            <label htmlFor="tags">Tags</label>
            <input
              id="tags"
              type="text"
              value={formData.tags}
              onChange={(e) => setFormData(prev => ({ ...prev, tags: e.target.value }))}
              placeholder="fiction, sci-fi, adventure (comma separated)"
            />
          </div>

          <div className="form-group">
            <label htmlFor="bookcase">Bookcase</label>
            <select
              id="bookcase"
              value={formData.selectedBookcase}
              onChange={(e) => setFormData(prev => ({ ...prev, selectedBookcase: e.target.value }))}
            >
              {bookcases.map((bookcase) => (
                <option key={bookcase.id} value={bookcase.id}>
                  Bookcase {bookcase.id.slice(-1)}
                </option>
              ))}
            </select>
            {!availableSlot && (
              <p style={{ color: '#e74c3c', fontSize: '12px', marginTop: '5px' }}>
                No available slots in selected bookcase
              </p>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="cover">Book Cover</label>
            <input
              id="cover"
              type="file"
              accept="image/*"
              onChange={handleCoverUpload}
            />
            <p style={{ fontSize: '12px', color: '#888', marginTop: '5px' }}>
              Leave empty to auto-generate a cover based on title and tags
            </p>
          </div>

          <div className="button-group">
            <button 
              type="button" 
              className="button secondary"
              onClick={handleCancel}
              disabled={isGeneratingCover}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="button"
              disabled={isGeneratingCover || !availableSlot}
            >
              {isGeneratingCover ? 'Adding Book...' : 'Add Book'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddBookModal;