import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Points, PointMaterial } from '@react-three/drei';
import { useRef, useMemo } from 'react';

// A simple spinning Gear shape
function Gear({ position, rotSpeed, color = "#d4af37", scale = 1 }) {
  const groupRef = useRef();
  
  useFrame((state, delta) => {
    groupRef.current.rotation.z += rotSpeed * delta;
  });

  return (
    <group ref={groupRef} position={position} scale={scale}>
      <mesh>
        <torusGeometry args={[1, 0.2, 16, 50]} />
        <meshStandardMaterial color={color} metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Teeth */}
      {[...Array(8)].map((_, i) => (
        <mesh key={i} rotation={[0, 0, (i * Math.PI) / 4]} position={[0, 0, 0]}>
          <boxGeometry args={[2.4, 0.3, 0.2]} />
          <meshStandardMaterial color={color} metalness={0.8} roughness={0.2} />
        </mesh>
      ))}
    </group>
  );
}

function Stars() {
  const ref = useRef();
  const [positions] = useMemo(() => {
    const positions = new Float32Array(500 * 3);
    for (let i = 0; i < 500; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 15;
        positions[i * 3 + 1] = (Math.random() - 0.5) * 15;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 15;
    }
    return [positions];
  }, []);

  useFrame((state, delta) => {
    ref.current.rotation.x -= delta / 20;
    ref.current.rotation.y -= delta / 30;
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
        <PointMaterial transparent color="#d4af37" size={0.05} sizeAttenuation={true} depthWrite={false} />
      </Points>
    </group>
  );
}

export default function Scene3D() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none opacity-40 mix-blend-lighten">
      <Canvas camera={{ position: [0, 0, 8], fov: 60 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={2} color="#f3e5ab" />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#1e3a5f" />
        
        <Stars />
        
        <Float speed={1.5} rotationIntensity={1} floatIntensity={2}>
          <Gear position={[-5, 3, -4]} rotSpeed={0.5} scale={1.2} />
          <Gear position={[5, -3, -2]} rotSpeed={-0.3} scale={1.5} />
          <Gear position={[-6, -4, -6]} rotSpeed={0.7} scale={0.8} />
          <Gear position={[4, 5, -5]} rotSpeed={-0.4} scale={0.9} />
        </Float>
      </Canvas>
    </div>
  );
}
