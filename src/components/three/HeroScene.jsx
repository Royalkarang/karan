import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { tokens } from '../../theme/theme';

/* ------------------------------------------------------------------ */
/* Particle field — a slow drifting cloud of code-dust                 */
/* ------------------------------------------------------------------ */
function Particles({ count = 1400 }) {
  const ref = useRef();
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const r = 7 + Math.random() * 9;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.6;
      arr[i * 3 + 2] = r * Math.cos(phi);
    }
    return arr;
  }, [count]);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.02;
    ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.05) * 0.05;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        color={tokens.cobalt}
        transparent
        opacity={0.55}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

/* ------------------------------------------------------------------ */
/* Ember core — distorted molten sphere, the signature object          */
/* ------------------------------------------------------------------ */
function EmberCore() {
  const mat = useRef();
  useFrame((state) => {
    if (mat.current) {
      mat.current.distort = 0.38 + Math.sin(state.clock.elapsedTime * 0.6) * 0.06;
    }
  });
  return (
    <Float speed={1.4} rotationIntensity={0.5} floatIntensity={1.2}>
      <mesh>
        <icosahedronGeometry args={[1.55, 48]} />
        <MeshDistortMaterial
          ref={mat}
          color={tokens.amber}
          emissive={new THREE.Color('#7A4A00')}
          emissiveIntensity={0.55}
          roughness={0.18}
          metalness={0.85}
          distort={0.4}
          speed={1.6}
        />
      </mesh>
    </Float>
  );
}

/* ------------------------------------------------------------------ */
/* Orbiting wireframe shell + ring                                     */
/* ------------------------------------------------------------------ */
function WireShell() {
  const shell = useRef();
  const ring = useRef();
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (shell.current) {
      shell.current.rotation.y = t * 0.18;
      shell.current.rotation.x = t * 0.07;
    }
    if (ring.current) {
      ring.current.rotation.z = t * 0.25;
    }
  });
  return (
    <group>
      <mesh ref={shell}>
        <icosahedronGeometry args={[2.5, 1]} />
        <meshBasicMaterial color={tokens.cobalt} wireframe transparent opacity={0.22} />
      </mesh>
      <mesh ref={ring} rotation={[Math.PI / 2.4, 0, 0]}>
        <torusGeometry args={[3.4, 0.012, 12, 120]} />
        <meshBasicMaterial color={tokens.amber} transparent opacity={0.45} />
      </mesh>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Mouse parallax rig                                                  */
/* ------------------------------------------------------------------ */
function Rig({ children }) {
  const group = useRef();
  useFrame((state) => {
    if (!group.current) return;
    const x = state.pointer.x * 0.35;
    const y = state.pointer.y * 0.25;
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, x, 0.05);
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -y, 0.05);
  });
  return <group ref={group}>{children}</group>;
}

/* ------------------------------------------------------------------ */
/* Scene root — rendered as the hero's right-hand visual               */
/* ------------------------------------------------------------------ */
export default function HeroScene() {
  return (
    <Canvas
      dpr={[1, 1.8]}
      camera={{ position: [0, 0, 7.5], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: 'transparent' }}
    >
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 6, 5]} intensity={1.4} color="#FFD9A0" />
      <pointLight position={[-5, -3, -4]} intensity={1.1} color={tokens.cobalt} />
      <Rig>
        <EmberCore />
        <WireShell />
        <Particles />
      </Rig>
    </Canvas>
  );
}
