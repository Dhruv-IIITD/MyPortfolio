import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';

function Globe() {
  const groupRef = useRef();
  const sphereRef = useRef();
  const glowRef = useRef();

  // Load Earth textures
  // Using high-quality public textures from three-globe examples
  const textureLoader = new THREE.TextureLoader();
  const earthTexture = useMemo(() => textureLoader.load('https://unpkg.com/three-globe/example/img/earth-night.jpg'), []);
  const bumpMap = useMemo(() => textureLoader.load('https://unpkg.com/three-globe/example/img/earth-topology.png'), []);

  // India is approx Lat 20.5, Lon 78.9
  // We rotate to bring this point to the front center
  const initialRotation = useMemo(() => [
    THREE.MathUtils.degToRad(20.5),      // Latitude adjustment
    THREE.MathUtils.degToRad(-78.9 - 90), // Longitude adjustment (depends on texture wrapping)
    0
  ], []);

  useFrame(({ clock, mouse }) => {
    if (groupRef.current) {
      // Rotate based on mouse position relative to initial orientation
      // We use lerp for smooth movement
      const targetRotationY = initialRotation[1] + mouse.x * 0.8;
      const targetRotationX = initialRotation[0] - mouse.y * 0.5;

      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        targetRotationY,
        0.05
      );
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        targetRotationX,
        0.05
      );
    }
    
    // Pulse glow
    if (glowRef.current) {
      glowRef.current.opacity = 0.15 + Math.sin(clock.getElapsedTime() * 2) * 0.05;
    }
  });

  return (
    <group ref={groupRef} rotation={initialRotation}>
      {/* Main Earth Sphere */}
      <mesh ref={sphereRef} castShadow receiveShadow>
        <sphereGeometry args={[1.5, 64, 64]} />
        <meshStandardMaterial
          map={earthTexture}
          bumpMap={bumpMap}
          bumpScale={0.05}
          emissive="#BDFF00"
          emissiveIntensity={0.6}
          emissiveMap={earthTexture} // Use night lights as emissive
          roughness={0.8}
          metalness={0.2}
        />
      </mesh>

      {/* Atmospheric Glow */}
      <mesh>
        <sphereGeometry args={[1.55, 64, 64]} />
        <meshBasicMaterial
          color="#BDFF00"
          transparent
          opacity={0.08}
          side={THREE.BackSide}
        />
      </mesh>

      {/* Outer Holographic Rings (kept from original for consistency) */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.1, 0.005, 16, 100]} />
        <meshBasicMaterial color="#BDFF00" transparent opacity={0.2} />
      </mesh>

      <mesh rotation={[Math.PI / 3, Math.PI / 4, 0]}>
        <torusGeometry args={[2.3, 0.003, 16, 100]} />
        <meshBasicMaterial color="#BDFF00" transparent opacity={0.1} />
      </mesh>

      {/* India HUD Callout */}
      <group position={[0, 0, 1.5]}>
        {/* Pulse Marker */}
        <mesh position={[0, 0, 0.02]}>
          <circleGeometry args={[0.04, 32]} />
          <meshBasicMaterial color="#BDFF00" />
        </mesh>
        <mesh ref={glowRef}>
          <circleGeometry args={[0.12, 32]} />
          <meshBasicMaterial color="#BDFF00" transparent opacity={0.4} />
        </mesh>
        
        {/* Targeting Ring */}
        <mesh>
          <ringGeometry args={[0.15, 0.16, 32]} />
          <meshBasicMaterial color="#BDFF00" transparent opacity={0.6} />
        </mesh>

        <Html distanceFactor={10} position={[0.2, 0.2, 0]}>
          <div className="flex flex-col items-start font-mono pointer-events-none select-none">
            <div className="flex items-center gap-2 px-2 py-1 bg-[#BDFF00] text-black text-[10px] font-bold skew-x-[-12deg]">
              <span className="skew-x-[12deg]">OPERATIONAL BASE</span>
            </div>
            <div className="mt-1 px-2 py-1 border border-[#BDFF00] bg-black/80 text-[#BDFF00] text-xs font-bold backdrop-blur-sm flex flex-col">
              <span className="tracking-widest">NEW DELHI, INDIA</span>
              <span className="text-[8px] opacity-60">COORD: 28.6139° N, 77.2090° E</span>
            </div>
            {/* HUD Line */}
            <div className="absolute top-0 left-0 w-8 h-[1px] bg-[#BDFF00] -translate-x-full translate-y-1 origin-right rotate-[-45deg]" />
          </div>
        </Html>
      </group>

      {/* Subtle Grid overlay */}
      <mesh>
        <sphereGeometry args={[1.52, 32, 32]} />
        <meshBasicMaterial
          color="#BDFF00"
          wireframe
          transparent
          opacity={0.03}
        />
      </mesh>
    </group>
  );
}

export default function NeuralCore3D() {
  return (
    <div style={{ width: '100%', height: '100%' }}>
      <Canvas
        camera={{ position: [0, 0, 6], fov: 50 }}
        dpr={[1, 2]}
        gl={{ alpha: true }}
        style={{ width: '100%', height: '100%', background: 'transparent' }}
      >
        <ambientLight intensity={1.5} />
        <pointLight position={[10, 10, 10]} intensity={2} />
        <Globe />
      </Canvas>
    </div>
  );
}