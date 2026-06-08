import { Canvas } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, Icosahedron, Torus } from '@react-three/drei';

function AnimatedShapes() {
  return (
    <>
      <ambientLight intensity={1} />
      <directionalLight position={[10, 10, 5]} intensity={2} />
      <pointLight position={[-10, -10, -5]} color="#00f0ff" intensity={5} />
      <pointLight position={[10, -10, -5]} color="#bf38ff" intensity={5} />
      
      <Float speed={2} rotationIntensity={1.5} floatIntensity={2}>
        <Icosahedron args={[1.2, 0]} position={[4, 1, -2]}>
          <meshStandardMaterial color="#bf38ff" wireframe />
        </Icosahedron>
      </Float>

      <Float speed={3} rotationIntensity={2} floatIntensity={1.5}>
        <Torus args={[0.9, 0.2, 16, 100]} position={[-4, 2, -3]}>
          <meshStandardMaterial color="#00f0ff" wireframe />
        </Torus>
      </Float>

      <Float speed={1.5} rotationIntensity={1} floatIntensity={2}>
        <Sphere args={[1.8, 64, 64]} position={[0, -2, -5]}>
          <MeshDistortMaterial color="#1a1a25" envMapIntensity={1} clearcoat={1} clearcoatRoughness={0} metalness={0.8} roughness={0.1} distort={0.5} speed={2} />
        </Sphere>
      </Float>
    </>
  );
}

export default function Hero3D() {
  return (
    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0, pointerEvents: 'none', opacity: 0.8 }}>
      <Canvas camera={{ position: [0, 0, 7], fov: 45 }}>
        <AnimatedShapes />
      </Canvas>
    </div>
  );
}
