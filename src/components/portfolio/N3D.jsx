// import { useRef, useMemo } from 'react';
// import { Canvas, useFrame } from '@react-three/fiber';
// import * as THREE from 'three';

// function NeuralSphere() {
//   const groupRef = useRef();

//   const { pointsGeo, linesGeo } = useMemo(() => {
//     const count = 200;
//     const radius = 2.2;
//     const pts = [];

//     for (let i = 0; i < count; i++) {
//       const phi = Math.acos(-1 + (2 * i) / count);
//       const theta = Math.sqrt(count * Math.PI) * phi;
//       pts.push(
//         new THREE.Vector3(
//           radius * Math.cos(theta) * Math.sin(phi),
//           radius * Math.sin(theta) * Math.sin(phi),
//           radius * Math.cos(phi)
//         )
//       );
//     }

//     // Points geometry
//     const pGeo = new THREE.BufferGeometry().setFromPoints(pts);

//     // Line connections
//     const linePts = [];
//     const threshold = 1.2;
//     for (let i = 0; i < pts.length; i++) {
//       for (let j = i + 1; j < pts.length; j++) {
//         if (pts[i].distanceTo(pts[j]) < threshold) {
//           linePts.push(pts[i].clone(), pts[j].clone());
//         }
//       }
//     }
//     const lGeo = new THREE.BufferGeometry().setFromPoints(linePts);

//     return { pointsGeo: pGeo, linesGeo: lGeo };
//   }, []);

//   useFrame(({ clock, mouse }) => {
//     if (groupRef.current) {
//       groupRef.current.rotation.y = clock.getElapsedTime() * 0.12 + mouse.x * 0.3;
//       groupRef.current.rotation.x = Math.sin(clock.getElapsedTime() * 0.08) * 0.2 + mouse.y * 0.2;
//     }
//   });

//   if (!pointsGeo || !linesGeo) return null;

//   return (
//     <group ref={groupRef}>
//       <lineSegments geometry={linesGeo}>
//         <lineBasicMaterial color="#BDFF00" transparent opacity={0.12} />
//       </lineSegments>

//       <points geometry={pointsGeo}>
//         <pointsMaterial color="#BDFF00" size={0.04} transparent opacity={0.8} sizeAttenuation />
//       </points>

//       <mesh>
//         <sphereGeometry args={[1.8, 32, 32]} />
//         <meshBasicMaterial color="#BDFF00" transparent opacity={0.02} wireframe />
//       </mesh>

//       <mesh rotation={[Math.PI / 2, 0, 0]}>
//         <torusGeometry args={[2.8, 0.005, 16, 100]} />
//         <meshBasicMaterial color="#BDFF00" transparent opacity={0.2} />
//       </mesh>

//       <mesh rotation={[Math.PI / 3, Math.PI / 4, 0]}>
//         <torusGeometry args={[3.0, 0.003, 16, 100]} />
//         <meshBasicMaterial color="#BDFF00" transparent opacity={0.1} />
//       </mesh>
//     </group>
//   );
// }

// export default function NeuralCore3D() {
//   return (
//     <div style={{ width: '100%', height: '100%' }}>
//       <Canvas
//         camera={{ position: [0, 0, 6], fov: 50 }}
//         dpr={[1, 2]}
//         gl={{ alpha: true }}
//         style={{ width: '100%', height: '100%', background: 'transparent' }}
//       >
//         <ambientLight intensity={0.3} />
//         <NeuralSphere />
//       </Canvas>
//     </div>
//   );
// }