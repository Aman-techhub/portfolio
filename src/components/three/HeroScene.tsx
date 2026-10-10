"use client";
import { useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Points, PointMaterial, Float, MeshDistortMaterial, Sphere, Torus, Icosahedron } from "@react-three/drei";
import * as THREE from "three";
import { useReducedMotion } from "@/hooks/useReducedMotion";

// ─── Particle Field ───────────────────────────────────────────────────────
function ParticleField({ count = 2500 }: { count?: number }) {
  const mesh = useRef<THREE.Points>(null!);
  const { mouse } = useThree();

  const { positions, colors } = useMemo(() => {
    const nextPositions = new Float32Array(count * 3);
    const nextColors = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const seed = (i * 9301 + 49297) % 233280 / 233280;
      const secondarySeed = (i * 49297 + 9301) % 233280 / 233280;
      const colorSeed = (i * 23399 + 17) % 233280 / 233280;
      const r = 12 + seed * 8;
      const theta = secondarySeed * Math.PI * 2;
      const phi = Math.acos(2 * colorSeed - 1);
      nextPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      nextPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      nextPositions[i * 3 + 2] = r * Math.cos(phi);

      const t = seed;
      nextColors[i * 3] = 0.48 + t * 0.24;
      nextColors[i * 3 + 1] = 0.36 + t * 0.25;
      nextColors[i * 3 + 2] = 0.98;
    }

    return { positions: nextPositions, colors: nextColors };
  }, [count]);

  useFrame((state) => {
    if (!mesh.current) return;
    mesh.current.rotation.x = state.clock.elapsedTime * 0.04;
    mesh.current.rotation.y = state.clock.elapsedTime * 0.06;
    // Subtle mouse parallax
    mesh.current.rotation.x += (mouse.y * 0.05 - mesh.current.rotation.x) * 0.02;
    mesh.current.rotation.y += (mouse.x * 0.05 - mesh.current.rotation.y) * 0.02;
  });

  return (
    <Points ref={mesh} limit={count}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <PointMaterial
        size={0.04}
        vertexColors
        transparent
        opacity={0.7}
        sizeAttenuation
        depthWrite={false}
      />
    </Points>
  );
}

