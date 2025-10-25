import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { EnvelopeIcon, MapPinIcon, PhoneIcon } from '@heroicons/react/24/outline';

const Contact: React.FC = () => {
  const [easterEggVisible, setEasterEggVisible] = useState(false);

  const contactInfo = [
    {
      icon: EnvelopeIcon,
      label: 'Email',
      value: 'roopasreeroyal007@gmail.com',
      href: 'mailto:roopasreeroyal007@gmail.com'
    },
    {
      icon: MapPinIcon,
      label: 'Location',
      value: 'Vijayawada, India',
      href: null
    },
    {
      icon: PhoneIcon,
      label: 'Contact',
      value: '8333830007',
      href: 'tel:+918333830007'
    }
  ];

  return (
    <section id="contact" className="py-20 relative">
      <div className="max-w-7xl mx-auto px-6">
        {/* Contact Section Header */}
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
            Let's Connect ✦
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Ready to collaborate on innovative projects? Let's transform ideas into digital reality together.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-400 mx-auto rounded-full mt-6" />
        </motion.div>

        {/* Contact Information Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="relative bg-gradient-to-br from-slate-900/50 to-purple-900/30 backdrop-blur-lg rounded-3xl p-8 border border-purple-500/20 shadow-2xl overflow-hidden"
        >
          {/* Animated Background Lines */}
          <div className="absolute inset-0 opacity-10">
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ x: -100, opacity: 0 }}
                animate={{ 
                  x: ['-100%', '100%'],
                  opacity: [0, 0.3, 0]
                }}
                transition={{
                  duration: 4,
                  delay: i * 0.8,
                  repeat: Infinity,
                  ease: "linear"
                }}
                className="absolute h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent"
                style={{ top: `${20 + i * 20}%` }}
              />
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative z-10">
            {contactInfo.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ 
                  scale: 1.05,
                  y: -5,
                  boxShadow: "0 0 30px rgba(6, 182, 212, 0.3)"
                }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center group cursor-pointer"
              >
                {item.href ? (
                  <a href={item.href} className="block">
                    <ContactCard item={item} />
                  </a>
                ) : (
                  <ContactCard item={item} />
                )}
                
                {/* Glowing Divider */}
                {index < contactInfo.length - 1 && (
                  <motion.div
                    initial={{ opacity: 0, scaleX: 0 }}
                    whileInView={{ opacity: 0.3, scaleX: 1 }}
                    transition={{ duration: 1, delay: 0.5 + index * 0.2 }}
                    viewport={{ once: true }}
                    className="hidden md:block absolute top-1/2 -right-4 w-8 h-px bg-gradient-to-r from-cyan-400 to-purple-400"
                  />
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Hidden Easter Egg Orb */}
        <motion.div
          className="fixed bottom-8 right-8 z-50"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2, duration: 1 }}
        >
          <motion.div
            whileHover={{ scale: 1.2 }}
            onHoverStart={() => setEasterEggVisible(true)}
            onHoverEnd={() => setEasterEggVisible(false)}
            animate={{
              boxShadow: [
                '0 0 20px rgba(6, 182, 212, 0.3)',
                '0 0 40px rgba(139, 92, 246, 0.6)',
                '0 0 20px rgba(6, 182, 212, 0.3)'
              ]
            }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-purple-500 rounded-full cursor-pointer flex items-center justify-center"
          >
            <span className="text-white text-lg">✦</span>
          </motion.div>
          
          {/* Easter Egg Message */}
          <motion.div
            initial={{ opacity: 0, x: 20, scale: 0.8 }}
            animate={{ 
              opacity: easterEggVisible ? 1 : 0,
              x: easterEggVisible ? -10 : 20,
              scale: easterEggVisible ? 1 : 0.8
            }}
            transition={{ duration: 0.3 }}
            className="absolute right-16 top-1/2 transform -translate-y-1/2 bg-slate-800/90 backdrop-blur-lg rounded-lg p-4 border border-purple-500/30 whitespace-nowrap"
          >
            <motion.p
              animate={{
                background: [
                  'linear-gradient(90deg, #06b6d4, #8b5cf6)',
                  'linear-gradient(90deg, #8b5cf6, #ec4899)',
                  'linear-gradient(90deg, #ec4899, #06b6d4)'
                ]
              }}
              transition={{ duration: 3, repeat: Infinity }}
              className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent font-medium"
            >
              Curiosity fuels creation ✦ Roopa
            </motion.p>
            
            {/* Typewriter Cursor */}
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.8, repeat: Infinity }}
              className="text-cyan-400 ml-1"
            >
              |
            </motion.span>
          </motion.div>
        </motion.div>

        {/* Minimal Footer */}
        <motion.footer
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-20 pt-8 border-t border-purple-500/20 text-center relative overflow-hidden"
        >
          {/* Animated Wave Background */}
          <div className="absolute inset-0 opacity-20">
            <motion.svg
              animate={{
                x: [0, -100, 0],
              }}
              transition={{
                duration: 12,
                repeat: Infinity,
                ease: "linear"
              }}
              viewBox="0 0 1200 120"
              className="w-full h-32"
            >
              <defs>
                <linearGradient id="wave-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#06b6d4" />
                  <stop offset="50%" stopColor="#8b5cf6" />
                  <stop offset="100%" stopColor="#ec4899" />
                </linearGradient>
              </defs>
              <motion.path
                animate={{
                  d: [
                    "M0,60 C300,120 900,0 1200,60 L1200,120 L0,120 Z",
                    "M0,80 C300,20 900,100 1200,40 L1200,120 L0,120 Z",
                    "M0,60 C300,120 900,0 1200,60 L1200,120 L0,120 Z"
                  ]
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                fill="url(#wave-gradient)"
              />
            </motion.svg>
          </div>
          
          {/* Glowing Text */}
          <motion.p
            animate={{
              textShadow: [
                '0 0 10px rgba(6, 182, 212, 0.5)',
                '0 0 20px rgba(139, 92, 246, 0.8)',
                '0 0 10px rgba(6, 182, 212, 0.5)'
              ]
            }}
            transition={{ duration: 3, repeat: Infinity }}
            className="text-gray-300 relative z-10 text-lg font-medium"
          >
            © 2025 Roopa. Built with ❤️ for DevOne Hackathon 2025
          </motion.p>
          
          {/* Floating Particles */}
          <div className="absolute inset-0 pointer-events-none">
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{
                  opacity: [0, 0.6, 0],
                  y: [20, -40, 20],
                  x: [0, Math.sin(i) * 30, 0]
                }}
                transition={{
                  duration: 4,
                  delay: i * 0.5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute w-1 h-1 bg-cyan-400 rounded-full"
                style={{
                  left: `${10 + i * 12}%`,
                  bottom: '20px'
                }}
              />
            ))}
          </div>
        </motion.footer>
      </div>
    </section>
  );
};

// Contact Card Component
const ContactCard: React.FC<{ item: any }> = ({ item }) => (
  <div className="p-6 bg-slate-800/20 backdrop-blur-sm rounded-2xl border border-purple-500/10 hover:border-cyan-400/30 transition-all duration-300 group">
    <motion.div
      whileHover={{ scale: 1.1, rotate: 5 }}
      transition={{ type: "spring", stiffness: 400 }}
      className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-cyan-400 to-purple-500 rounded-xl flex items-center justify-center shadow-lg relative overflow-hidden"
    >
      {/* Animated glow effect */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent"
      />
      <item.icon className="w-8 h-8 text-white relative z-10" />
    </motion.div>
    
    <h3 className="text-lg font-semibold text-white mb-2 group-hover:text-cyan-400 transition-colors duration-300">
      {item.label}
    </h3>
    <motion.p
      whileHover={{ scale: 1.05 }}
      className="text-gray-300 group-hover:text-cyan-400 transition-colors duration-300"
    >
      {item.value}
    </motion.p>
  </div>
);

export default Contact;
