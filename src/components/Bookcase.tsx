import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Bookcase as BookcaseType } from '../types';
import { useBooksByBookcase } from '../store/libraryStore';
import Book from './Book';

interface BookcaseProps {
  bookcase: BookcaseType;
}

const Bookcase: React.FC<BookcaseProps> = ({ bookcase }) => {
  const groupRef = useRef<THREE.Group>(null);
  const books = useBooksByBookcase(bookcase.id);

  console.log('Bookcase render - ID:', bookcase.id, 'position:', bookcase.position);
  console.log('Books in bookcase:', books);

  useFrame(() => {
    if (groupRef.current) {
      // Subtle breathing animation
      groupRef.current.scale.setScalar(1 + Math.sin(Date.now() * 0.001) * 0.002);
    }
  });

  // Add safety checks for undefined properties
  const position = bookcase.position || { x: 0, y: 0, z: -2.5 };
  const rotation = bookcase.rotation || { x: 0, y: 0, z: 0 };
  const dimensions = bookcase.dimensions || {
    width: 3.0,
    height: 2.0,
    depth: 0.3,
    shelfHeight: 0.35,
    shelfDepth: 0.25
  };
  const shelves = bookcase.shelves || 5;

  return (
    <group 
      ref={groupRef}
      position={[position.x, position.y, position.z]}
      rotation={[rotation.x, rotation.y, rotation.z]}
    >
      {/* Bookcase structure */}
      
      {/* Back panel */}
      <mesh position={[0, 0, -dimensions.depth / 2]} receiveShadow>
        <boxGeometry args={[dimensions.width, dimensions.height, 0.02]} />
        <meshStandardMaterial 
          color="#4A4A4A" 
          roughness={0.7}
          metalness={0.1}
        />
      </mesh>

      {/* Left side */}
      <mesh position={[-dimensions.width / 2, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.05, dimensions.height, dimensions.depth]} />
        <meshStandardMaterial 
          color="#654321" 
          roughness={0.6}
          metalness={0.2}
        />
      </mesh>

      {/* Right side */}
      <mesh position={[dimensions.width / 2, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.05, dimensions.height, dimensions.depth]} />
        <meshStandardMaterial 
          color="#654321" 
          roughness={0.6}
          metalness={0.2}
        />
      </mesh>

      {/* Top */}
      <mesh position={[0, dimensions.height / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[dimensions.width, 0.05, dimensions.depth]} />
        <meshStandardMaterial 
          color="#654321" 
          roughness={0.6}
          metalness={0.2}
        />
      </mesh>

      {/* Bottom */}
      <mesh position={[0, -dimensions.height / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[dimensions.width, 0.05, dimensions.depth]} />
        <meshStandardMaterial 
          color="#654321" 
          roughness={0.6}
          metalness={0.2}
        />
      </mesh>

      {/* Shelves */}
      {Array.from({ length: shelves - 1 }, (_, index) => {
        const shelfY = (index + 1) * (dimensions.height / shelves) - dimensions.height / 2;
        return (
          <mesh 
            key={index}
            position={[0, shelfY, 0]} 
            castShadow 
            receiveShadow
          >
            <boxGeometry args={[dimensions.width - 0.1, 0.03, dimensions.shelfDepth]} />
            <meshStandardMaterial 
              color="#8B4513" 
              roughness={0.5}
              metalness={0.1}
            />
          </mesh>
        );
      })}

      {/* Books */}
      {books.map((book) => {
        const shelfY = (book.position.shelfIndex + 0.5) * (dimensions.height / shelves) - dimensions.height / 2;
        const slotWidth = (dimensions.width - 0.2) / bookcase.slotsPerShelf;
        const bookX = -dimensions.width / 2 + 0.1 + (book.position.slotIndex + 0.5) * slotWidth;
        
        return (
          <Book
            key={book.id}
            book={book}
            position={[
              bookX,
              shelfY + 0.05,
              -dimensions.depth / 2 + book.dimensions.depth / 2 + 0.05
            ]}
          />
        );
      })}
    </group>
  );
};

export default Bookcase;