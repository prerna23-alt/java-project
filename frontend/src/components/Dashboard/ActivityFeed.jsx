import React from 'react';
import { motion } from 'framer-motion';
import { FaQuestionCircle, FaSync, FaBook, FaCheckCircle, FaClock } from 'react-icons/fa';

export default function ActivityFeed() {
  const activities = [
    {
      id: 1,
      type: 'query',
      title: 'You asked a question',
      description: 'React Hooks Implementation Guide',
      time: '2 hours ago',
      icon: FaQuestionCircle,
      color: 'text-moon-light-blue',
      bgColor: 'bg-moon-light-blue/20',
    },
    {
      id: 2,
      type: 'exchange',
      title: 'Skill exchange initiated',
      description: 'JavaScript for Python exchange with John Doe',
      time: '5 hours ago',
      icon: FaSync,
      color: 'text-moon-magenta',
      bgColor: 'bg-moon-magenta/20',
    },
    {
      id: 3,
      type: 'resource',
      title: 'Resource shared',
      description: 'Web Development Fundamentals',
      time: '1 day ago',
      icon: FaBook,
      color: 'text-moon-light',
      bgColor: 'bg-moon-light/20',
    },
    {
      id: 4,
      type: 'achievement',
      title: 'Exchange completed',
      description: 'Successfully completed skill exchange with Jane Smith',
      time: '2 days ago',
      icon: FaCheckCircle,
      color: 'text-green-400',
      bgColor: 'bg-green-400/20',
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
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
  };

  return (
    <motion.div
      className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h3 className="text-2xl font-bold text-white mb-6">Recent Activity</h3>

      <motion.div
        className="space-y-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {activities.length === 0 ? (
          <p className="text-moon-light">No activities yet. Start by asking a query!</p>
        ) : (
          activities.map((activity) => {
            const Icon = activity.icon;
            return (
              <motion.div
                key={activity.id}
                className="flex items-start gap-4 pb-6 border-b border-white/10 last:border-b-0"
                variants={itemVariants}
                whileHover={{ x: 5 }}
              >
                <div className={`${activity.bgColor} p-3 rounded-lg flex-shrink-0`}>
                  <Icon className={`${activity.color} text-xl`} />
                </div>

                <div className="flex-1">
                  <h4 className="text-white font-semibold">{activity.title}</h4>
                  <p className="text-moon-light text-sm mt-1">{activity.description}</p>
                  <div className="flex items-center gap-2 mt-2 text-moon-light/60 text-xs">
                    <FaClock size={12} />
                    {activity.time}
                  </div>
                </div>

                <motion.button
                  className="px-4 py-2 bg-moon-light-blue/20 hover:bg-moon-light-blue/40 text-moon-light-blue rounded-lg text-sm font-semibold transition"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  View
                </motion.button>
              </motion.div>
            );
          })
        )}
      </motion.div>

      {activities.length > 0 && (
        <motion.button
          className="mt-6 w-full py-3 bg-moon-light-blue/20 hover:bg-moon-light-blue/40 text-moon-light-blue rounded-lg font-semibold transition"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          View All Activities
        </motion.button>
      )}
    </motion.div>
  );
}