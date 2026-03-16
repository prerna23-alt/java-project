import React from 'react';
import { motion } from 'framer-motion';
import { FaQuestionCircle, FaSync, FaBook, FaStar } from 'react-icons/fa';

export default function Stats({ user }) {
  const stats = [
    {
      title: 'Total Queries',
      value: user?.totalQueries || 0,
      icon: FaQuestionCircle,
      color: 'from-moon-light-blue to-moon-magenta',
    },
    {
      title: 'Skill Exchanges',
      value: user?.totalSkillExchanges || 0,
      icon: FaSync,
      color: 'from-moon-magenta to-moon-dark',
    },
    {
      title: 'Resources Shared',
      value: 0,
      icon: FaBook,
      color: 'from-moon-light to-moon-light-blue',
    },
    {
      title: 'Rating',
      value: (user?.rating || 0).toFixed(1),
      icon: FaStar,
      color: 'from-yellow-400 to-orange-400',
      suffix: '/5.0',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.div
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        return (
          <motion.div
            key={index}
            className={`bg-gradient-to-br ${stat.color} rounded-2xl p-6 border border-white/20 backdrop-blur-md`}
            variants={itemVariants}
            whileHover={{ y: -5, boxShadow: '0 20px 25px rgba(0,0,0,0.2)' }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white/80 text-sm font-semibold">{stat.title}</h3>
              <Icon className="text-white/60 text-2xl" />
            </div>

            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-bold text-white">{stat.value}</span>
              {stat.suffix && <span className="text-white/60">{stat.suffix}</span>}
            </div>

            <motion.div
              className="mt-4 h-1 bg-white/20 rounded-full overflow-hidden"
            >
              <motion.div
                className="h-full bg-white/40 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${Math.min((stat.value / 10) * 100, 100)}%` }}
                transition={{ duration: 1.5, ease: 'easeOut' }}
              />
            </motion.div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}