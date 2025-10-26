import { Book, BookPosition } from '../types';
import { coverGenerator } from './coverGenerator';

export const sampleBooks: Omit<Book, 'id' | 'createdAt' | 'updatedAt'>[] = [
  {
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    description: "A classic American novel set in the summer of 1922, following the mysterious millionaire Jay Gatsby and his pursuit of his lost love, Daisy Buchanan. A tale of love, wealth, and the American Dream in the Jazz Age.",
    tags: ["fiction", "classic", "american literature"],
    coverGenerated: true,
    coverUrl: '',
    position: {
      bookcaseId: 'bookcase-1',
      shelfIndex: 0,
      slotIndex: 0,
      rotation: 0
    },
    dimensions: {
      width: 0.03,
      height: 0.25,
      depth: 0.18
    }
  },
  {
    title: "Dune",
    author: "Frank Herbert",
    description: "Set in the distant future amidst a feudal interstellar society, this epic science fiction novel follows Paul Atreides as he navigates political intrigue, mystical powers, and ecological transformation on the desert planet Arrakis.",
    tags: ["sci-fi", "space opera", "classic"],
    coverGenerated: true,
    coverUrl: '',
    position: {
      bookcaseId: 'bookcase-1',
      shelfIndex: 0,
      slotIndex: 1,
      rotation: 0
    },
    dimensions: {
      width: 0.035,
      height: 0.26,
      depth: 0.19
    }
  },
  {
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    description: "Follow Bilbo Baggins, a reluctant hobbit, as he embarks on an unexpected adventure with thirteen dwarves and the wizard Gandalf to reclaim the lost kingdom of Erebor from the dragon Smaug. A timeless tale of courage, friendship, and discovery.",
    tags: ["fantasy", "adventure", "classic"],
    coverGenerated: true,
    coverUrl: '',
    position: {
      bookcaseId: 'bookcase-1',
      shelfIndex: 0,
      slotIndex: 2,
      rotation: 0
    },
    dimensions: {
      width: 0.032,
      height: 0.24,
      depth: 0.17
    }
  },
  {
    title: "Atomic Habits",
    author: "James Clear",
    description: "A practical guide to building good habits and breaking bad ones. Clear reveals simple strategies to form habits that stick, showing how tiny changes can lead to remarkable results over time.",
    tags: ["self-help", "productivity", "psychology"],
    coverGenerated: true,
    coverUrl: '',
    position: {
      bookcaseId: 'bookcase-1',
      shelfIndex: 1,
      slotIndex: 0,
      rotation: 0
    },
    dimensions: {
      width: 0.028,
      height: 0.23,
      depth: 0.16
    }
  },
  {
    title: "The Midnight Library",
    author: "Matt Haig",
    description: "Between life and death there is a library. When Nora Seed finds herself in the Midnight Library, she has a chance to live countless alternate versions of her life and discover which choices would lead to a life worth living.",
    tags: ["fiction", "contemporary", "philosophy"],
    coverGenerated: true,
    coverUrl: '',
    position: {
      bookcaseId: 'bookcase-1',
      shelfIndex: 1,
      slotIndex: 1,
      rotation: 0
    },
    dimensions: {
      width: 0.029,
      height: 0.24,
      depth: 0.17
    }
  }
];

export const generateSampleCovers = async (): Promise<void> => {
  for (const book of sampleBooks) {
    try {
      const coverUrl = await coverGenerator.generateCover({
        title: book.title,
        author: book.author,
        tags: book.tags,
        style: book.tags.includes('classic') ? 'vintage' : 
              book.tags.includes('sci-fi') ? 'modern' :
              book.tags.includes('fantasy') ? 'classic' : 'modern'
      });
      book.coverUrl = coverUrl;
    } catch (error) {
      console.warn(`Failed to generate cover for "${book.title}":`, error);
      book.coverUrl = '/textures/default-book-cover.jpg';
    }
  }
};

export const initializeSampleLibrary = async () => {
  // Force initialize sample books for debugging
  console.log('Initializing sample library...');
  
  // Check if library already has books
  const stored = localStorage.getItem('virtual-library-storage');
  if (stored) {
    try {
      const data = JSON.parse(stored);
      if (data.state?.books?.length > 0) {
        console.log('Library already has', data.state.books.length, 'books');
        return; // Already has books, don't add samples
      }
    } catch (error) {
      console.warn('Failed to parse stored library data:', error);
    }
  }

  // Skip cover generation for now - just add books with default covers
  try {
    const { useLibraryStore } = await import('../store/libraryStore');
    const addBook = useLibraryStore.getState().addBook;
    
    console.log('Adding', sampleBooks.length, 'sample books...');
    
    sampleBooks.forEach((book, index) => {
      console.log(`Adding book ${index + 1}:`, book.title);
      addBook({
        ...book,
        coverUrl: '' // Will use default color
      });
    });
    
    console.log('Sample library initialization complete');
  } catch (error) {
    console.error('Failed to initialize sample library:', error);
  }
};

export const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};

export const generateBookId = (): string => {
  return `book-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
};

export const calculateBookPosition = (
  bookcaseId: string, 
  shelfIndex: number, 
  slotIndex: number
): BookPosition => {
  return {
    bookcaseId,
    shelfIndex,
    slotIndex,
    rotation: 0
  };
};

export const getAvailableTags = (books: Book[]): string[] => {
  const allTags = books.flatMap(book => book.tags);
  return Array.from(new Set(allTags)).sort();
};

export const searchBooks = (books: Book[], query: string): Book[] => {
  if (!query.trim()) return books;
  
  const searchTerm = query.toLowerCase();
  return books.filter(book => 
    book.title.toLowerCase().includes(searchTerm) ||
    book.author.toLowerCase().includes(searchTerm) ||
    book.tags.some(tag => tag.toLowerCase().includes(searchTerm)) ||
    book.description.toLowerCase().includes(searchTerm)
  );
};

export const validateBook = (book: Partial<Book>): string[] => {
  const errors: string[] = [];
  
  if (!book.title?.trim()) {
    errors.push('Title is required');
  }
  
  if (!book.author?.trim()) {
    errors.push('Author is required');
  }
  
  if (book.title && book.title.length > 100) {
    errors.push('Title must be less than 100 characters');
  }
  
  if (book.author && book.author.length > 50) {
    errors.push('Author must be less than 50 characters');
  }
  
  return errors;
};