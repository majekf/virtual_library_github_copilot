import React, { useRef } from 'react';
import { 
  OrbitControls, 
  Environment, 
  ContactShadows,
  PerspectiveCamera
} from '@react-three/drei';
import Room from './Room';
import BookcaseSystem from './BookcaseSystem';

const Scene: React.FC = () => {
  const directionalLightRef = useRef<THREE.DirectionalLight>(null);
  
  // Optional light helper for development
  // useHelper(directionalLightRef, DirectionalLightHelper, 1);

  // Removed camera animation that was causing flickering
  // useFrame((state) => {
  //   // Subtle camera movement for life
  //   if (camera) {
  //     camera.position.y = 1.5 + Math.sin(state.clock.elapsedTime * 0.2) * 0.02;
  //   }
  // });

  return (
    <>
      {/* Camera with smooth controls */}
      <PerspectiveCamera makeDefault position={[0, 1.5, 4]} fov={60} />
      
      <OrbitControls
        enablePan={true}
        enableZoom={true}
        enableRotate={true}
        minDistance={2}
        maxDistance={8}
        minPolarAngle={Math.PI / 6}
        maxPolarAngle={Math.PI / 2.2}
        enableDamping={true}
        dampingFactor={0.05}
        rotateSpeed={0.5}
        zoomSpeed={0.8}
        target={[0, 1, 0]}
      />

      {/* Lighting Setup - Three-point cinematic lighting */}
      
      {/* Ambient light for overall illumination */}
      <ambientLight intensity={0.3} color="#ffffff" />
      
      {/* Key light - warm directional */}
      <directionalLight
        ref={directionalLightRef}
        position={[5, 8, 3]}
        intensity={1.2}
        color="#fff8e1"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={20}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
        shadow-bias={-0.0001}
      />
      
      {/* Fill light - cooler, softer */}
      <directionalLight
        position={[-3, 4, 2]}
        intensity={0.6}
        color="#e3f2fd"
      />
      
      {/* Rim light - subtle back lighting */}
      <pointLight
        position={[0, 3, -4]}
        intensity={0.4}
        color="#fff3e0"
        decay={2}
      />
      
      {/* Warm accent lights */}
      <pointLight
        position={[2, 1, 1]}
        intensity={0.3}
        color="#ffab40"
        decay={2}
      />
      
      <pointLight
        position={[-2, 0.5, 0.5]}
        intensity={0.2}
        color="#ff8a65"
        decay={2}
      />

      {/* Environment map for reflections and ambient lighting */}
      <Environment
        preset="apartment"
        background={false}
        environmentIntensity={0.4}
      />

      {/* Contact shadows for realism */}
      <ContactShadows
        position={[0, 0, 0]}
        opacity={0.5}
        scale={10}
        blur={2}
        far={4}
        resolution={256}
        color="#000000"
      />

      {/* Simple test cube first */}
      <mesh position={[0, 1, 0]} castShadow>
        <boxGeometry args={[0.5, 0.5, 0.5]} />
        <meshStandardMaterial color="orange" />
      </mesh>

      {/* Room environment */}
      <Room />
      
      {/* Bookcase system with books */}
      <BookcaseSystem />
      
      {/* Post-processing effects - disabled for debugging */}
      {/* <PostProcessing /> */}
    </>
  );
};

export default Scene;