// ─── Floating Geometry ────────────────────────────────────────────────────
function FloatingGeometry() {
  const meshRef = useRef<THREE.Mesh>(null!);
  const torusRef = useRef<THREE.Mesh>(null!);
  const icoRef = useRef<THREE.Mesh>(null!);
  const { mouse } = useThree();

  useFrame((state) => {
    const t = state.clock.elapsedTime;

    if (meshRef.current) {
      meshRef.current.rotation.x = t * 0.2;
      meshRef.current.rotation.y = t * 0.3;
      meshRef.current.position.y = Math.sin(t * 0.8) * 0.3;
      meshRef.current.position.x = Math.cos(t * 0.5) * 0.2;
      // Mouse influence
      meshRef.current.rotation.x += (mouse.y * 0.5 - meshRef.current.rotation.x) * 0.05;
    }
    if (torusRef.current) {
      torusRef.current.rotation.x = t * 0.15;
      torusRef.current.rotation.y = t * 0.25;
      torusRef.current.position.y = Math.sin(t * 0.6 + 1) * 0.4;
      torusRef.current.position.x = Math.sin(t * 0.4) * 0.3 + 2.5;
    }
    if (icoRef.current) {
      icoRef.current.rotation.x = t * 0.1;
      icoRef.current.rotation.y = t * 0.2;
      icoRef.current.position.y = Math.cos(t * 0.7) * 0.35;
      icoRef.current.position.x = Math.sin(t * 0.3) * 0.2 - 2.5;
    }
  });

  const matProps = {
    distort: 0.35,
    speed: 2,
    roughness: 0,
    metalness: 0.9,
    transparent: true,
    opacity: 0.85,
  };

  return (
    <>
      {/* Central sphere */}
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <Sphere ref={meshRef} args={[1.1, 64, 64]} position={[0, 0, -2]}>
          <MeshDistortMaterial
            color="#7B5CFA"
            {...matProps}
            distort={0.45}
          />
        </Sphere>
      </Float>

      {/* Left torus */}
      <Float speed={1.5} rotationIntensity={0.8} floatIntensity={0.6}>
        <Torus ref={torusRef} args={[0.7, 0.25, 32, 64]} position={[3, -0.5, -4]}>
          <MeshDistortMaterial color="#3B82F6" {...matProps} distort={0.2} />
        </Torus>
      </Float>

      {/* Right icosahedron */}
      <Float speed={1.8} rotationIntensity={1.2} floatIntensity={0.4}>
        <Icosahedron ref={icoRef} args={[0.75, 1]} position={[-3, 0.5, -3]}>
          <MeshDistortMaterial color="#818CF8" {...matProps} distort={0.3} />
        </Icosahedron>
      </Float>

      {/* Small accent spheres */}
      {[
        { pos: [2, 2, -5], color: "#9472FF", size: 0.3 },
        { pos: [-2, -2, -4], color: "#60A5FA", size: 0.25 },
        { pos: [3.5, 1, -6], color: "#7B5CFA", size: 0.2 },
        { pos: [-3, 1.5, -5], color: "#4F46E5", size: 0.22 },
      ].map(({ pos, color, size }, i) => (
        <Float key={i} speed={1 + i * 0.3} floatIntensity={0.8}>
          <Sphere
            args={[size, 16, 16]}
            position={pos as [number, number, number]}
          >
            <meshStandardMaterial
              color={color}
              roughness={0}
              metalness={1}
              emissive={color}
              emissiveIntensity={0.4}
            />
          </Sphere>
        </Float>
      ))}
    </>
  );
}

// ─── Scene Camera ─────────────────────────────────────────────────────────
function SceneCamera({ scrollY }: { scrollY: number }) {
  const { camera } = useThree();

  useFrame(() => {
    // Three.js camera state is intentionally mutated on each animation frame.
    // eslint-disable-next-line react-hooks/immutability
    camera.position.y += (-scrollY * 0.003 - camera.position.y) * 0.05;
  });

  return null;
}

// ─── Lights ───────────────────────────────────────────────────────────────
function Lights() {
  const pointRef = useRef<THREE.PointLight>(null!);

  useFrame((state) => {
    if (!pointRef.current) return;
    pointRef.current.position.x = Math.sin(state.clock.elapsedTime * 0.5) * 4;
    pointRef.current.position.y = Math.cos(state.clock.elapsedTime * 0.3) * 3;
  });

  return (
    <>
      <ambientLight intensity={0.2} color="#0A091A" />
      <directionalLight position={[5, 5, 5]} intensity={0.8} color="#7B5CFA" />
      <pointLight ref={pointRef} intensity={3} color="#7B5CFA" distance={12} />
      <pointLight position={[-4, -2, 2]} intensity={2} color="#3B82F6" distance={10} />
      <pointLight position={[0, 4, -3]} intensity={1.5} color="#818CF8" distance={8} />
    </>
  );
}

// ─── Main Export ──────────────────────────────────────────────────────────
export default function HeroScene({ scrollY = 0 }: { scrollY?: number }) {
  const reducedMotion = useReducedMotion();

  if (reducedMotion) {
    return (
      <div className="absolute inset-0"
        style={{ background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(123,92,250,0.15) 0%, transparent 70%)" }}
      />
    );
  }

  const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 60 }}
      dpr={Math.min(typeof window !== "undefined" ? window.devicePixelRatio : 1, 2)}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      }}
      style={{ position: "absolute", inset: 0 }}
    >
      <Lights />
      <ParticleField count={isMobile ? 800 : 2500} />
      <FloatingGeometry />
      <SceneCamera scrollY={scrollY} />
    </Canvas>
  );
}
