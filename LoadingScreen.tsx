import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LoadingScreen: React.FC = () => {
  const [stage, setStage] = useState(0);
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; delay: number }>>([]);

  useEffect(() => {
    // Generate particles
    const newParticles = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      delay: Math.random() * 2
    }));
    setParticles(newParticles);

    // Stage progression
    const timers = [
      setTimeout(() => setStage(1), 500),
      setTimeout(() => setStage(2), 1500),
      setTimeout(() => setStage(3), 2500),
    ];

    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 1, ease: "easeInOut" }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 overflow-hidden"
    >
      {/* 3D Particle Field */}
      <div className="absolute inset-0">
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            initial={{ opacity: 0, scale: 0, z: -100 }}
            animate={{ 
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
              x: [particle.x, particle.x + Math.sin(particle.id) * 50, particle.x],
              y: [particle.y, particle.y + Math.cos(particle.id) * 50, particle.y],
              z: [-100, 0, 100]
            }}
            transition={{
              duration: 4,
              delay: particle.delay,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute w-1 h-1 bg-cyan-400 rounded-full shadow-lg"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              boxShadow: '0 0 10px rgba(6, 182, 212, 0.8)'
            }}
          />
        ))}
      </div>

      {/* Dynamic Light Streaks */}
      <div className="absolute inset-0">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scaleX: 0 }}
            animate={{ 
              opacity: [0, 0.6, 0],
              scaleX: [0, 1, 0],
              rotate: [0, 360]
            }}
            transition={{
              duration: 3,
              delay: i * 0.2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="absolute w-full h-0.5 bg-gradient-to-r from-transparent via-purple-400 to-transparent"
            style={{
              top: `${20 + i * 10}%`,
              transformOrigin: 'center',
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="text-center relative z-10">
        {/* Rotating Geometric Loader */}
        <motion.div
          animate={{
            rotate: 360,
            scale: stage >= 1 ? [1, 1.3, 1] : 1,
          }}
          transition={{
            rotate: { duration: 3, repeat: Infinity, ease: "linear" },
            scale: { duration: 2, repeat: Infinity, ease: "easeInOut" },
          }}
          className="relative w-32 h-32 mx-auto mb-12"
        >
          {/* Outer Ring */}
          <div className="absolute inset-0 border-4 border-transparent border-t-cyan-400 border-r-purple-400 rounded-full" />
          
          {/* Inner Ring */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="absolute inset-4 border-2 border-transparent border-b-pink-400 border-l-cyan-400 rounded-full"
          />
          
          {/* Core */}
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.5, 1, 0.5]
            }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-8 bg-gradient-to-br from-cyan-400 to-purple-400 rounded-full shadow-lg"
            style={{ boxShadow: '0 0 30px rgba(6, 182, 212, 0.6)' }}
          />
        </motion.div>
        
        {/* Glitch Text Animation */}
        <AnimatePresence mode="wait">
          {stage >= 1 && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative"
            >
              {/* Main Text with Morphing Effect */}
              <motion.h1
                animate={{
                  textShadow: [
                    '0 0 20px rgba(6, 182, 212, 0.5)',
                    '0 0 40px rgba(139, 92, 246, 0.8)',
                    '0 0 20px rgba(6, 182, 212, 0.5)'
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-6xl md:text-8xl font-bold mb-6 relative"
                style={{ fontFamily: 'Orbitron, monospace' }}
              >
                {/* Glitch Layers */}
                <span className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent animate-pulse">
                  ROOPA
                </span>
                <motion.span
                  animate={{
                    x: [0, -2, 2, 0],
                    opacity: [1, 0.8, 1]
                  }}
                  transition={{ duration: 0.2, repeat: Infinity, repeatDelay: 2 }}
                  className="relative bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent"
                >
                  ROOPA
                </motion.span>
              </motion.h1>
              
              {/* Subtitle with Typewriter Effect */}
              {stage >= 2 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="relative"
                >
                  <motion.p
                    initial={{ width: 0 }}
                    animate={{ width: "auto" }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="text-2xl md:text-3xl text-gray-300 mb-8 overflow-hidden whitespace-nowrap mx-auto inline-block"
                  >
                    ✦ Building Tomorrow
                  </motion.p>
                  
                  {/* Cursor */}
                  <motion.span
                    animate={{ opacity: [1, 0] }}
                    transition={{ duration: 0.8, repeat: Infinity }}
                    className="text-cyan-400 text-3xl ml-1"
                  >
                    |
                  </motion.span>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Liquid Morph Progress Bar */}
        {stage >= 3 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative mt-12"
          >
            <div className="w-80 h-2 bg-slate-800 rounded-full mx-auto overflow-hidden">
              <motion.div
                initial={{ width: 0, x: -100 }}
                animate={{ 
                  width: "100%", 
                  x: 0,
                  background: [
                    'linear-gradient(90deg, #06b6d4, #8b5cf6)',
                    'linear-gradient(90deg, #8b5cf6, #ec4899)',
                    'linear-gradient(90deg, #ec4899, #06b6d4)'
                  ]
                }}
                transition={{ 
                  width: { duration: 1.5, ease: "easeInOut" },
                  background: { duration: 2, repeat: Infinity }
                }}
                className="h-full rounded-full relative"
              >
                {/* Liquid Effect */}
                <motion.div
                  animate={{
                    x: [0, 20, 0],
                    scaleY: [1, 1.2, 1]
                  }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="absolute right-0 top-0 w-8 h-full bg-white/20 rounded-full blur-sm"
                />
              </motion.div>
            </div>
            
            <motion.p
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="text-gray-400 text-sm mt-4"
            >
              Initializing Experience...
            </motion.p>
          </motion.div>
        )}
      </div>

      {/* Depth Blur Overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: stage >= 3 ? 0.3 : 0 }}
        className="absolute inset-0 bg-gradient-radial from-transparent via-purple-900/20 to-slate-900/40 backdrop-blur-sm"
      />
    </motion.div>
  );
};

export default LoadingScreen;
