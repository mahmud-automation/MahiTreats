import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Float, ContactShadows, Environment } from "@react-three/drei";
import { useRef, Suspense } from "react";
import * as THREE from "three";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

function AbstractCake() {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = state.clock.elapsedTime * 0.2;
    }
  });

  return (
    <group ref={group} position={[0, -1, 0]}>
      {/* Base Tier */}
      <mesh position={[0, 0.5, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.5, 1.5, 1, 32]} />
        <meshStandardMaterial color="#fde7f3" roughness={0.4} metalness={0.1} />
      </mesh>
      
      {/* Top Tier */}
      <mesh position={[0, 1.3, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[1.1, 1.1, 0.8, 32]} />
        <meshStandardMaterial color="#fff7f5" roughness={0.3} metalness={0.1} />
      </mesh>

      {/* Decorative Spheres (Cherries/Frosting) */}
      {[...Array(8)].map((_, i) => {
        const angle = (i / 8) * Math.PI * 2;
        const radius = 1.3;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        return (
          <mesh key={i} position={[x, 1, z]} castShadow>
            <sphereGeometry args={[0.15, 16, 16]} />
            <meshStandardMaterial color="#f472b6" roughness={0.2} />
          </mesh>
        );
      })}
      
      {/* Top Cherry */}
      <mesh position={[0, 1.8, 0]} castShadow>
        <sphereGeometry args={[0.2, 32, 32]} />
        <meshPhysicalMaterial color="#f472b6" roughness={0.1} clearcoat={1} clearcoatRoughness={0.1} />
      </mesh>
    </group>
  );
}

function FloatingElements() {
  return (
    <>
      {[...Array(5)].map((_, i) => (
        <Float key={i} speed={2} rotationIntensity={2} floatIntensity={2} position={[(Math.random() - 0.5) * 8, Math.random() * 4, (Math.random() - 0.5) * 4]}>
          <mesh>
            <octahedronGeometry args={[0.2]} />
            <meshStandardMaterial color="#d4a373" roughness={0.2} metalness={0.8} />
          </mesh>
        </Float>
      ))}
    </>
  );
}

export function Hero() {
  return (
    <section className="relative w-full min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* 3D Canvas Background */}
      <div className="absolute inset-0 z-0 opacity-80 pointer-events-none md:pointer-events-auto">
        <Canvas shadows camera={{ position: [0, 2, 8], fov: 45 }}>
          <Suspense fallback={null}>
            <ambientLight intensity={0.5} />
            <directionalLight position={[5, 5, 5]} intensity={1} castShadow shadow-mapSize={[1024, 1024]} />
            <spotLight position={[-5, 5, 5]} intensity={0.5} angle={0.5} penumbra={1} />
            
            <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
              <AbstractCake />
            </Float>
            
            <FloatingElements />
            
            <ContactShadows position={[0, -1.5, 0]} opacity={0.4} scale={10} blur={2} far={4} />
            <Environment preset="city" />
            <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} maxPolarAngle={Math.PI / 2 + 0.1} minPolarAngle={Math.PI / 3} />
          </Suspense>
        </Canvas>
      </div>

      {/* Hero Content */}
      <div className="container mx-auto px-4 z-10 grid md:grid-cols-2 gap-8 items-center pointer-events-none">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-left pointer-events-auto"
        >
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="inline-block px-4 py-1.5 rounded-full bg-rose-50 border border-rose-100 text-primary text-sm font-medium mb-6 shadow-sm"
          >
            Mahi Treats এ স্বাগতম
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-bold font-serif text-foreground mb-6 leading-[1.1]">
            ভালোবাসা দিয়ে তৈরি <br/>
            <span className="text-primary italic">প্রতিটি কেক</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-lg leading-relaxed">
            কোনো কৃত্রিম রং ব্যবহার করা হয় না। ঘরোয়া যত্নে তৈরি প্রিমিয়াম কেক, যা আপনার বিশেষ দিনগুলোকে করবে আরও সুন্দর ও আনন্দময়।
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link to="/cakes" className="px-8 py-3.5 rounded-full bg-primary text-white font-medium hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:scale-95">
              কেক দেখুন
            </Link>
            <Link to="/contact" className="px-8 py-3.5 rounded-full bg-white text-foreground font-medium hover:bg-rose-50 transition-all shadow-sm border border-rose-100 hover:shadow-md active:scale-95">
              যোগাযোগ করুন
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
