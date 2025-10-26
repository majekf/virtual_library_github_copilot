import { Suspense, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { ErrorBoundary } from './components/ErrorBoundary';
import Scene from './components/Scene';
import UI from './components/UI';
import LoadingScreen from './components/LoadingScreen';
import ErrorFallback from './components/ErrorFallback';
import { initializeSampleLibrary } from './utils/bookUtils';
import { useKeyboardNavigation } from './hooks/useKeyboardNavigation';
import { logBrowserInfo } from './utils/browserDetection';

function App() {
  // Enable keyboard navigation
  useKeyboardNavigation();

  useEffect(() => {
    // Log browser info for debugging
    logBrowserInfo();
    
    // Initialize sample library on first load
    initializeSampleLibrary().catch(console.error);
  }, []);

  return (
    <div className="scene-container">
      <ErrorBoundary FallbackComponent={ErrorFallback}>
        <Canvas
          camera={{ 
            position: [0, 1.5, 4], 
            fov: 60,
            near: 0.1,
            far: 100
          }}
          gl={{
            antialias: true,
            alpha: false,
            powerPreference: 'high-performance'
          }}
          dpr={[1, 2]}
          onCreated={({ gl }) => {
            gl.outputColorSpace = 'srgb';
            gl.toneMapping = 1; // ACESFilmicToneMapping
            gl.toneMappingExposure = 1.0;
          }}
        >
          <Suspense fallback={null}>
            <Scene />
          </Suspense>
        </Canvas>
        
        <UI />
      </ErrorBoundary>
      
      <Suspense fallback={<LoadingScreen />}>
        {/* Additional async components can be added here */}
      </Suspense>
    </div>
  );
}

export default App;