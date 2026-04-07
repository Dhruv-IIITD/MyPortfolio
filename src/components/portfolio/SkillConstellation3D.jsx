import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const skillData = [
  { x: -3, y: 1.5, z: 0 },
  { x: -2, y: -1, z: 0.5 },
  { x: -1, y: 2, z: -0.5 },
  { x: 0, y: -2, z: 0.3 },
  { x: -3.5, y: -0.5, z: -0.3 },
  { x: -2.5, y: 0.5, z: 0.8 },
  { x: 1.5, y: 1, z: 0.2 },
  { x: 2.5, y: 2, z: -0.4 },
  { x: 2, y: -0.5, z: 0.6 },
  { x: 1, y: -1.5, z: -0.2 },
  { x: 2, y: -2, z: 0.1 },
  { x: 3, y: -1, z: 0.4 },
  { x: 3.5, y: 0.5, z: -0.3 },
  { x: 3, y: 1.5, z: 0.5 },
  { x: -1, y: -0.5, z: -0.8 },
  { x: 0.5, y: 0, z: 0.7 },
  { x: -0.5, y: 1.5, z: -0.6 },
  { x: 1.5, y: -0.5, z: -0.5 },
];

const connections = [
  [0, 2], [2, 3], [1, 14], [2, 6], [3, 6], [3, 7],
  [6, 7], [6, 8], [9, 10], [10, 11], [9, 12], [12, 13],
  [15, 9], [16, 15], [17, 12], [14, 1], [5, 0],
];

function Constellation() {
  const groupRef = useRef();

  const { pointsGeo, linesGeo } = useMemo(() => {
    const pts = skillData.map((s) => new THREE.Vector3(s.x, s.y, s.z));
    const pGeo = new THREE.BufferGeometry().setFromPoints(pts);

    const linePts = [];
    connections.forEach(([a, b]) => {
      linePts.push(pts[a].clone(), pts[b].clone());
    });
    const lGeo = new THREE.BufferGeometry().setFromPoints(linePts);

    return { pointsGeo: pGeo, linesGeo: lGeo };
  }, []);

  useFrame(({ clock }) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(clock.getElapsedTime() * 0.1) * 0.3;
      groupRef.current.rotation.x = Math.cos(clock.getElapsedTime() * 0.08) * 0.08;
    }
  });

  if (!pointsGeo || !linesGeo) return null;

  return (
    <group ref={groupRef}>
      <lineSegments geometry={linesGeo}>
        <lineBasicMaterial color="#BDFF00" transparent opacity={0.12} />
      </lineSegments>

      <points geometry={pointsGeo}>
        <pointsMaterial color="#BDFF00" size={0.1} transparent opacity={0.9} sizeAttenuation />
      </points>
    </group>
  );
}

export default function SkillConstellation3D() {
  return (
    <div style={{ width: '100%', height: '100%' }}>
    <Canvas
      camera={{ position: [0, 0, 8], fov: 45 }}
      dpr={[1, 2]}
      gl={{ alpha: true }}
      style={{ width: '100%', height: '100%', background: 'transparent' }}
    >
      <ambientLight intensity={0.2} />
      <Constellation />
    </Canvas>
    </div>
  );
}