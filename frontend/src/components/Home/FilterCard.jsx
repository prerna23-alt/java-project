import React from 'react';
import { motion } from 'framer-motion';
import { FaArrowRight, FaHeart } from 'react-icons/fa';

export default function FilterCard({ item, isVisible, variants }) {
  const cardColors = {
    query: 'from-moon-light-blue to-moon-magenta',
    skill: 'from-moon-magenta to-moon-dark',
    resource: 'from-moon-light to-moon-light-blue',
  };

  if (!isVisible) return null;

  return (
    <motion.div
      className={`relative rounded-2xl bg-gradient-to-br ${cardColors[item.type]} p-6 overflow-hidden group cursor-pointer h-full`}
      variants={variants}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
    >
      <motion.div
        className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 0.1 }}
      />

      <motion.div
        className="absolute inset-0 rounded-2xl border-2 border-white/20 opacity-0 group-hover:opacity-100"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
      />

      <div className="relative z-10">
        <div className="flex justify-between items-start mb-4">
          <div className="bg-white/20 rounded-lg px-3 py-1">
            <span className="text-white text-sm font-semibold capitalize">
              {item.type}
            </span>
          </div>
          <motion.button
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
            className="text-white/60 hover:text-white"
          >
            <FaHeart />
          </motion.button>
        </div>

        <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
        <p className="text-white/80 text-sm mb-4">{item.desc}</p>

        <motion.button
          className="flex items-center gap-2 text-white font-semibold group-hover:gap-4 transition-all"
          whileHover={{ x: 5 }}
        >
          Explore <FaArrowRight className="group-hover:translate-x-1" />
        </motion.button>
      </div>

      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 group-hover:opacity-20"
        initial={{ x: '-100%' }}
        whileHover={{ x: '100%' }}
        transition={{ duration: 0.6 }}
      />
    </motion.div>
  );
}