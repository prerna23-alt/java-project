import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FaSignOutAlt, FaHome, FaCog } from 'react-icons/fa';
import UserManagement from './UserManagement';
import QueryMonitoring from './QueryMonitoring';
import SkillExchangeMonitoring from './SkillExchangeMonitoring';

export default function AdminPanel() {
  const [user, setUser] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      const parsedUser = JSON.parse(userData);
      if (parsedUser.role !== 'ADMIN') {
        navigate('/');
        toast.error('Unauthorized access');
      }
      setUser(parsedUser);
    } else {
      navigate('/login');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    localStorage.removeItem('user');
    toast.success('Admin logged out');
    navigate('/login');
  };

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'users', label: 'Users', icon: '👥' },
    { id: 'queries', label: 'Queries', icon: '❓' },
    { id: 'exchanges', label: 'Exchanges', icon: '🔄' },
    { id: 'settings', label: 'Settings', icon: '⚙️' },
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
              <h1 className="text-3xl font-bold text-white">Query2Skill Admin</h1>
              <p className="text-moon-light text-sm">Admin Control Panel</p>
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
                  ? 'bg-red-500 text-white shadow-lg'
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
          {activeTab === 'dashboard' && <AdminDashboard />}
          {activeTab === 'users' && <UserManagement />}
          {activeTab === 'queries' && <QueryMonitoring />}
          {activeTab === 'exchanges' && <SkillExchangeMonitoring />}
          {activeTab === 'settings' && <AdminSettings />}
        </motion.div>
      </div>
    </div>
  );
}

function AdminDashboard() {
  const stats = [
    { title: 'Total Users', value: 1250, icon: '👥', color: 'from-blue-400 to-blue-600' },
    { title: 'Active Queries', value: 342, icon: '❓', color: 'from-yellow-400 to-yellow-600' },
    { title: 'Skill Exchanges', value: 156, icon: '🔄', color: 'from-green-400 to-green-600' },
    { title: 'Verified Users', value: '95%', icon: '✅', color: 'from-purple-400 to-purple-600' },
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
      className="space-y-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" variants={containerVariants}>
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            className={`bg-gradient-to-br ${stat.color} rounded-2xl p-6 border border-white/20 backdrop-blur-md`}
            variants={itemVariants}
            whileHover={{ y: -5 }}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm font-semibold">{stat.title}</p>
                <p className="text-3xl font-bold text-white mt-2">{stat.value}</p>
              </div>
              <span className="text-4xl">{stat.icon}</span>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-8"
        variants={itemVariants}
      >
        <h3 className="text-2xl font-bold text-white mb-6">System Health</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-moon-light">Server Status</span>
            <span className="text-green-400 font-semibold">🟢 Online</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-moon-light">Database</span>
            <span className="text-green-400 font-semibold">🟢 Connected</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-moon-light">API Response Time</span>
            <span className="text-green-400 font-semibold">45ms</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-moon-light">Memory Usage</span>
            <span className="text-yellow-400 font-semibold">68%</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function AdminSettings() {
  return (
    <motion.div
      className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <h3 className="text-2xl font-bold text-white mb-6">Admin Settings</h3>
      <div className="space-y-6">
        <div>
          <label className="block text-moon-light mb-2">Email Notifications</label>
          <input type="checkbox" defaultChecked className="w-5 h-5" />
        </div>
        <div>
          <label className="block text-moon-light mb-2">Auto-verification</label>
          <input type="checkbox" defaultChecked className="w-5 h-5" />
        </div>
        <button className="px-6 py-3 bg-moon-light-blue text-white rounded-lg hover:bg-moon-magenta transition">
          Save Settings
        </button>
      </div>
    </motion.div>
  );
}