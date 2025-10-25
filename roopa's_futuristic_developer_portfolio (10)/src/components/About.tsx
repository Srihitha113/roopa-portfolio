import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  return (
    <section id="about" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent" style={{ fontFamily: 'Orbitron, monospace' }}>
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-400 mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="relative">
              <motion.div
                whileHover={{ 
                  rotateY: 5,
                  rotateX: 5,
                  scale: 1.02
                }}
                transition={{ type: "spring", stiffness: 300 }}
                className="bg-gradient-to-br from-slate-800/50 to-purple-900/30 backdrop-blur-lg rounded-3xl p-8 border border-purple-500/20 shadow-2xl relative overflow-hidden"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Animated Glow Border */}
                <motion.div
                  animate={{
                    background: [
                      'linear-gradient(0deg, rgba(6, 182, 212, 0.3), rgba(139, 92, 246, 0.3))',
                      'linear-gradient(90deg, rgba(139, 92, 246, 0.3), rgba(236, 72, 153, 0.3))',
                      'linear-gradient(180deg, rgba(236, 72, 153, 0.3), rgba(6, 182, 212, 0.3))',
                      'linear-gradient(270deg, rgba(6, 182, 212, 0.3), rgba(139, 92, 246, 0.3))'
                    ]
                  }}
                  transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 rounded-3xl blur-xl opacity-60"
                />
                
                <div className="relative z-10">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 400 }}
                    className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-cyan-400 to-purple-500 rounded-full flex items-center justify-center text-4xl font-bold text-white shadow-lg relative overflow-hidden"
                  >
                    {/* Animated Background */}
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-purple-500/20"
                    />
                    <span className="relative z-10">R</span>
                  </motion.div>
                  
                  <h3 className="text-2xl font-bold text-center mb-4 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                    Roopa
                  </h3>
                  <p className="text-gray-300 text-center">
                    B.Tech in AI & Data Science
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-lg text-gray-300 leading-relaxed">
              I'm a passionate B.Tech student specializing in <span className="text-cyan-400 font-semibold">Artificial Intelligence and Data Science</span>. 
              My journey revolves around building intelligent systems, crafting deep learning models, and creating futuristic solutions 
              that push the boundaries of what's possible.
            </p>
            
            <p className="text-lg text-gray-300 leading-relaxed">
              From developing AI-powered applications to analyzing complex datasets, I thrive on turning innovative ideas into 
              reality. My expertise spans across <span className="text-purple-400 font-semibold">machine learning, data visualization, 
              and full-stack development</span>, always with an eye toward creating meaningful impact.
            </p>

            <div className="grid grid-cols-2 gap-4 mt-8">
              {[
                { label: 'Projects Completed', value: '25+' },
                { label: 'Technologies Mastered', value: '15+' },
                { label: 'Years of Learning', value: '3+' },
                { label: 'Hackathons Participated', value: '8+' },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: "0 0 20px rgba(6, 182, 212, 0.3)"
                  }}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center p-4 bg-slate-800/30 rounded-xl border border-purple-500/20 hover:border-cyan-400/40 transition-all duration-300"
                >
                  <motion.div
                    animate={{ 
                      color: ['#06b6d4', '#8b5cf6', '#06b6d4']
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="text-2xl font-bold"
                  >
                    {stat.value}
                  </motion.div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
