export interface Book {
  id: string;
  title: string;
  author: string;
  description: string;
  isbn?: string;
  tags: string[];
  coverUrl?: string;
  coverGenerated: boolean;
  position: BookPosition;
  dimensions: BookDimensions;
  createdAt: string;
  updatedAt: string;
}

export interface BookPosition {
  bookcaseId: string;
  shelfIndex: number;
  slotIndex: number;
  rotation: number;
}

export interface BookDimensions {
  width: number;
  height: number;
  depth: number;
}

export interface Bookcase {
  id: string;
  position: Vector3D;
  rotation: Vector3D;
  shelves: number;
  slotsPerShelf: number;
  dimensions: BookcaseDimensions;
  createdAt: string;
}

export interface BookcaseDimensions {
  width: number;
  height: number;
  depth: number;
  shelfHeight: number;
  shelfDepth: number;
}

export interface Vector3D {
  x: number;
  y: number;
  z: number;
}

export interface LibraryState {
  books: Book[];
  bookcases: Bookcase[];
  selectedBook: string | null;
  selectedBookcase: string | null;
  cameraTarget: Vector3D | null;
  showAddBookModal: boolean;
  showBookDetail: boolean;
  showSettings: boolean;
  searchQuery: string;
  filterTags: string[];
  sortBy: 'title' | 'author' | 'createdAt';
  sortOrder: 'asc' | 'desc';
}

export interface LibraryActions {
  // Book management
  addBook: (book: Omit<Book, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateBook: (id: string, updates: Partial<Book>) => void;
  deleteBook: (id: string) => void;
  moveBook: (bookId: string, newPosition: BookPosition) => void;
  
  // Bookcase management
  addBookcase: (bookcase: Omit<Bookcase, 'id' | 'createdAt'>) => void;
  updateBookcase: (id: string, updates: Partial<Bookcase>) => void;
  deleteBookcase: (id: string) => void;
  
  // UI state
  setSelectedBook: (id: string | null) => void;
  setSelectedBookcase: (id: string | null) => void;
  setCameraTarget: (target: Vector3D | null) => void;
  setShowAddBookModal: (show: boolean) => void;
  setShowBookDetail: (show: boolean) => void;
  setShowSettings: (show: boolean) => void;
  
  // Search and filtering
  setSearchQuery: (query: string) => void;
  setFilterTags: (tags: string[]) => void;
  setSortBy: (sortBy: 'title' | 'author' | 'createdAt') => void;
  setSortOrder: (order: 'asc' | 'desc') => void;
  
  // Persistence
  exportLibrary: () => string;
  importLibrary: (data: string) => void;
  saveToStorage: () => void;
  loadFromStorage: () => void;
}

export type LibraryStore = LibraryState & LibraryActions;

export interface CoverGenerationOptions {
  title: string;
  author: string;
  tags: string[];
  colorPalette?: string[];
  style?: 'minimal' | 'classic' | 'modern' | 'vintage';
}

export interface RoomEnvironment {
  lighting: {
    ambientIntensity: number;
    directionalIntensity: number;
    pointLights: PointLight[];
  };
  materials: {
    floorTexture: string;
    wallTexture: string;
    rugTexture: string;
  };
  furniture: {
    sofa: FurnitureItem;
    lamp: FurnitureItem;
    rug: FurnitureItem;
  };
}

export interface PointLight {
  position: Vector3D;
  color: string;
  intensity: number;
  decay: number;
}

export interface FurnitureItem {
  position: Vector3D;
  rotation: Vector3D;
  scale: Vector3D;
  modelUrl?: string;
}