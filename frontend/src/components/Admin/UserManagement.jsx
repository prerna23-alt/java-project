import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaSearch, FaBan, FaCheckCircle, FaTrash, FaEye } from 'react-icons/fa';
import toast from 'react-hot-toast';

export default function UserManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [users, setUsers] = useState([
    {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      status: 'active',
      queries: 12,
      exchanges: 5,
      rating: 4.5,
      joinDate: '2024-01-15',
    },
    {
      id: 2,
      name: 'Jane Smith',
      email: 'jane@example.com',
      status: 'active',
      queries: 8,
      exchanges: 3,
      rating: 4.8,
      joinDate: '2024-02-20',
    },
    {
      id: 3,
      name: 'Bob Wilson',
      email: 'bob@example.com',
      status: 'inactive',
      queries: 2,
      exchanges: 1,
      rating: 3.5,
      joinDate: '2024-01-10',
    },
  ]);

  const filteredUsers = users.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDeactivate = (userId) => {
    setUsers((prev) =>
      prev.map((user) =>
        user.id === userId ? { ...user, status: 'inactive' } : user
      )
    );
    toast.success('User deactivated');
  };

  const handleActivate = (userId) => {
    setUsers((prev) =>
      prev.map((user) =>
        user.id === userId ? { ...user, status: 'active' } : user
      )
    );
    toast.success('User activated');
  };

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
      className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-8"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-2xl font-bold text-white">User Management</h3>
        <div className="relative">
          <FaSearch className="absolute left-4 top-3 text-moon-light-blue" />
          <input
            type="text"
            placeholder="Search users..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-moon-light/50 focus:outline-none focus:border-moon-light-blue"
          />
        </div>
      </div>

      <motion.div
        className="overflow-x-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <table className="w-full">
          <thead>
            <tr className="border-b border-white/20">
              <th className="text-left px-4 py-3 text-moon-light font-semibold">Name</th>
              <th className="text-left px-4 py-3 text-moon-light font-semibold">Email</th>
              <th className="text-left px-4 py-3 text-moon-light font-semibold">Status</th>
              <th className="text-left px-4 py-3 text-moon-light font-semibold">Activity</th>
              <th className="text-left px-4 py-3 text-moon-light font-semibold">Rating</th>
              <th className="text-left px-4 py-3 text-moon-light font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user, index) => (
              <motion.tr
                key={user.id}
                className="border-b border-white/10 hover:bg-white/5 transition"
                variants={itemVariants}
              >
                <td className="px-4 py-4 text-white font-semibold">{user.name}</td>
                <td className="px-4 py-4 text-moon-light">{user.email}</td>
                <td className="px-4 py-4">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      user.status === 'active'
                        ? 'bg-green-500/20 text-green-300'
                        : 'bg-red-500/20 text-red-300'
                    }`}
                  >
                    {user.status === 'active' ? '🟢 Active' : '🔴 Inactive'}
                  </span>
                </td>
                <td className="px-4 py-4 text-moon-light">
                  {user.queries} queries • {user.exchanges} exchanges
                </td>
                <td className="px-4 py-4 text-moon-light">{user.rating}⭐</td>
                <td className="px-4 py-4 flex gap-2">
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-2 bg-blue-500/20 hover:bg-blue-500/40 text-blue-300 rounded-lg transition"
                    title="View Details"
                  >
                    <FaEye />
                  </motion.button>
                  {user.status === 'active' ? (
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleDeactivate(user.id)}
                      className="p-2 bg-red-500/20 hover:bg-red-500/40 text-red-300 rounded-lg transition"
                      title="Deactivate"
                    >
                      <FaBan />
                    </motion.button>
                  ) : (
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => handleActivate(user.id)}
                      className="p-2 bg-green-500/20 hover:bg-green-500/40 text-green-300 rounded-lg transition"
                      title="Activate"
                    >
                      <FaCheckCircle />
                    </motion.button>
                  )}
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="p-2 bg-red-500/20 hover:bg-red-500/40 text-red-300 rounded-lg transition"
                    title="Delete"
                  >
                    <FaTrash />
                  </motion.button>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </motion.div>
    </motion.div>
  );
}