import React from 'react';

const Room: React.FC = () => {
  return (
    <group>
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.001, 0]} receiveShadow>
        <planeGeometry args={[12, 12]} />
        <meshStandardMaterial 
          color="#8D6E63"
          roughness={0.8}
          metalness={0.1}
          depthWrite={true}
        />
      </mesh>

      {/* Back Wall */}
      <mesh position={[0, 2, -3]} receiveShadow>
        <planeGeometry args={[12, 4]} />
        <meshStandardMaterial 
          color="#F5F5DC" 
          roughness={0.9}
          metalness={0.0}
        />
      </mesh>

      {/* Left Wall */}
      <mesh position={[-6, 2, 3]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[12, 4]} />
        <meshStandardMaterial 
          color="#F5F5DC" 
          roughness={0.9}
          metalness={0.0}
        />
      </mesh>

      {/* Right Wall */}
      <mesh position={[6, 2, 3]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[12, 4]} />
        <meshStandardMaterial 
          color="#F5F5DC" 
          roughness={0.9}
          metalness={0.0}
        />
      </mesh>

      {/* Rug */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.002, 1]} receiveShadow>
        <planeGeometry args={[4, 3]} />
        <meshStandardMaterial 
          color="#A0522D"
          roughness={0.9}
          metalness={0.0}
          depthWrite={true}
        />
      </mesh>

      {/* Sofa */}
      <group position={[2.5, 0, 2]}>
        {/* Sofa base */}
        <mesh position={[0, 0.3, 0]} castShadow>
          <boxGeometry args={[1.8, 0.6, 0.8]} />
          <meshStandardMaterial 
            color="#8B4513"
            roughness={0.7}
            metalness={0.1}
          />
        </mesh>
        
        {/* Sofa back */}
        <mesh position={[0, 0.8, -0.3]} castShadow>
          <boxGeometry args={[1.8, 0.8, 0.2]} />
          <meshStandardMaterial 
            color="#8B4513"
            roughness={0.7}
            metalness={0.1}
          />
        </mesh>
        
        {/* Sofa arms */}
        <mesh position={[-0.8, 0.6, 0]} castShadow>
          <boxGeometry args={[0.2, 0.6, 0.8]} />
          <meshStandardMaterial 
            color="#8B4513"
            roughness={0.7}
            metalness={0.1}
          />
        </mesh>
        
        <mesh position={[0.8, 0.6, 0]} castShadow>
          <boxGeometry args={[0.2, 0.6, 0.8]} />
          <meshStandardMaterial 
            color="#8B4513"
            roughness={0.7}
            metalness={0.1}
          />
        </mesh>
      </group>

      {/* Floor Lamp */}
      <group position={[-2, 0, 1.5]}>
        {/* Lamp base */}
        <mesh position={[0, 0.1, 0]} castShadow>
          <cylinderGeometry args={[0.15, 0.2, 0.2]} />
          <meshStandardMaterial 
            color="#2C1810"
            roughness={0.3}
            metalness={0.8}
          />
        </mesh>
        
        {/* Lamp pole */}
        <mesh position={[0, 0.8, 0]} castShadow>
          <cylinderGeometry args={[0.02, 0.02, 1.4]} />
          <meshStandardMaterial 
            color="#2C1810"
            roughness={0.3}
            metalness={0.8}
          />
        </mesh>
        
        {/* Lamp shade */}
        <mesh position={[0, 1.4, 0]} castShadow>
          <cylinderGeometry args={[0.3, 0.4, 0.4]} />
          <meshStandardMaterial 
            color="#F5E6D3"
            roughness={0.8}
            metalness={0.0}
            transparent
            opacity={0.9}
          />
        </mesh>
      </group>

      {/* Side Table */}
      <group position={[-2.5, 0, 2]}>
        {/* Table top */}
        <mesh position={[0, 0.5, 0]} castShadow>
          <cylinderGeometry args={[0.4, 0.4, 0.05]} />
          <meshStandardMaterial 
            color="#8B4513"
            roughness={0.4}
            metalness={0.2}
          />
        </mesh>
        
        {/* Table legs */}
        {[
          [0.25, 0, 0.25],
          [-0.25, 0, 0.25],
          [0.25, 0, -0.25],
          [-0.25, 0, -0.25]
        ].map((pos, index) => (
          <mesh key={index} position={[pos[0], 0.25, pos[2]]} castShadow>
            <cylinderGeometry args={[0.03, 0.03, 0.5]} />
            <meshStandardMaterial 
              color="#654321"
              roughness={0.6}
              metalness={0.1}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
};

export default Room;