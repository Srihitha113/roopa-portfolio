import React from 'react';
import { motion } from 'framer-motion';

const Projects: React.FC = () => {
  const projects = [
    {
      title: 'AI-Powered Chatbot',
      description: 'Intelligent conversational AI using NLP and machine learning to provide human-like interactions with advanced context understanding.',
      techStack: ['Python', 'TensorFlow', 'Flask', 'React'],
      gradient: 'from-cyan-400 to-blue-500',
      icon: '🤖'
    },
    {
      title: 'Data Visualization Dashboard',
      description: 'Interactive dashboard for complex data analysis with real-time insights, predictive analytics, and dynamic visualizations.',
      techStack: ['Python', 'Plotly', 'Streamlit', 'Pandas'],
      gradient: 'from-purple-400 to-pink-500',
      icon: '📊'
    },
    {
      title: 'Smart Recommendation System',
      description: 'ML-based recommendation engine using collaborative filtering and content-based algorithms for personalized experiences.',
      techStack: ['Python', 'Scikit-learn', 'MongoDB', 'FastAPI'],
      gradient: 'from-green-400 to-cyan-500',
      icon: '🎯'
    },
    {
      title: 'Computer Vision App',
      description: 'Real-time object detection and classification using deep learning and computer vision techniques with high accuracy.',
      techStack: ['Python', 'OpenCV', 'PyTorch', 'Streamlit'],
      gradient: 'from-orange-400 to-red-500',
      icon: '👁️'
    },
    {
      title: 'Predictive Analytics Platform',
      description: 'End-to-end ML pipeline for predictive modeling with automated feature engineering and model optimization.',
      techStack: ['Python', 'MLflow', 'Docker', 'AWS'],
      gradient: 'from-indigo-400 to-purple-500',
      icon: '🔮'
    },
    {
      title: 'Neural Network Visualizer',
      description: 'Interactive tool to visualize and understand neural network architectures, training processes, and decision boundaries.',
      techStack: ['JavaScript', 'D3.js', 'TensorFlow.js', 'React'],
      gradient: 'from-pink-400 to-rose-500',
      icon: '🧠'
    }
  ];

  return (
    <section id="projects" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent" style={{ fontFamily: 'Orbitron, monospace' }}>
            My Projects
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Showcasing innovative solutions that blend AI, data science, and cutting-edge technology
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-400 mx-auto rounded-full mt-6" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ 
                y: -15,
                rotateX: 5,
                rotateY: 5,
                scale: 1.02
              }}
              className="group relative cursor-pointer"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="relative bg-slate-800/30 backdrop-blur-lg rounded-2xl p-6 border border-purple-500/20 shadow-xl hover:shadow-2xl transition-all duration-500 h-full overflow-hidden">
                {/* Animated Gradient Overlay */}
                <motion.div
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 0.15 }}
                  transition={{ duration: 0.3 }}
                  className={`absolute inset-0 bg-gradient-to-br ${project.gradient} rounded-2xl`}
                />
                
                {/* Glowing Border Effect */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileHover={{ opacity: 0.3, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  className={`absolute inset-0 bg-gradient-to-br ${project.gradient} rounded-2xl blur-xl`}
                />
                
                {/* Floating Particles */}
                <div className="absolute inset-0 overflow-hidden rounded-2xl">
                  {[...Array(6)].map((_, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      whileHover={{ 
                        opacity: 0.6,
                        y: -20,
                        x: Math.sin(i) * 10
                      }}
                      transition={{ 
                        duration: 2,
                        delay: i * 0.1,
                        repeat: Infinity,
                        repeatType: "reverse"
                      }}
                      className="absolute w-1 h-1 bg-cyan-400 rounded-full"
                      style={{
                        left: `${20 + i * 15}%`,
                        top: `${30 + (i % 2) * 40}%`
                      }}
                    />
                  ))}
                </div>
                
                <div className="relative z-10">
                  {/* Project Icon */}
                  <motion.div
                    whileHover={{ 
                      scale: 1.2,
                      rotate: 10
                    }}
                    transition={{ type: "spring", stiffness: 400 }}
                    className={`w-16 h-16 bg-gradient-to-br ${project.gradient} rounded-xl flex items-center justify-center mb-4 shadow-lg relative overflow-hidden`}
                  >
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                      className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"
                    />
                    <span className="text-white text-2xl relative z-10">
                      {project.icon}
                    </span>
                  </motion.div>
                  
                  <motion.h3
                    whileHover={{ x: 5 }}
                    className="text-xl font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors duration-300"
                  >
                    {project.title}
                  </motion.h3>
                  
                  <p className="text-gray-300 text-sm mb-6 leading-relaxed line-clamp-3">
                    {project.description}
                  </p>
                  
                  {/* Tech Stack with Hover Animations */}
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech, techIndex) => (
                      <motion.span
                        key={techIndex}
                        initial={{ opacity: 0.7, scale: 1 }}
                        whileHover={{ 
                          opacity: 1,
                          scale: 1.1,
                          boxShadow: "0 0 15px rgba(6, 182, 212, 0.4)"
                        }}
                        transition={{ type: "spring", stiffness: 400 }}
                        className="px-3 py-1 bg-slate-700/50 text-cyan-400 text-xs rounded-full border border-cyan-400/20 hover:border-cyan-400/60 transition-all duration-300 cursor-pointer"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </div>

                {/* Corner Accent */}
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  whileHover={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  className={`absolute top-4 right-4 w-3 h-3 bg-gradient-to-br ${project.gradient} rounded-full shadow-lg`}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
