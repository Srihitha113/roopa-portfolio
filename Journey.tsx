import React from 'react';
import { motion } from 'framer-motion';

const Journey: React.FC = () => {
  const journeyStages = [
    {
      title: 'Ideation',
      description: 'Conceptualizing AI-driven solutions',
      icon: '💡',
      gradient: 'from-cyan-400 to-blue-500'
    },
    {
      title: 'Challenges',
      description: 'Overcoming technical complexities',
      icon: '⚡',
      gradient: 'from-purple-400 to-pink-500'
    },
    {
      title: 'Breakthroughs',
      description: 'Achieving innovative milestones',
      icon: '🚀',
      gradient: 'from-green-400 to-cyan-500'
    },
    {
      title: 'Current Milestone',
      description: 'Building tomorrow\'s technology',
      icon: '✨',
      gradient: 'from-orange-400 to-red-500'
    }
  ];

  return (
    <section id="journey" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Journey Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 
            className="text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent" 
            style={{ fontFamily: 'Orbitron, monospace' }}
          >
            My Journey
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            From concept to prototype — a visual timeline of innovation and growth
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-400 mx-auto rounded-full mt-6" />
        </motion.div>

        {/* Animated Gradient Background Flow */}
        <div className="absolute inset-0 opacity-10 overflow-hidden">
          <motion.div
            animate={{
              background: [
                'linear-gradient(45deg, rgba(6, 182, 212, 0.1), rgba(139, 92, 246, 0.1))',
                'linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(236, 72, 153, 0.1))',
                'linear-gradient(225deg, rgba(236, 72, 153, 0.1), rgba(6, 182, 212, 0.1))',
                'linear-gradient(315deg, rgba(6, 182, 212, 0.1), rgba(139, 92, 246, 0.1))'
              ]
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 rounded-3xl"
          />
        </div>

        {/* Journey Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="relative bg-gradient-to-br from-slate-900/50 to-purple-900/30 backdrop-blur-lg rounded-3xl p-8 border border-purple-500/20 shadow-2xl overflow-hidden"
        >
          {/* Timeline Container */}
          <div className="relative">
            {/* Connecting Line */}
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              transition={{ duration: 2, delay: 0.5 }}
              viewport={{ once: true }}
              className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 transform -translate-y-1/2 origin-left"
            />

            {/* Journey Stages */}
            <div className="grid md:grid-cols-4 gap-8 relative z-10">
              {journeyStages.map((stage, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50, scale: 0.8 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  whileHover={{ 
                    y: -10,
                    scale: 1.05,
                    boxShadow: "0 0 30px rgba(6, 182, 212, 0.4)"
                  }}
                  transition={{ 
                    duration: 0.6, 
                    delay: index * 0.2,
                    type: "spring",
                    stiffness: 300
                  }}
                  viewport={{ once: true }}
                  className="text-center group cursor-pointer"
                >
                  {/* Glowing Node */}
                  <motion.div
                    whileHover={{ 
                      scale: 1.2,
                      rotate: 10
                    }}
                    transition={{ type: "spring", stiffness: 400 }}
                    className={`w-20 h-20 mx-auto mb-4 bg-gradient-to-br ${stage.gradient} rounded-full flex items-center justify-center shadow-lg relative overflow-hidden`}
                  >
                    {/* Animated Glow Effect */}
                    <motion.div
                      animate={{ 
                        boxShadow: [
                          '0 0 20px rgba(6, 182, 212, 0.3)',
                          '0 0 40px rgba(139, 92, 246, 0.6)',
                          '0 0 20px rgba(6, 182, 212, 0.3)'
                        ]
                      }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute inset-0 rounded-full"
                    />
                    
                    {/* Rotating Background */}
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent rounded-full"
                    />
                    
                    <span className="text-white text-2xl relative z-10">
                      {stage.icon}
                    </span>
                  </motion.div>
                  
                  {/* Stage Content */}
                  <motion.h3
                    whileHover={{ x: 5 }}
                    className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors duration-300"
                  >
                    {stage.title}
                  </motion.h3>
                  
                  <p className="text-gray-300 text-sm leading-relaxed group-hover:text-cyan-300 transition-colors duration-300">
                    {stage.description}
                  </p>

                  {/* Pulse Effect on Hover */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    whileHover={{ opacity: 0.3, scale: 2 }}
                    transition={{ duration: 0.4 }}
                    className={`absolute top-8 left-1/2 transform -translate-x-1/2 w-20 h-20 bg-gradient-to-br ${stage.gradient} rounded-full blur-xl pointer-events-none`}
                  />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Floating Particles */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{
                  opacity: [0, 0.6, 0],
                  y: [20, -60, 20],
                  x: [0, Math.sin(i) * 40, 0]
                }}
                transition={{
                  duration: 6,
                  delay: i * 0.5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute w-1 h-1 bg-cyan-400 rounded-full"
                style={{
                  left: `${5 + i * 8}%`,
                  bottom: '10px'
                }}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Journey;
