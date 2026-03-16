import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FaSignOutAlt, FaPlus, FaHome } from 'react-icons/fa';
import Stats from './Stats';
import ActivityFeed from './ActivityFeed';

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    } else {
      navigate('/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    localStorage.removeItem('user');
    toast.success('Logged out successfully');
    navigate('/login');
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: '📊' },
    { id: 'queries', label: 'My Queries', icon: '❓' },
    { id: 'exchanges', label: 'Skill Exchanges', icon: '🔄' },
    { id: 'resources', label: 'Resources', icon: '📚' },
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
      {/* Header */}
      <motion.div
        className="bg-white/10 backdrop-blur-md border-b border-white/20 p-6 sticky top-0 z-50"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <motion.button
              onClick={() => navigate('/')}
              whileHover={{ scale: 1.1 }}
              className="text-white text-2xl hover:text-moon-light-blue transition"
            >
              <FaHome />
            </motion.button>
            <div>
              <h1 className="text-3xl font-bold text-white">Query2Skill</h1>
              <p className="text-moon-light text-sm">Welcome, {user?.name}</p>
            </div>
          </div>

          <motion.button
            onClick={handleLogout}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 px-6 py-3 bg-red-500/20 border border-red-500/50 text-red-300 rounded-lg hover:bg-red-500/30 transition"
          >
            <FaSignOutAlt />
            Logout
          </motion.button>
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto p-6">
        {/* Tabs Navigation */}
        <motion.div
          className="flex gap-4 mb-8 overflow-x-auto pb-4"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {tabs.map((tab) => (
            <motion.button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-moon-light-blue text-white shadow-moon-lg'
                  : 'bg-white/10 text-moon-light border border-white/20 hover:bg-white/20'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              variants={itemVariants}
            >
              {tab.icon} {tab.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Tab Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <Stats user={user} />
              <ActivityFeed />
            </div>
          )}

          {activeTab === 'queries' && (
            <div className="space-y-6">
              <motion.button
                onClick={() => navigate('/query/new')}
                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-moon-light-blue to-moon-magenta text-white rounded-lg font-semibold hover:shadow-moon-lg transition"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaPlus />
                Ask New Query
              </motion.button>

              <motion.div
                className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <h3 className="text-2xl font-bold text-white mb-6">Your Queries</h3>
                <p className="text-moon-light">No queries yet. Ask a question to get started!</p>
              </motion.div>
            </div>
          )}

          {activeTab === 'exchanges' && (
            <div className="space-y-6">
              <motion.button
                onClick={() => navigate('/skill-exchange/new')}
                className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-moon-light-blue to-moon-magenta text-white rounded-lg font-semibold hover:shadow-moon-lg transition"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaPlus />
                Start Skill Exchange
              </motion.button>

              <motion.div
                className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <h3 className="text-2xl font-bold text-white mb-6">Skill Exchanges</h3>
                <p className="text-moon-light">No active exchanges. Start one to share skills!</p>
              </motion.div>
            </div>
          )}

          {activeTab === 'resources' && (
            <motion.div
              className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h3 className="text-2xl font-bold text-white mb-6">Learning Resources</h3>
              <p className="text-moon-light">Your shared resources will appear here.</p>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}