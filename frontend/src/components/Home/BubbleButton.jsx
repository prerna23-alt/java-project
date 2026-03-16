import React from 'react';
import { motion } from 'framer-motion';

export default function BubbleButton({
  filter,
  isActive,
  onClick,
  size = 'normal',
}) {
  const sizeClasses = {
    normal: 'px-6 py-3 text-base',
    large: 'px-8 py-4 text-lg',
  };

  return (
    <motion.button
      onClick={onClick}
      className={`relative rounded-full font-semibold transition-all duration-300 ${sizeClasses[size]} text-white overflow-hidden group`}
      style={{
        background: isActive
          ? 'linear-gradient(135deg, #6667AB 0%, #7B337E 100%)'
          : 'rgba(255, 255, 255, 0.1)',
        border: isActive ? 'none' : '2px solid rgba(245, 213, 224, 0.3)',
      }}
      whileHover={{
        scale: 1.05,
        boxShadow: '0 10px 30px rgba(123, 51, 126, 0.4)',
      }}
      whileTap={{ scale: 0.95 }}
    >
      <motion.div
        className="absolute inset-0 opacity-0 group-hover:opacity-100"
        style={{
          background: 'linear-gradient(135deg, #7B337E 0%, #420D4B 100%)',
        }}
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      />

      <motion.div
        className="absolute inset-0 rounded-full"
        style={{
          border: '2px solid rgba(245, 213, 224, 0.5)',
        }}
        initial={{ scale: 1, opacity: 1 }}
        whileHover={{
          scale: 1.3,
          opacity: 0,
        }}
        transition={{ duration: 0.6 }}
      />

      <span className="relative flex items-center gap-2">
        {filter.icon && <span className="text-lg">{filter.icon}</span>}
        {filter.label}
      </span>
    </motion.button>
  );
}