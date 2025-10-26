import React, { useRef, useState, useMemo } from 'react';
import { useFrame, useLoader, ThreeEvent } from '@react-three/fiber';
import { TextureLoader } from 'three';
import { Text } from '@react-three/drei';
import { Book as BookType } from '../types';
import { useLibraryStore } from '../store/libraryStore';

interface BookProps {
  book: BookType;
  position: [number, number, number];
}

const Book: React.FC<BookProps> = ({ book, position }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const [isHovered, setIsHovered] = useState(false);
  
  const { setSelectedBook, setShowBookDetail, selectedBook } = useLibraryStore();

  // Load cover texture if available - with error handling
  let coverTexture;
  try {
    coverTexture = book.coverUrl ? useLoader(TextureLoader, book.coverUrl) : null;
  } catch (error) {
    console.warn('Failed to load book cover:', error);
    coverTexture = null;
  }

  // Create spine text texture
  const spineColor = useMemo(() => {
    // Generate color based on book tags or title
    const colors = ['#8B0000', '#006400', '#4B0082', '#8B4513', '#2F4F4F', '#800080'];
    const hash = book.title.split('').reduce((a, b) => {
      a = ((a << 5) - a) + b.charCodeAt(0);
      return a & a;
    }, 0);
    return colors[Math.abs(hash) % colors.length];
  }, [book.title]);

  // Animation
  useFrame((state) => {
    if (meshRef.current) {
      const time = state.clock.elapsedTime;
      
      if (isHovered) {
        meshRef.current.position.z = position[2] + 0.02;
        meshRef.current.scale.setScalar(1.02);
      } else if (selectedBook === book.id) {
        meshRef.current.position.z = position[2] + 0.05;
        meshRef.current.rotation.y = Math.sin(time * 2) * 0.02;
      } else {
        meshRef.current.position.z = position[2];
        meshRef.current.scale.setScalar(1);
        meshRef.current.rotation.y = 0;
      }
    }
  });

  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    setSelectedBook(book.id);
    setShowBookDetail(true);
  };

  const handlePointerEnter = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    setIsHovered(true);
    document.body.style.cursor = 'pointer';
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    document.body.style.cursor = 'auto';
  };

  return (
    <group position={position}>
      {/* Book mesh */}
      <mesh
        ref={meshRef}
        castShadow
        receiveShadow
        onClick={handleClick}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
      >
        <boxGeometry args={[
          book.dimensions?.width || 0.03, 
          book.dimensions?.height || 0.25, 
          book.dimensions?.depth || 0.18
        ]} />
        <meshPhysicalMaterial
          map={coverTexture || undefined}
          color={spineColor}
          roughness={0.3}
          metalness={0.1}
          clearcoat={0.8}
          clearcoatRoughness={0.2}
        />
      </mesh>

      {/* Spine text */}
      <Text
        position={[0, 0, (book.dimensions?.depth || 0.18) / 2 + 0.001]}
        rotation={[0, 0, Math.PI / 2]}
        fontSize={Math.min(0.02, (book.dimensions?.height || 0.25) / 15)}
        color="white"
        anchorX="center"
        anchorY="middle"
        maxWidth={(book.dimensions?.height || 0.25) - 0.02}
        textAlign="center"
      >
        {book.title || 'Untitled'}
      </Text>

      {/* Author text on spine */}
      <Text
        position={[0, -(book.dimensions?.height || 0.25) / 3, (book.dimensions?.depth || 0.18) / 2 + 0.001]}
        rotation={[0, 0, Math.PI / 2]}
        fontSize={Math.min(0.015, (book.dimensions?.height || 0.25) / 20)}
        color="rgba(255,255,255,0.8)"
        anchorX="center"
        anchorY="middle"
        maxWidth={(book.dimensions?.height || 0.25) / 2}
        textAlign="center"
      >
        {book.author || 'Unknown Author'}
      </Text>

      {/* Selection indicator */}
      {selectedBook === book.id && (
        <mesh position={[0, (book.dimensions?.height || 0.25) / 2 + 0.02, 0]}>
          <sphereGeometry args={[0.01, 8, 8]} />
          <meshBasicMaterial color="#4a9eff" />
        </mesh>
      )}
    </group>
  );
};

export default Book;