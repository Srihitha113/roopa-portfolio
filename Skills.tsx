import React from 'react';
import { motion } from 'framer-motion';

const Skills: React.FC = () => {
  const skillCategories = [
    {
      title: 'Programming Languages',
      skills: [
        { name: 'Python', level: 95, icon: '🐍' },
        { name: 'JavaScript', level: 88, icon: '⚡' },
        { name: 'R', level: 82, icon: '📊' },
        { name: 'SQL', level: 90, icon: '🗄️' },
      ]
    },
    {
      title: 'AI & Machine Learning',
      skills: [
        { name: 'TensorFlow', level: 92, icon: '🧠' },
        { name: 'PyTorch', level: 88, icon: '🔥' },
        { name: 'Scikit-learn', level: 95, icon: '🤖' },
        { name: 'OpenCV', level: 85, icon: '👁️' },
      ]
    },
    {
      title: 'Data Science & Analytics',
      skills: [
        { name: 'Pandas', level: 93, icon: '🐼' },
        { name: 'NumPy', level: 90, icon: '🔢' },
        { name: 'Matplotlib', level: 87, icon: '📈' },
        { name: 'Power BI', level: 85, icon: '📊' },
      ]
    },
    {
      title: 'Web Development',
      skills: [
        { name: 'React', level: 88, icon: '⚛️' },
        { name: 'Node.js', level: 82, icon: '🟢' },
        { name: 'FastAPI', level: 85, icon: '🚀' },
        { name: 'MongoDB', level: 80, icon: '🍃' },
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent" style={{ fontFamily: 'Orbitron, monospace' }}>
            Skills & Expertise
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Mastering the tools and technologies that power tomorrow's innovations
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-400 mx-auto rounded-full mt-6" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, x: categoryIndex % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: categoryIndex * 0.2 }}
              viewport={{ once: true }}
              className="bg-slate-800/30 backdrop-blur-lg rounded-2xl p-6 border border-purple-500/20 shadow-xl"
            >
              <h3 className="text-2xl font-bold text-white mb-6 text-center bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                {category.title}
              </h3>
              
              <div className="space-y-6">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skillIndex}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: (categoryIndex * 0.2) + (skillIndex * 0.1) }}
                    viewport={{ once: true }}
                    className="group"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{skill.icon}</span>
                        <span className="text-white font-medium">{skill.name}</span>
                      </div>
                      <span className="text-cyan-400 font-semibold">{skill.level}%</span>
                    </div>
                    
                    <div className="relative h-3 bg-slate-700 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1.5, delay: (categoryIndex * 0.2) + (skillIndex * 0.1) + 0.5 }}
                        viewport={{ once: true }}
                        className="h-full bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full relative"
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full animate-pulse opacity-75" />
                      </motion.div>
                    </div>
                    
                    {/* Tooltip */}
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 mt-2">
                      <p className="text-xs text-gray-400 italic">
                        {skill.name === 'Python' && 'Machine Learning — Turning Data into Decisions'}
                        {skill.name === 'TensorFlow' && 'Deep Learning — Building Intelligent Systems'}
                        {skill.name === 'React' && 'Frontend — Creating Beautiful Interfaces'}
                        {skill.name === 'Pandas' && 'Data Analysis — Extracting Meaningful Insights'}
                        {!['Python', 'TensorFlow', 'React', 'Pandas'].includes(skill.name) && 'Expertise in modern development practices'}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Floating Tech Icons */}
        <div className="mt-16 flex justify-center">
          <div className="grid grid-cols-4 md:grid-cols-8 gap-6">
            {['🐍', '⚛️', '🧠', '📊', '🤖', '🔥', '☁️', '🚀'].map((icon, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ 
                  scale: 1.2,
                  rotate: 360,
                  boxShadow: "0 0 20px rgba(96, 165, 250, 0.5)"
                }}
                className="w-16 h-16 bg-slate-800/50 backdrop-blur-lg rounded-xl flex items-center justify-center text-2xl border border-purple-500/20 cursor-pointer hover:border-cyan-400/50 transition-all duration-300"
              >
                {icon}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
