import React, { useRef, useState } from 'react';
import { useFrame, ThreeEvent } from '@react-three/fiber';
import { useSpring, animated } from '@react-spring/three';
import { Book as BookType } from '../types';
import { useLibraryStore } from '../store/libraryStore';
import * as THREE from 'three';

interface DraggableBookProps {
  book: BookType;
  position: [number, number, number];
  bookcase: any;
}

const DraggableBook: React.FC<DraggableBookProps> = ({ book, position }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const groupRef = useRef<THREE.Group>(null);
  const [isDragging] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  
  const { 
    selectedBook, 
    setSelectedBook, 
    setShowBookDetail
  } = useLibraryStore();

  // Spring animation for position and rotation
  const [springs] = useSpring(() => ({
    position: position,
    rotation: [0, 0, 0],
    scale: [1, 1, 1],
    config: { tension: 300, friction: 30 }
  }));

  // Drag functionality temporarily disabled for browser compatibility

  const handleClick = (event: ThreeEvent<MouseEvent>) => {
    if (!isDragging) {
      event.stopPropagation();
      setSelectedBook(book.id);
      setShowBookDetail(true);
    }
  };

  const handlePointerEnter = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    setIsHovered(true);
    document.body.style.cursor = 'grab';
  };

  const handlePointerLeave = () => {
    setIsHovered(false);
    document.body.style.cursor = 'auto';
  };

  useFrame(() => {
    if (meshRef.current && !isDragging) {
      // Subtle hover effect
      if (isHovered) {
        meshRef.current.position.z = position[2] + 0.02;
      } else if (selectedBook === book.id) {
        meshRef.current.position.z = position[2] + 0.05;
        meshRef.current.rotation.y = Math.sin(Date.now() * 0.002) * 0.02;
      } else {
        meshRef.current.position.z = position[2];
        meshRef.current.rotation.y = 0;
      }
    }
  });

  return (
    <animated.group 
      ref={groupRef}
      position={springs.position as any}
      rotation={springs.rotation as any}
      scale={springs.scale as any}
    >
      <mesh
        ref={meshRef}
        castShadow
        receiveShadow
        onClick={handleClick}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        userData={{ draggable: true, bookId: book.id }}
      >
        <meshPhysicalMaterial
          color={getBookColor(book)}
          roughness={0.3}
          metalness={0.1}
          clearcoat={0.8}
          clearcoatRoughness={0.2}
          transparent={isDragging}
          opacity={isDragging ? 0.8 : 1.0}
        />
      </mesh>

      {/* Selection indicator */}
      {selectedBook === book.id && (
        <mesh position={[0, book.dimensions.height / 2 + 0.02, 0]}>
          <sphereGeometry args={[0.01, 8, 8]} />
          <meshBasicMaterial color="#4a9eff" />
        </mesh>
      )}

      {/* Drag indicator */}
      {isDragging && (
        <mesh position={[0, book.dimensions.height / 2 + 0.05, 0]}>
          <ringGeometry args={[0.02, 0.03, 8]} />
          <meshBasicMaterial color="#4a9eff" transparent opacity={0.6} />
        </mesh>
      )}
    </animated.group>
  );
};

const getBookColor = (book: BookType): string => {
  // Generate color based on book tags or title
  const colors = ['#8B0000', '#006400', '#4B0082', '#8B4513', '#2F4F4F', '#800080'];
  const hash = book.title.split('').reduce((a, b) => {
    a = ((a << 5) - a) + b.charCodeAt(0);
    return a & a;
  }, 0);
  return colors[Math.abs(hash) % colors.length];
};

export default DraggableBook;