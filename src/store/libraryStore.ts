import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';
import { LibraryStore, Book, Bookcase } from '../types';

const defaultBookcase: Omit<Bookcase, 'id' | 'createdAt'> = {
  position: { x: 0, y: 1.0, z: -2.5 },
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

export const useLibraryStore = create<LibraryStore>()(
  persist(
    (set, get) => ({
      // Initial state
      books: [],
      bookcases: [
        {
          ...defaultBookcase,
          id: 'bookcase-1',
          createdAt: new Date().toISOString()
        }
      ],
      selectedBook: null,
      selectedBookcase: null,
      cameraTarget: null,
      showAddBookModal: false,
      showBookDetail: false,
      showSettings: false,
      searchQuery: '',
      filterTags: [],
      sortBy: 'title',
      sortOrder: 'asc',

      // Book management actions
      addBook: (bookData) => {
        const newBook: Book = {
          ...bookData,
          id: uuidv4(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };

        set((state) => ({
          books: [...state.books, newBook]
        }));
      },

      updateBook: (id, updates) => {
        set((state) => ({
          books: state.books.map((book) =>
            book.id === id
              ? { ...book, ...updates, updatedAt: new Date().toISOString() }
              : book
          )
        }));
      },

      deleteBook: (id) => {
        set((state) => ({
          books: state.books.filter((book) => book.id !== id),
          selectedBook: state.selectedBook === id ? null : state.selectedBook
        }));
      },

      moveBook: (bookId, newPosition) => {
        set((state) => ({
          books: state.books.map((book) =>
            book.id === bookId
              ? { ...book, position: newPosition, updatedAt: new Date().toISOString() }
              : book
          )
        }));
      },

      // Bookcase management actions
      addBookcase: (bookcaseData) => {
        const newBookcase: Bookcase = {
          ...bookcaseData,
          id: uuidv4(),
          createdAt: new Date().toISOString()
        };

        set((state) => ({
          bookcases: [...state.bookcases, newBookcase]
        }));
      },

      updateBookcase: (id, updates) => {
        set((state) => ({
          bookcases: state.bookcases.map((bookcase) =>
            bookcase.id === id ? { ...bookcase, ...updates } : bookcase
          )
        }));
      },

      deleteBookcase: (id) => {
        // Don't allow deleting the last bookcase
        const { bookcases } = get();
        if (bookcases.length <= 1) return;

        set((state) => ({
          bookcases: state.bookcases.filter((bookcase) => bookcase.id !== id),
          selectedBookcase: state.selectedBookcase === id ? null : state.selectedBookcase,
          // Move books from deleted bookcase to first available bookcase
          books: state.books.map((book) =>
            book.position.bookcaseId === id
              ? {
                  ...book,
                  position: {
                    ...book.position,
                    bookcaseId: state.bookcases.find((bc) => bc.id !== id)?.id || state.bookcases[0].id
                  }
                }
              : book
          )
        }));
      },

      // UI state actions
      setSelectedBook: (id) => set({ selectedBook: id }),
      setSelectedBookcase: (id) => set({ selectedBookcase: id }),
      setCameraTarget: (target) => set({ cameraTarget: target }),
      setShowAddBookModal: (show) => set({ showAddBookModal: show }),
      setShowBookDetail: (show) => set({ showBookDetail: show }),
      setShowSettings: (show) => set({ showSettings: show }),

      // Search and filtering actions
      setSearchQuery: (query) => set({ searchQuery: query }),
      setFilterTags: (tags) => set({ filterTags: tags }),
      setSortBy: (sortBy) => set({ sortBy }),
      setSortOrder: (order) => set({ sortOrder: order }),

      // Persistence actions
      exportLibrary: () => {
        const { books, bookcases } = get();
        return JSON.stringify({ books, bookcases }, null, 2);
      },

      importLibrary: (data) => {
        try {
          const parsed = JSON.parse(data);
          if (parsed.books && parsed.bookcases) {
            set({
              books: parsed.books,
              bookcases: parsed.bookcases
            });
          }
        } catch (error) {
          console.error('Failed to import library:', error);
        }
      },

      saveToStorage: () => {
        // This is handled automatically by the persist middleware
      },

      loadFromStorage: () => {
        // This is handled automatically by the persist middleware
      }
    }),
    {
      name: 'virtual-library-storage',
      partialize: (state) => ({
        books: state.books,
        bookcases: state.bookcases,
        sortBy: state.sortBy,
        sortOrder: state.sortOrder
      })
    }
  )
);

// Computed selectors
export const useFilteredBooks = () => {
  const { books, searchQuery, filterTags, sortBy, sortOrder } = useLibraryStore();

  return books
    .filter((book) => {
      const matchesSearch = 
        book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesTags = 
        filterTags.length === 0 || 
        filterTags.some(tag => book.tags.includes(tag));

      return matchesSearch && matchesTags;
    })
    .sort((a, b) => {
      let comparison = 0;
      
      switch (sortBy) {
        case 'title':
          comparison = a.title.localeCompare(b.title);
          break;
        case 'author':
          comparison = a.author.localeCompare(b.author);
          break;
        case 'createdAt':
          comparison = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
          break;
      }

      return sortOrder === 'asc' ? comparison : -comparison;
    });
};

export const useBooksByBookcase = (bookcaseId: string) => {
  const books = useFilteredBooks();
  return books.filter(book => book.position.bookcaseId === bookcaseId);
};

export const useAvailableSlot = (bookcaseId: string) => {
  const books = useBooksByBookcase(bookcaseId);
  const bookcase = useLibraryStore(state => 
    state.bookcases.find(bc => bc.id === bookcaseId)
  );

  if (!bookcase) return null;

  // Find first available slot
  for (let shelfIndex = 0; shelfIndex < bookcase.shelves; shelfIndex++) {
    for (let slotIndex = 0; slotIndex < bookcase.slotsPerShelf; slotIndex++) {
      const occupied = books.some(book => 
        book.position.shelfIndex === shelfIndex && 
        book.position.slotIndex === slotIndex
      );
      
      if (!occupied) {
        return { shelfIndex, slotIndex };
      }
    }
  }

  return null; // No available slots
};