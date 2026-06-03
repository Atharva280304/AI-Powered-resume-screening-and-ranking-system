'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cars, type Car } from '@/data/cars';
import { Canvas } from '@react-three/fiber';
import { Environment, Float } from '@react-three/drei';

function MiniCarPreview({ colorHex }: { colorHex: string }) {
  return (
    <group scale={0.5}>
      <mesh position={[0, 0.4, 0]}>
        <boxGeometry args={[1.8, 0.4, 4]} />
        <meshStandardMaterial color={colorHex} metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[0, 0.75, -0.3]}>
        <boxGeometry args={[1.4, 0.35, 1.8]} />
        <meshStandardMaterial color="#111111" metalness={0.9} roughness={0.1} />
      </mesh>
    </group>
  );
}

function CarCard({ car }: { car: Car }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -5 }}
      className="group relative bg-[#111111] border border-white/10 rounded-2xl overflow-hidden hover:border-white/30 transition-colors"
    >
      <div className="h-48 w-full bg-[#0a0a0a] relative">
        <Canvas camera={{ position: [4, 2, 4], fov: 40 }}>
          <Environment preset="city" />
          <ambientLight intensity={0.5} />
          <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
            <MiniCarPreview colorHex={car.colorHex} />
          </Float>
        </Canvas>
      </div>

      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <p className="text-sm text-white/50 uppercase tracking-wider">{car.make}</p>
            <h3 className="text-xl font-bold text-white mt-1">{car.model}</h3>
          </div>
          <span className="text-sm font-medium px-3 py-1 bg-white/10 rounded-full text-white/80">
            {car.year}
          </span>
        </div>

        <p className="text-white/60 text-sm line-clamp-2 mb-6">
          {car.description}
        </p>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-black/50 p-3 rounded-lg">
            <p className="text-xs text-white/40 uppercase">Horsepower</p>
            <p className="text-lg font-semibold text-white">{car.specs.horsepower} hp</p>
          </div>
          <div className="bg-black/50 p-3 rounded-lg">
            <p className="text-xs text-white/40 uppercase">0-60 mph</p>
            <p className="text-lg font-semibold text-white">{car.specs.zeroToSixty}s</p>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t border-white/10">
          <p className="text-xl font-light text-white">
            ${car.price.toLocaleString()}
          </p>
          <button
            aria-label={`View details for ${car.make} ${car.model}`}
            className="text-sm font-medium text-white hover:text-white/80 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            View Details
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export function Catalogue() {
  const [filter, setFilter] = useState<string>('All');

  const bodyStyles = ['All', ...Array.from(new Set(cars.map(c => c.bodyStyle)))];

  const filteredCars = filter === 'All'
    ? cars
    : cars.filter(c => c.bodyStyle === filter);

  return (
    <section id="catalogue" className="min-h-screen py-24 px-6 md:px-12 bg-[#050505]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-white uppercase tracking-tighter">
              The Collection
            </h2>
            <p className="text-white/50 mt-2 text-lg">
              Precision engineering meets automotive art.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {bodyStyles.map(style => (
              <button
                key={style}
                onClick={() => setFilter(style)}
                aria-pressed={filter === style}
                className={`px-4 py-2 rounded-full text-sm transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505] ${
                  filter === style
                    ? 'bg-white text-black font-semibold'
                    : 'bg-white/5 text-white/70 hover:bg-white/10'
                }`}
              >
                {style}
              </button>
            ))}
          </div>
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredCars.map(car => (
              <CarCard key={car.id} car={car} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
