# Virtual 3D Library

A cozy, interactive 3D virtual library web application where you can manage your personal book collection in a beautiful 3D environment.

## Features

✨ **3D Environment**
- Photoreal 3D room with warm, cozy lighting
- Interactive camera controls (orbit, zoom, pan)
- PBR materials and postprocessing effects
- Three-point cinematic lighting setup

📚 **Book Management**
- Add books with metadata (title, author, description, tags, ISBN)
- Automatic cover generation if no cover is provided
- Click books to view details and "open" them
- Drag-and-drop rearrangement (planned)

🏠 **Library Organization**
- Expandable bookcase system
- Multiple bookcases support
- Smart placement and slot management
- Visual capacity indicators

💾 **Data Persistence**
- Local storage with automatic saving
- Import/export library as JSON
- Optional backend integration support

🎨 **User Experience**
- Responsive design for desktop and mobile
- Keyboard accessibility support
- Search and filtering
- Multiple sorting options

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **3D Rendering**: React Three Fiber + Three.js
- **State Management**: Zustand with persistence
- **Build Tool**: Vite
- **3D Utilities**: @react-three/drei, @react-three/postprocessing
- **Styling**: CSS3 with custom properties

## Getting Started

### Prerequisites

- Node.js 18+ 
- Modern browser with WebGL support

### Installation

1. Clone the repository
```bash
git clone <repository-url>
cd virtual-3d-library
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open your browser to `http://localhost:3000`

### Building for Production

```bash
npm run build
npm run preview
```

## Usage

### Adding Books

1. Click the "📚 Add Book" button in the top-left HUD
2. Fill in book details (title and author are required)
3. Optionally upload a cover image or let the app generate one automatically
4. Select which bookcase to place the book in
5. Click "Add Book"

### Interacting with Books

- **Hover**: Books will slightly move forward and scale up
- **Click**: Opens the book detail panel
- **Open Book**: Click "📖 Open" to read the first page with description

### Managing Your Library

- **Search**: Use the search bar to find books by title, author, or tags
- **Settings**: Access sorting options, library statistics, and bookcase management
- **Export/Import**: Save your library as JSON or import from a backup

### Camera Controls

- **Orbit**: Left-click and drag to rotate around the library
- **Zoom**: Mouse wheel or pinch to zoom in/out
- **Pan**: Right-click and drag (or Shift+left-click) to pan

## Customization

### Environment Variables

Create a `.env` file in the root directory:

```env
# Optional: Enable AI cover generation
VITE_OPENAI_API_KEY=your_openai_key
VITE_ENABLE_AI_COVERS=true

# Optional: Backend integration
VITE_API_BASE_URL=https://your-api.com
VITE_ENABLE_BACKEND=true
```

### Cover Generation

The app includes two cover generation methods:

1. **Algorithmic** (default): Canvas-based covers with gradients and typography
2. **AI-Generated** (optional): Requires OpenAI API key for DALL-E integration

## Architecture

### Component Structure

```
src/
├── components/
│   ├── Scene.tsx              # Main 3D scene with lighting
│   ├── Room.tsx               # Cozy room environment
│   ├── BookcaseSystem.tsx     # Manages multiple bookcases
│   ├── Bookcase.tsx           # Individual bookcase with shelves
│   ├── Book.tsx               # Interactive book objects
│   ├── PostProcessing.tsx     # Visual effects pipeline
│   ├── UI.tsx                 # Main UI container
│   ├── HUD.tsx                # Top-left controls
│   ├── SearchBar.tsx          # Book search functionality
│   ├── AddBookModal.tsx       # Add/edit book form
│   ├── BookDetailPanel.tsx    # Book details and actions
│   ├── SettingsModal.tsx      # App settings and management
│   └── ErrorBoundary.tsx      # Error handling
├── store/
│   └── libraryStore.ts        # Zustand state management
├── types/
│   └── index.ts               # TypeScript interfaces
├── utils/
│   └── coverGenerator.ts      # Automatic cover generation
└── App.tsx                    # Main application component
```

### Data Models

- **Book**: Contains metadata, position, dimensions, and cover information
- **Bookcase**: Defines structure, position, and capacity
- **LibraryState**: Global application state with books, UI state, and preferences

## Performance Optimization

- **Instanced Rendering**: Books use shared geometry for better performance
- **Texture Atlasing**: Book spines use texture atlases to reduce draw calls
- **LOD System**: Level-of-detail for books based on distance
- **Lazy Loading**: High-res textures load progressively
- **Asset Compression**: KTX2/Basis texture compression for web delivery

## Browser Compatibility

- **Chrome**: Fully supported
- **Firefox**: Fully supported  
- **Safari**: Supported (WebGL 2.0 required)
- **Edge**: Fully supported
- **Mobile**: Limited support (performance dependent)

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run test` - Run tests

### Adding New Features

1. **New Book Fields**: Update `Book` interface in `types/index.ts`
2. **Custom Furniture**: Add models to `Room.tsx`
3. **New Sorting Options**: Extend `LibraryStore` in `store/libraryStore.ts`
4. **Backend Integration**: Implement API calls in a new `services/` directory

## Future Enhancements

- **VR/AR Support**: WebXR integration for immersive viewing
- **Multi-room Libraries**: Expand beyond single room
- **Social Features**: Share libraries and recommendations
- **Reading Progress**: Track reading status and notes
- **Advanced Search**: Full-text search within book descriptions
- **Themes**: Customizable room styles and furniture
- **Book Recommendations**: AI-powered suggestions
- **Import Integrations**: Goodreads, Calibre, ISBN databases

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Three.js community for excellent 3D web capabilities
- React Three Fiber team for the React integration
- Poly Haven for CC0 HDRI environments and textures
- The open source community for inspiration and resources