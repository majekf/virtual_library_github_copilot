import { useEffect, useCallback } from 'react';
import { useLibraryStore } from '../store/libraryStore';

export const useKeyboardNavigation = () => {
  const { 
    books, 
    selectedBook, 
    setSelectedBook, 
    setShowBookDetail,
    setShowAddBookModal,
    setShowSettings,
    showBookDetail,
    showAddBookModal,
    showSettings
  } = useLibraryStore();

  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    // Don't interfere if user is typing in an input
    if ((event.target as HTMLElement).tagName === 'INPUT' || 
        (event.target as HTMLElement).tagName === 'TEXTAREA') {
      return;
    }

    // Modal-specific shortcuts
    if (showBookDetail || showAddBookModal || showSettings) {
      if (event.key === 'Escape') {
        event.preventDefault();
        if (showBookDetail) setShowBookDetail(false);
        if (showAddBookModal) setShowAddBookModal(false);
        if (showSettings) setShowSettings(false);
        setSelectedBook(null);
      }
      return; // Don't process other shortcuts when modal is open
    }

    switch (event.key) {
      case 'Escape':
        event.preventDefault();
        setSelectedBook(null);
        setShowBookDetail(false);
        break;

      case 'Enter':
      case ' ': // Space bar
        event.preventDefault();
        if (selectedBook) {
          setShowBookDetail(true);
        }
        break;

      case 'ArrowRight':
      case 'ArrowDown':
        event.preventDefault();
        navigateToNextBook();
        break;

      case 'ArrowLeft':
      case 'ArrowUp':
        event.preventDefault();
        navigateToPreviousBook();
        break;

      case 'Home':
        event.preventDefault();
        if (books.length > 0) {
          setSelectedBook(books[0].id);
        }
        break;

      case 'End':
        event.preventDefault();
        if (books.length > 0) {
          setSelectedBook(books[books.length - 1].id);
        }
        break;

      case 'a':
      case 'A':
        if (event.ctrlKey || event.metaKey) return; // Allow Ctrl+A
        event.preventDefault();
        setShowAddBookModal(true);
        break;

      case 's':
      case 'S':
        if (event.ctrlKey || event.metaKey) return; // Allow Ctrl+S
        event.preventDefault();
        setShowSettings(true);
        break;

      case '/':
        event.preventDefault();
        focusSearchInput();
        break;

      case '?':
        event.preventDefault();
        showKeyboardShortcuts();
        break;

      default:
        // Number keys for quick book selection
        if (event.key >= '1' && event.key <= '9') {
          event.preventDefault();
          const index = parseInt(event.key) - 1;
          if (books[index]) {
            setSelectedBook(books[index].id);
          }
        }
        break;
    }
  }, [
    books, 
    selectedBook, 
    setSelectedBook, 
    setShowBookDetail, 
    setShowAddBookModal, 
    setShowSettings,
    showBookDetail,
    showAddBookModal,
    showSettings
  ]);

  const navigateToNextBook = () => {
    if (books.length === 0) return;
    
    if (!selectedBook) {
      setSelectedBook(books[0].id);
      return;
    }

    const currentIndex = books.findIndex(book => book.id === selectedBook);
    const nextIndex = (currentIndex + 1) % books.length;
    setSelectedBook(books[nextIndex].id);
  };

  const navigateToPreviousBook = () => {
    if (books.length === 0) return;
    
    if (!selectedBook) {
      setSelectedBook(books[books.length - 1].id);
      return;
    }

    const currentIndex = books.findIndex(book => book.id === selectedBook);
    const prevIndex = currentIndex === 0 ? books.length - 1 : currentIndex - 1;
    setSelectedBook(books[prevIndex].id);
  };

  const focusSearchInput = () => {
    const searchInput = document.querySelector('.search-input') as HTMLInputElement;
    if (searchInput) {
      searchInput.focus();
    }
  };

  const showKeyboardShortcuts = () => {
    const shortcuts = `
Keyboard Shortcuts:

Navigation:
- Arrow Keys / WASD: Navigate between books
- Enter / Space: Open selected book
- Home: Select first book
- End: Select last book
- 1-9: Select book by number
- Escape: Clear selection / Close dialogs

Actions:
- A: Add new book
- S: Open settings
- /: Focus search
- ?: Show this help

Dialogs:
- Escape: Close any open dialog
- Tab: Navigate form fields
    `;
    
    alert(shortcuts.trim());
  };

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  return {
    navigateToNextBook,
    navigateToPreviousBook,
    focusSearchInput,
    showKeyboardShortcuts
  };
};