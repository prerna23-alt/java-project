import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaSearch } from 'react-icons/fa';
import BubbleButton from './BubbleButton';
import FilterCard from './FilterCard';

export default function HomePage() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filters = [
    { id: 'all', label: 'All', icon: '🌐' },
    { id: 'queries', label: 'Queries', icon: '❓' },
    { id: 'skills', label: 'Skills', icon: '🎯' },
    { id: 'resources', label: 'Resources', icon: '📚' },
  ];

  const items = [
    { id: 1, type: 'query', title: 'React Hooks Help', category: 'queries', desc: 'Need help with useState and useEffect' },
    { id: 2, type: 'skill', title: 'Learn JavaScript', category: 'skills', desc: 'Master JavaScript fundamentals' },
    { id: 3, type: 'resource', title: 'Python Tutorial', category: 'resources', desc: 'Complete Python learning guide' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-moon-darkest via-moon-dark to-moon-magenta">
      <motion.div
        className="pt-20 pb-12 px-4"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1 className="text-5xl font-bold text-white text-center mb-4">
          Welcome to Query2Skill
        </h1>
        <p className="text-moon-light text-center text-lg">
          Solve queries, exchange skills, and grow with our community
        </p>
      </motion.div>

      <motion.div
        className="px-4 mb-12 max-w-2xl mx-auto"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <div className="relative">
          <FaSearch className="absolute left-4 top-4 text-moon-light-blue text-xl" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search skills, queries, or resources..."
            className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/10 border-2 border-moon-light-blue/30 text-white placeholder-moon-light/50 focus:outline-none focus:border-moon-light-blue focus:bg-white/20 transition-all text-lg"
          />
        </div>
      </motion.div>

      <motion.div
        className="px-4 mb-12 flex justify-center gap-4 flex-wrap"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {filters.map((filter) => (
          <BubbleButton
            key={filter.id}
            filter={filter}
            isActive={activeFilter === filter.id}
            onClick={() => setActiveFilter(filter.id)}
          />
        ))}
      </motion.div>

      <motion.div
        className="px-4 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-12"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {items.map((item) => (
          <FilterCard
            key={item.id}
            item={item}
            isVisible={activeFilter === 'all' || activeFilter === item.category}
            variants={itemVariants}
          />
        ))}
      </motion.div>

      <motion.div
        className="flex justify-center gap-6 pb-12 px-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      >
        <BubbleButton
          filter={{ id: 'ask', label: 'Ask Query', icon: '❓' }}
          isActive={false}
          onClick={() => window.location.href = '/login'}
          size="large"
        />
        <BubbleButton
          filter={{ id: 'offer', label: 'Offer Skill', icon: '⭐' }}
          isActive={false}
          onClick={() => window.location.href = '/login'}
          size="large"
        />
      </motion.div>
    </div> 
  );
}